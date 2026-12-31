/* Tonica in 3D: a small WebGL 2 renderer made for two objects, the circle of keys and the metronome.
   No libraries and no images: the shapes are built here, and metal, lacquer and glass are lit in the shader by
   a stage of soft lamps. Nothing in this file knows about music: app.js decides what to show and when to draw.
   wheel() and metronome() return null when WebGL 2 is missing, and the app draws its flat version instead. */
window.Tonica3D = (() => {
  'use strict';
  const { sin, cos, tan, sqrt, asin, atan2, abs, min, max, hypot, PI } = Math;
  const TAU = PI * 2;

  /* ---------- vectors and matrices (column by column, as WebGL wants them) ---------- */
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    norm = (a) => {
      const l = hypot(...a) || 1;
      return [a[0] / l, a[1] / l, a[2] / l];
    };
  function mul(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++)
      for (let r = 0; r < 4; r++)
        o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  }
  function perspective(fov, aspect, n, f) {
    const t = 1 / tan(fov / 2);
    return [t / aspect, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0];
  }
  const ortho = (w, h, n, f) => [1 / w, 0, 0, 0, 0, 1 / h, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1];
  function lookAt(e, t, up = [0, 1, 0]) {
    const z = norm(sub(e, t)),
      x = norm(cross(up, z)),
      y = cross(z, x);
    return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1];
  }
  const move = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  const turnY = (a) => [cos(a), 0, -sin(a), 0, 0, 1, 0, 0, sin(a), 0, cos(a), 0, 0, 0, 0, 1];
  const turnX = (a) => [1, 0, 0, 0, 0, cos(a), sin(a), 0, 0, -sin(a), cos(a), 0, 0, 0, 0, 1];
  const turnZ = (a) => [cos(a), sin(a), 0, 0, -sin(a), cos(a), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  const scale = (x, y, z) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1];
  const chain = (...m) => m.reduce(mul);

  /* ---------- shapes: 9 numbers a vertex (position, normal, u, v, occlusion) ---------- */
  class Shape {
    constructor() {
      this.v = [];
      this.i = [];
      this.n = 0;
    }
    add(x, y, z, nx, ny, nz, u = 0, v = 0, ao = 1) {
      this.v.push(x, y, z, nx, ny, nz, u, v, ao);
      return this.n++;
    }
    /* joins two rows of n vertices; closed rows wrap round */
    band(a, b, n, closed = true) {
      for (let k = 0; k < (closed ? n : n - 1); k++) {
        const m = (k + 1) % n;
        this.i.push(a + k, b + k, b + m, a + k, b + m, a + m);
      }
    }
  }
  /* triangles filling a simple outline, by cutting its ears */
  function fill(p) {
    const id = p.map((_, k) => k),
      out = [],
      side = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    let s = 0;
    p.forEach((a, k) => {
      const b = p[(k + 1) % p.length];
      s += a[0] * b[1] - b[0] * a[1];
    });
    const w = Math.sign(s);
    let guard = p.length * p.length;
    while (id.length > 3 && guard-- > 0) {
      let done = false;
      for (let k = 0; k < id.length && !done; k++) {
        const n = id.length,
          [a, b, c] = [id[(k + n - 1) % n], id[k], id[(k + 1) % n]],
          [A, B, C] = [p[a], p[b], p[c]];
        /* a point on a straight line, or shared by two arcs, encloses nothing: drop it */
        const area = side(A, B, C) * w;
        if (abs(area) < 1e-9) {
          id.splice(k, 1);
          done = true;
          continue;
        }
        if (area < 0) continue;
        if (id.some((q) => side(A, B, p[q]) * w > 1e-9 && side(B, C, p[q]) * w > 1e-9 && side(C, A, p[q]) * w > 1e-9))
          continue;
        out.push(a, b, c);
        id.splice(k, 1);
        done = true;
      }
      if (!done) break;
    }
    if (id.length === 3) out.push(...id);
    return out;
  }
  /* an outline [x, z, nx, nz] raised from y0 to y1 with a rounded top edge */
  function extrude(ol, y0, y1, edge, steps = 5) {
    const g = new Shape(),
      n = ol.length,
      row = (y, off, c, s, ao) => {
        const k = g.n;
        for (const [x, z, nx, nz] of ol) g.add(x - nx * off, y, z - nz * off, nx * c, s, nz * c, x, z, ao);
        return k;
      };
    let a = row(y0, 0, 1, 0, 0.2),
      b = row(y1 - edge, 0, 1, 0, 0.9);
    g.band(a, b, n);
    for (let k = 1; k <= steps; k++) {
      const f = ((k / steps) * PI) / 2;
      a = b;
      b = row(y1 - edge + edge * sin(f), edge * (1 - cos(f)), cos(f), sin(f), 1);
      g.band(a, b, n);
    }
    const top = row(y1, edge, 0, 1, 1);
    for (const t of fill(ol.map(([x, z, nx, nz]) => [x - nx * edge, z - nz * edge]))) g.i.push(top + t);
    return g;
  }
  /* a line [x, y, radius] with its corners rounded: points with the normal on their left */
  function round(pts, closed = false, steps = 6) {
    const out = [],
      n = pts.length;
    pts.forEach((p, k) => {
      const q = pts[(k + n - 1) % n],
        r = pts[(k + 1) % n],
        unit = (a, b) => {
          const l = hypot(b[0] - a[0], b[1] - a[1]) || 1;
          return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
        },
        left = (d) => [-d[1], d[0]];
      if (!closed && (k === 0 || k === n - 1)) {
        out.push([p[0], p[1], ...left(k === 0 ? unit(p, r) : unit(q, p))]);
        return;
      }
      const d1 = unit(q, p),
        d2 = unit(p, r),
        n1 = left(d1),
        n2 = left(d2),
        R = p[2] || 0;
      if (!R) {
        out.push([p[0], p[1], ...n1], [p[0], p[1], ...n2]);
        return;
      }
      const turn = atan2(d1[0] * d2[1] - d1[1] * d2[0], d1[0] * d2[0] + d1[1] * d2[1]),
        t = R * tan(abs(turn) / 2),
        s = turn < 0 ? 1 : -1 /* 1: the corner sticks out, -1: it goes in */,
        cx = p[0] - d1[0] * t - n1[0] * R * s,
        cy = p[1] - d1[1] * t - n1[1] * R * s;
      for (let j = 0; j <= steps; j++) {
        const a = atan2(n1[1], n1[0]) + (turn * j) / steps,
          nx = cos(a),
          ny = sin(a);
        out.push([cx + nx * R * s, cy + ny * R * s, nx, ny]);
      }
    });
    return out;
  }
  /* a profile [r, y, nr, ny] spun around the vertical axis */
  function lathe(prof, seg = 96, ao = () => 1) {
    const g = new Shape();
    let prev = -1;
    prof.forEach(([r, y, nr, ny], k) => {
      const a = g.n;
      for (let j = 0; j <= seg; j++) {
        const t = (j / seg) * TAU;
        g.add(r * sin(t), y, -r * cos(t), nr * sin(t), ny, -nr * cos(t), j / seg, k / (prof.length - 1), ao(r, y));
      }
      if (prev >= 0) g.band(prev, a, seg + 1, false);
      prev = a;
    });
    return g;
  }
  /* a slice of a ring with rounded corners and sides parallel to its neighbours' (an even gap between keys);
     half: half its angle, gap: half the space left on each side, c: corner radius */
  function slice(r0, r1, half, gap, c, n = 14) {
    const out = [],
      er = (t) => [sin(t), -cos(t)],
      d1 = asin((c + gap) / (r1 - c)),
      d0 = asin((c + gap) / (r0 + c)),
      arc = (cx, cy, from, to) => {
        for (let k = 0; k <= 6; k++) {
          const [nx, nz] = er(from + ((to - from) * k) / 6);
          out.push([cx + nx * c, cy + nz * c, nx, nz]);
        }
      },
      at = (r, t) => er(t).map((x) => x * r);
    for (let k = 0; k <= n; k++) {
      const [nx, nz] = er(-(half - d1) + (2 * (half - d1) * k) / n);
      out.push([nx * r1, nz * r1, nx, nz]);
    }
    arc(...at(r1 - c, half - d1), half - d1, half + PI / 2);
    arc(...at(r0 + c, half - d0), half + PI / 2, half - d0 + PI);
    for (let k = 0; k <= n; k++) {
      const [nx, nz] = er(half - d0 - (2 * (half - d0) * k) / n);
      out.push([nx * r0, nz * r0, -nx, -nz]);
    }
    arc(...at(r0 + c, -(half - d0)), PI - (half - d0), 1.5 * PI - half);
    arc(...at(r1 - c, -(half - d1)), 1.5 * PI - half, TAU - (half - d1));
    return out;
  }
  /* a small bar with round ends */
  function pill(w, r) {
    const out = [];
    for (let k = 0; k <= 16; k++) {
      const t = -PI / 2 + (k / 8) * PI,
        s = k <= 8 ? 1 : -1;
      out.push([s * w + cos(t) * r, sin(t) * r, cos(t), sin(t)]);
    }
    return out;
  }
  /* the outline of a rectangle with round corners */
  function rrect(hx, hz, r) {
    const out = [];
    for (let q = 0; q < 4; q++)
      for (let k = 0; k <= 5; k++) {
        const t = (q + k / 5) * (PI / 2),
          sx = q === 0 || q === 3 ? 1 : -1,
          sz = q < 2 ? 1 : -1;
        out.push([sx * (hx - r) + cos(t) * r, sz * (hz - r) + sin(t) * r, cos(t), sin(t)]);
      }
    return out;
  }
  /* a body through round-cornered rectangles [height, half width, half depth, corner]; its faces are very slightly
     convex to the light, so that lacquer shows long soft reflections instead of one flat tone */
  function loft(rows, bulge = 0.14) {
    const g = new Shape(),
      last = rows.length - 1;
    let prev = -1;
    rows.forEach(([y, hx, hz, r], k) => {
      const a = rows[max(0, k - 1)],
        b = rows[min(last, k + 1)],
        dy = b[0] - a[0] || 1,
        at = g.n,
        o = rrect(hx, hz, r);
      for (const [x, z, nx, nz] of o) {
        const n = norm([
          nx + (bulge * x * abs(nz)) / hx,
          (nx * nx * (a[1] - b[1]) + nz * nz * (a[2] - b[2])) / dy + bulge * (k / last - 0.5),
          nz + (bulge * z * abs(nx)) / hz,
        ]);
        g.add(x, y, z, ...n, x, z, 1);
      }
      if (prev >= 0) g.band(prev, at, o.length);
      prev = at;
    });
    return g;
  }
  /* a flat plate with a picture on it: outline [x, z], the picture spans w × h from x = −w/2, z = −h − z0 */
  function plate(ol, w, h, z0) {
    const g = new Shape();
    for (const [x, z] of ol) g.add(x, 0, z, 0, 1, 0, x / w + 0.5, (z + z0 + h) / h);
    g.i.push(...fill(ol));
    return g;
  }
  /* a flat card facing up (or towards the viewer), centred on the origin */
  function card(w, h, upright = false) {
    const g = new Shape();
    for (const [x, y] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ])
      upright
        ? g.add((x * w) / 2, (y * h) / 2, 0, 0, 0, 1, (x + 1) / 2, (1 - y) / 2)
        : g.add((x * w) / 2, 0, (-y * h) / 2, 0, 1, 0, (x + 1) / 2, (1 - y) / 2);
    g.i.push(0, 1, 2, 0, 2, 3);
    return g;
  }

  /* ---------- shaders ---------- */
  const VS = `#version 300 es
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec3 aU;
uniform mat4 uVP,uM,uS;out vec3 vP,vN,vL,vU;out vec4 vS;
void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vN=mat3(uM)*aN;vL=aP;vU=aU;vS=uS*w;gl_Position=uVP*w;}`;
  const HEAD = `#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vP,vN,vL,vU;in vec4 vS;out vec4 oC;
uniform vec3 uEye,uKey;uniform vec4 uStage;uniform float uGain;uniform sampler2DShadow uShadow;uniform sampler2D uEnv;uniform mat4 uM;
#define SAT(x) clamp(x,0.,1.)
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
/* the stage seen in a direction, blurred by the roughness r: read from the picture painted by STAGE */
vec3 stage(vec3 d,float r){
 d/=abs(d.x)+abs(d.y)+abs(d.z);vec2 p=d.xz;if(d.y<0.)p=(1.-abs(d.zx))*vec2(d.x<0.?-1.:1.,d.z<0.?-1.:1.);
 vec3 e=textureLod(uEnv,p*.5+.5,1.0767*log2(max(r,.04)*25.)).rgb;return e*e*8.;}
vec2 fres(float r,float nv){vec4 a=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);
 float b=min(a.x*a.x,exp2(-9.28*nv))*a.x+a.y;return vec2(-1.04,1.04)*b+a.zw;}
/* how much of the key lamp reaches this point: a soft-edged shadow */
float shade(vec3 n){
 vec3 s=vS.xyz/vS.w*.5+.5;if(any(greaterThan(abs(s-.5),vec3(.5))))return 1.;
 float z=s.z-.0016,a=hash(gl_FragCoord.xy)*6.283,o=0.;mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));
 for(int i=0;i<8;i++){float f=float(i);vec2 q=m*vec2(cos(f*2.4),sin(f*2.4))*sqrt((f+.5)/8.)*.012;o+=texture(uShadow,vec3(s.xy+q,z));}
 return o/8.;}
vec3 film(vec3 c){c*=uGain;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(SAT(c),vec3(1./2.2))+(hash(gl_FragCoord.xy+.5)-.5)/255.;}
/* one lit surface: base colour, metalness, roughness, clear coat, light spread along b (brushed metal) */
vec3 surface(vec3 n,vec3 g,vec3 base,float metal,float r,float coat,vec3 b,float brush,float ao,float sh){
 vec3 v=normalize(uEye-vP);float nv=max(dot(n,v),.03);
 vec3 f0=mix(vec3(.045),base,metal),s=vec3(0.);
 if(brush>.001){float w=0.;for(int i=-2;i<=2;i++){float f=float(i)/2.,q=exp(-f*f*1.5);
   s+=q*stage(reflect(-v,normalize(n+b*f*brush)),r);w+=q;}s/=w;}
 else s=stage(reflect(-v,n),r);
 vec2 fr=fres(r,nv);
 vec3 spec=s*(f0*fr.x+fr.y)*mix(.42,1.,sh)*mix(.35,1.,ao);
 vec3 diff=base*(1.-metal)*(stage(n,1.)*.85+vec3(1.,.88,.7)*max(dot(n,uKey),0.)*sh*1.05*uStage.y)*ao;
 vec3 c=spec+diff;
 if(coat>.001){float gv=max(dot(g,v),.02),fc=(.045+.955*pow(1.-gv,5.))*coat;c=c*(1.-fc)+stage(reflect(-v,g),.045)*fc*mix(.5,1.,sh);}
 return c;}
`;
  /* metal and lacquer. uA/uB: colour + metalness at rest and when lit; uQ: roughness ×2, coat ×2;
     uW: brush kind (0 none, 1 turned on a lathe, 2 straight), spread, groove depth, straight brush angle;
     uX: hollow of the key top and its centre, inner glow; uK: dial marks (kind, radii) */
  const SURFACE =
    HEAD +
    `uniform vec4 uA,uB,uQ,uW,uX,uK;uniform float uMix,uOp;uniform vec3 uGlow;
void main(){
 vec3 n=normalize(vN),g=n;float ao=vU.z,m=uMix;
 vec4 mat=mix(uA,uB,m);float r=mix(uQ.x,uQ.y,m),coat=mix(uQ.z,uQ.w,m);
 vec3 b=vec3(0.);float br=0.;
 float flatTop=smoothstep(.80,.98,abs(dot(n,normalize(uM[1].xyz))));
 if(uX.x!=0.){vec2 d=vL.xz-uX.yz;n=normalize(n+mat3(uM)*vec3(d.x,0.,d.y)*uX.x*flatTop);g=n;}
 if(uW.x>0.){
  float rad=length(vL.xz);vec3 rd=rad>1e-4?vec3(vL.x,0.,vL.z)/rad:vec3(1.,0.,0.);
  float at=rad;if(uW.x>1.5){rd=vec3(cos(uW.w),0.,sin(uW.w));at=dot(vL,rd);}
  float px=length(vec2(dFdx(at),dFdy(at))),keep=SAT(1.5-px*160.);
  float gr=(hash(vec2(floor(at*230.),3.))-.5)*.65+(hash(vec2(floor(at*61.),7.))-.5)*.35;
  b=mat3(uM)*rd;br=uW.y*mix(.35,1.,flatTop);
  n=normalize(n+b*gr*uW.z*keep*flatTop);}
 vec3 mark=vec3(1.);
 if(uK.x>.5){float rad=length(vL.xz),a=atan(vL.x,-vL.z)/6.28318;
  /* fine divisions engraved on the face, and a milled grip round the side */
  float d=a*144.,l=abs(fract(d)-.5)*2.,w=fwidth(d)*1.3,five=step(abs(mod(floor(d+.0001)+.5,12.)-.5),.01);
  float line=smoothstep(1.-.11-w,1.-.11+w,l);
  float zone=smoothstep(uK.y-.002,uK.y+.002,rad)*(1.-smoothstep(uK.z-.002,uK.z+.002,rad))*flatTop;
  mark=mix(mark,vec3(.12,.07,.03),line*zone*.85*step(uK.x,1.5));
  float side=SAT((uK.w-vL.y)*60.)*(1.-smoothstep(.2,.55,abs(n.y))),t=a*6.28318;
  n=normalize(n+vec3(cos(t),0.,sin(t))*sin(t*132.)*.55*side*SAT(2.-fwidth(t*132.)));}
 float sh=shade(g);
 vec3 c=surface(n,g,mat.rgb*mark,mat.a,r,coat,b,br,ao,sh);
 /* light from under the keys climbing their sides */
 c+=uGlow*(1.-SAT(vU.z))*(1.-flatTop)*2.2+uGlow*uX.w*.05;
 oC=vec4(film(c),1.)*uOp;}`;
  /* print or engraving on a surface: red channel the main text, green the small one */
  const PRINT =
    HEAD +
    `uniform sampler2D uT;uniform vec4 uCell,uA,uB;uniform vec3 uC2;uniform float uMix,uOp,uCut;
void main(){
 vec2 uv=uCell.xy+vU.xy*uCell.zw;vec4 t=texture(uT,uv);
 float e=1.6/float(textureSize(uT,0).x);
 float edge=texture(uT,uv-vec2(0.,e)).r-texture(uT,uv+vec2(0.,e)).r;
 float a=max(t.r,t.g);if(a<.004)discard;
 vec3 ink=mix(uA.rgb,uB.rgb,uMix),sm=mix(uC2,uB.rgb*1.6+.006,uMix);
 vec3 c=mix(sm,ink,step(t.g,t.r));float sh=shade(normalize(vN));
 vec3 l=stage(vec3(0.,1.,0.),1.)*.9+vec3(1.,.9,.74)*max(dot(normalize(vN),uKey),0.)*sh*1.5*uStage.y;
 c=film(c*mix(l,vec3(1.),mix(uA.a,uB.a,uMix)));
 c+=vec3(1.,.86,.6)*max(edge,0.)*uCut*.55;
 oC=vec4(c,1.)*a*uOp;}`;
  /* a printed plate under varnish: the enamel front of the metronome or, with uMix 1, the mother-of-pearl in the
     middle of the disc, whose colours move with the eye. Its own colours, only dimmed where the lamp does not reach */
  const SCREEN =
    HEAD +
    `uniform sampler2D uT;uniform float uOp,uMix;
void main(){vec3 n=normalize(vN),v=normalize(uEye-vP);vec3 base=pow(texture(uT,vU.xy).rgb,vec3(2.2));
 float f=.045+.955*pow(1.-max(dot(n,v),.02),5.),sh=shade(n);
 if(uMix>.5){vec2 q=vU.xy*9.;
  float w=dot(v.xz,vec2(1.6,1.2))+sin(q.x*.7+1.9*sin(q.y*.5))*.22+sin(q.y*.9-q.x*.4)*.18;
  base*=1.+.055*cos(6.283*(w+vec3(0.,.33,.67)));}
 float l=.60+.46*max(dot(n,uKey),0.)*sh*uStage.y+.04*uStage.z;
 vec3 c=base*min(l,1.02)+stage(reflect(-v,n),.09)*f*mix(.25,.7,sh);
 oC=vec4(pow(SAT(c),vec3(1./2.2))+(hash(gl_FragCoord.xy+.5)-.5)/255.,1.)*uOp;}`;
  /* light spilling around a lamp (added), and the soft shadow an object leaves on the page */
  const GLOW =
    HEAD +
    `uniform vec3 uGlow;uniform float uOp,uMix;uniform vec4 uX;
void main(){vec2 d=(vU.xy-.5)*2.;float r=length(d);
 if(uMix>.5){float a=(1.-smoothstep(uX.x,1.,r));a*=a;oC=vec4(0.,0.,0.,a*uOp);return;}
 float g=exp(-r*r*7.)*.6+exp(-r*r*40.);g*=1.-smoothstep(.75,1.,r);oC=vec4(uGlow*g*uOp,0.);}`;
  /* the lamps of the stage, painted once into a small square picture (each direction has its place in it), one
     size smaller for every step of roughness. A brushed surface looks at the stage many times per pixel: reading
     a picture costs a phone a fraction of what working the lamps out again would */
  const STAGE = `#version 300 es
precision highp float;uniform vec3 uKey;uniform vec4 uStage;uniform vec2 uX;out vec4 oC;
/* a rectangular soft lamp seen along d: c its direction, s its half size, k how much roughness spreads it */
float lamp(vec3 d,vec3 c,vec2 s,float k){
 float t=dot(d,c);if(t<=.02)return 0.;
 vec3 u=normalize(cross(vec3(0.,1.,.01),c)),v=cross(c,u),p=d/t;
 vec2 q=vec2(abs(dot(p,u)),abs(dot(p,v)));
 vec2 e=(1.-smoothstep(max(s-k,vec2(0.)),s+k,q))*(s/(s+k*.72));
 return e.x*e.y;}
/* the stage seen in a direction: a key lamp above and behind, a warm side lamp, a cold rim, a low fill in front.
   uStage: how light the room is, lamp strength, warmth of the beat, a large lamp in front (for things that stand) */
vec3 lights(vec3 d,float r){
 float k=mix(.03,.95,r),day=uStage.x,on=uStage.y;
 vec3 c=mix(mix(vec3(.007,.007,.010),vec3(.055,.048,.042),day),mix(vec3(.040,.032,.024),vec3(.30,.275,.25),day),smoothstep(-.35,1.,d.y));
 on*=1.+day*.22;
 c+=vec3(1.,.80,.56)*lamp(d,uKey,vec2(.46,.13),k)*(4.0+uStage.z*1.8)*on;
 c+=vec3(1.,.92,.82)*lamp(d,normalize(vec3(uKey.x+.66,.78,uKey.z+.34)),vec2(.07,.30),k)*2.6*on;
 c+=vec3(1.,.90,.80)*lamp(d,normalize(vec3(uKey.x-.55,.80,uKey.z+.42)),vec2(.05,.22),k)*1.5*on;
 c+=vec3(1.,.56,.24)*lamp(d,normalize(vec3(.93,.34,.16)),vec2(.20,.55),k)*1.5*on;
 c+=vec3(.50,.64,1.)*lamp(d,normalize(vec3(-.92,.30,-.10)),vec2(.10,.62),k)*1.05*on;
 c+=vec3(1.,.88,.74)*lamp(d,normalize(vec3(.05,.42,.90)),vec2(.95,.12),k)*.6*on;
 if(uStage.w>0.){
  c+=vec3(1.,.91,.78)*lamp(d,normalize(vec3(-.46,.36,.80)),vec2(.30,.44),k)*2.5*uStage.w*on;
  c+=vec3(1.,.80,.58)*lamp(d,normalize(vec3(.30,-.10,.94)),vec2(.42,.16),k)*.8*uStage.w*on;
  c+=vec3(.72,.82,1.)*lamp(d,normalize(vec3(.97,.12,.30)),vec2(.05,.70),k)*1.3*uStage.w*on;}
 return c;}
void main(){vec2 p=gl_FragCoord.xy*uX.x*2.-1.;float y=1.-abs(p.x)-abs(p.y);
 if(y<0.)p=(1.-abs(p.yx))*vec2(p.x<0.?-1.:1.,p.y<0.?-1.:1.);
 oC=vec4(sqrt(lights(normalize(vec3(p.x,y,p.y)),uX.y)/8.),1.);}`;
  const FULL = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.),0.,1.);}`;
  const DEPTH_FS = `#version 300 es
precision mediump float;void main(){}`;

  /* ---------- renderer ---------- */
  function renderer(canvas) {
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    if (!gl) return null;
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
      return s;
    };
    const program = (fs, vs = VS) => {
      const p = gl.createProgram();
      gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
      const u = {};
      for (let k = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; k >= 0; k--) {
        const n = gl.getActiveUniform(p, k).name;
        u[n] = gl.getUniformLocation(p, n);
      }
      return { p, u };
    };
    const P = {};
    try {
      P.surface = program(SURFACE);
      P.print = program(PRINT);
      P.screen = program(SCREEN);
      P.glow = program(GLOW);
      P.depth = program(DEPTH_FS);
      P.stage = program(STAGE, FULL);
    } catch (e) {
      console.warn('Tonica 3D: ' + e.message);
      return null;
    }
    const mesh = (g) => {
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.v), gl.STATIC_DRAW);
      for (let k = 0; k < 3; k++) {
        gl.enableVertexAttribArray(k);
        gl.vertexAttribPointer(k, 3, gl.FLOAT, false, 36, k * 12);
      }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(g.i), gl.STATIC_DRAW);
      gl.bindVertexArray(null);
      return { vao, n: g.i.length };
    };
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
    /* a texture painted with the 2D canvas; paint() again whenever the text changes */
    const sheet = (w, h) => {
      const cv = document.createElement('canvas');
      cv.width = w;
      cv.height = h;
      const t = gl.createTexture(),
        c = cv.getContext('2d');
      return {
        t,
        w,
        h,
        paint(draw) {
          c.setTransform(1, 0, 0, 1, 0, 0);
          c.clearRect(0, 0, w, h);
          draw(c, w, h);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, cv);
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
        },
      };
    };
    /* the shadow of the key lamp */
    const SH = 1024,
      depth = gl.createTexture(),
      fb = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, depth);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SH, SH);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    /* the picture of the stage: six sizes, from a mirror (0) to a matt surface (5) */
    const ENV = 256,
      LEVELS = 6,
      env = gl.createTexture(),
      efb = gl.createFramebuffer(),
      empty = gl.createVertexArray();
    let baked = '';
    gl.bindTexture(gl.TEXTURE_2D, env);
    gl.texStorage2D(gl.TEXTURE_2D, LEVELS, gl.RGB10_A2, ENV, ENV);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const bake = (light) => {
      const id = [...light.key, ...light.stage].map((x) => x.toFixed(3)).join();
      if (id === baked) return;
      baked = id;
      gl.bindFramebuffer(gl.FRAMEBUFFER, efb);
      gl.useProgram(P.stage.p);
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);
      gl.bindVertexArray(empty);
      set(P.stage.u.uKey, light.key);
      set(P.stage.u.uStage, light.stage);
      for (let k = 0; k < LEVELS; k++) {
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, env, k);
        gl.viewport(0, 0, ENV >> k, ENV >> k);
        set(P.stage.u.uX, [1 / (ENV >> k), 0.04 * 25 ** (k / (LEVELS - 1))]);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };

    const r = { gl, mesh, sheet, q: 1, lost: false };
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      r.lost = true;
      r.onlost?.();
    });
    r.resize = () => {
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        d = min(window.devicePixelRatio || 1, 2) * r.q,
        W = max(2, Math.round(w * d)),
        H = max(2, Math.round(h * d));
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      return w > 0 && h > 0;
    };
    const set = (loc, v) => {
      if (loc === undefined) return;
      if (typeof v === 'number') gl.uniform1f(loc, v);
      else if (v.length === 2) gl.uniform2fv(loc, v);
      else if (v.length === 3) gl.uniform3fv(loc, v);
      else if (v.length === 4) gl.uniform4fv(loc, v);
      else gl.uniformMatrix4fv(loc, false, v);
    };
    /* items: { kind, mesh, m (matrix), u (uniforms), cast (throws a shadow), tex } in drawing order */
    r.draw = (items, cam, light) => {
      const VP = mul(cam.p, cam.v),
        S = mul(
          ortho(light.size, light.size, 0.1, 12),
          lookAt(
            light.key.map((x) => x * 6),
            light.at || [0, 0, 0],
            [0, 0, -1],
          ),
        );
      bake(light);
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.viewport(0, 0, SH, SH);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.POLYGON_OFFSET_FILL);
      gl.polygonOffset(1.6, 3);
      gl.useProgram(P.depth.p);
      set(P.depth.u.uVP, S);
      for (const it of items)
        if (it.cast) {
          set(P.depth.u.uM, it.m);
          gl.bindVertexArray(it.mesh.vao);
          gl.drawElements(gl.TRIANGLES, it.mesh.n, gl.UNSIGNED_SHORT, 0);
        }
      gl.disable(gl.POLYGON_OFFSET_FILL);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, env);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, depth);
      gl.activeTexture(gl.TEXTURE0);
      let cur = null;
      for (const it of items) {
        const pr = P[it.kind];
        if (pr !== cur) {
          cur = pr;
          gl.useProgram(pr.p);
          set(pr.u.uVP, VP);
          set(pr.u.uS, S);
          set(pr.u.uEye, cam.eye);
          set(pr.u.uKey, light.key);
          set(pr.u.uStage, light.stage);
          set(pr.u.uGain, light.gain);
          if (pr.u.uShadow) gl.uniform1i(pr.u.uShadow, 1);
          if (pr.u.uEnv) gl.uniform1i(pr.u.uEnv, 2);
          if (pr.u.uT) gl.uniform1i(pr.u.uT, 0);
          const flat = it.kind !== 'surface';
          flat ? gl.enable(gl.BLEND) : gl.disable(gl.BLEND);
          gl.depthMask(!flat || it.kind === 'screen');
          gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        }
        if (it.kind === 'glow' || it.kind === 'print') {
          it.through ? gl.disable(gl.DEPTH_TEST) : gl.enable(gl.DEPTH_TEST);
        } else gl.enable(gl.DEPTH_TEST);
        set(pr.u.uM, it.m);
        set(pr.u.uOp, it.op ?? 1);
        for (const k in it.u) set(pr.u[k], it.u[k]);
        if (it.tex) gl.bindTexture(gl.TEXTURE_2D, it.tex.t);
        gl.bindVertexArray(it.mesh.vao);
        gl.drawElements(gl.TRIANGLES, it.mesh.n, gl.UNSIGNED_SHORT, 0);
      }
      gl.bindVertexArray(null);
      gl.depthMask(true);
    };
    r.free = () => {
      r.onlost = null; /* given back on purpose: nobody has to draw it again */
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
    return r;
  }

  /* ---------- materials ---------- */
  const BRASS = [0.93, 0.56, 0.21, 1],
    EBONY = [0.034, 0.024, 0.0195, 0.25],
    LACQUER = [0.014, 0.0105, 0.0095, 0],
    AMBER = [1.0, 0.52, 0.12];
  const metal = (c, rough, brush, groove, kind = 1, angle = 0) => ({
    uA: c,
    uB: c,
    uQ: [rough, rough, 0, 0],
    uW: [kind, brush, groove, angle],
    uX: [0, 0, 0, 0],
    uK: [0, 0, 0, 0],
    uGlow: [0, 0, 0],
    uMix: 0,
  });
  const lacquer = () => ({ ...metal(LACQUER, 0.5, 0, 0, 0), uQ: [0.5, 0.5, 1, 1] });

  /* the point where a pointer meets the horizontal plane at height y */
  function hitPlane(canvas, cam, x, y, plane) {
    const b = canvas.getBoundingClientRect(),
      nx = ((x - b.left) / b.width) * 2 - 1,
      ny = 1 - ((y - b.top) / b.height) * 2,
      t = tan(cam.fov / 2),
      v = cam.v,
      dir = [0, 1, 2].map((k) => v[k * 4] * nx * t * cam.aspect + v[k * 4 + 1] * ny * t - v[k * 4 + 2]);
    const k = plane.n === 'z' ? (plane.at - cam.eye[2]) / dir[2] : (plane.at - cam.eye[1]) / dir[1];
    return cam.eye.map((e, j) => e + dir[j] * k);
  }

  /* =====================================================================================================
     THE CIRCLE OF KEYS — two rings of keys turning inside a brass bezel; the ones under the window turn to
     brass and rise. render(s): s.phi the turn in radians (clockwise), s.mode 0 major … 1 minor, s.press the
     key held down, s.now the one sounding, s.leds the marked ones, s.look the camera lean, s.enter 0 … 1.
     ===================================================================================================== */
  const RING = [
    { r0: 0.645, r1: 0.988, top: 0.135, label: [0.4, 0.2], at: 0.812, led: 0.116 },
    { r0: 0.402, r1: 0.628, top: 0.095, label: [0.272, 0.136], at: 0.51, led: 0.066 },
  ];
  const STEP = TAU / 12;
  /* angular distance in (−π, π] */
  const wrap = (a) => a - TAU * Math.round(a / TAU);
  const smooth = (a, b, x) => {
    const t = min(1, max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  function wheel(canvas) {
    const R = renderer(canvas);
    if (!R) return null;
    const M = {
      key: RING.map((g) => R.mesh(extrude(slice(g.r0, g.r1, STEP / 2, 0.0075, 0.03), 0, g.top, 0.014))),
      plate: R.mesh(
        lathe(
          [
            [0.02, 0, 0, 1],
            [1.02, 0, 0, 1],
          ],
          72,
        ),
      ),
      /* bezel: an inner lip, a flat face for the marks, a round shoulder, a milled grip */
      bezel: R.mesh(
        lathe(
          round([
            [0.999, 0.02],
            [0.999, 0.178, 0.012],
            [1.018, 0.19, 0.012],
            [1.142, 0.19, 0.024],
            [1.168, 0.15, 0.02],
            [1.168, 0.01, 0.02],
            [1.14, -0.02],
          ]),
          160,
        ),
      ),
      base: R.mesh(
        lathe(
          round([
            [1.02, 0.0],
            [1.14, 0.0, 0.0],
            [1.205, -0.015, 0.03],
            [1.22, -0.09, 0.04],
            [1.15, -0.15, 0.04],
            [0.9, -0.16],
          ]),
          128,
        ),
      ),
      collar: R.mesh(
        lathe(
          round([
            [0.252, 0.05],
            [0.26, 0.108, 0.008],
            [0.272, 0.117, 0.008],
            [0.376, 0.115, 0.012],
            [0.388, 0.09, 0.012],
            [0.388, 0.0],
          ]),
          112,
        ),
      ),
      glass: R.mesh(card(0.52, 0.52)),
      bar: R.mesh(
        extrude(
          round(
            [
              [-0.012, -1.006, 0.009],
              [0.012, -1.006, 0.009],
              [0.012, -0.376, 0.009],
              [-0.012, -0.376, 0.009],
            ],
            true,
            3,
          ).map(([x, z, nx, nz]) => [x, z, -nx, -nz]),
          0.08,
          0.196,
          0.0082,
          5,
        ),
      ),
      led: R.mesh(extrude(pill(0, 0.0155), 0, 0.005, 0.003, 3)),
      socket: R.mesh(extrude(pill(0, 0.0195), 0, 0.0022, 0.001, 2)),
      big: R.mesh(card(...RING[0].label)),
      small: R.mesh(card(...RING[1].label)),
      num: R.mesh(card(0.21, 0.105)),
      glow: R.mesh(card(1, 1)),
      ground: R.mesh(card(2.5, 2.7)),
    };
    /* the lettering: 6 columns of 2:1 cells */
    const COLS = 6,
      CW = 2 / COLS / 2,
      atlas = R.sheet(2048, 2048),
      screen = R.sheet(512, 512),
      cell = (k) => [(k % COLS) * CW, Math.floor(k / COLS) * (CW / 2), CW, CW / 2];
    const NUM_AT = [
      [-1, 0],
      [0, 0],
      [1, 0],
      [-1, 1],
      [0, 1],
      [1, 1],
    ];
    const cam = { fov: 0.44, aspect: 1, eye: [0, 4, 3], v: null, p: null };
    const aim = (s) => {
      cam.aspect = canvas.clientWidth / max(1, canvas.clientHeight);
      const e = 1 - s.enter,
        el = 1.03 + s.look[1] * 0.1 - e * 0.62,
        az = s.look[0] * 0.16 - e * 0.5,
        /* far enough for the whole bezel to fit across, whatever the shape of the canvas */
        d = (1.262 / tan(cam.fov / 2) / min(1, cam.aspect * 0.985)) * (1 + e * 0.5);
      cam.eye = [sin(az) * cos(el) * d, sin(el) * d, cos(az) * cos(el) * d];
      /* a little above the middle, so its shadow has room below */
      cam.v = lookAt(cam.eye, [0, -0.02, 0.13]);
      cam.p = perspective(cam.fov, cam.aspect, 0.5, 20);
    };
    const brassKey = (k, ring) => ({
      uA: EBONY,
      uB: [BRASS[0], BRASS[1], BRASS[2], 1],
      uQ: [0.42, 0.3, 0.9, 0.1],
      uW: [2, 0.16, 0.1, PI / 2],
      uK: [0, 0, 0, 0],
      uX: [ring ? 0.42 : 0.3, 0, -RING[ring].at, 0],
    });
    const FIX = {
      bezel: { ...metal(BRASS, 0.17, 0.12, 0.07), uK: [1, 1.106, 1.13, 0.14] },
      collar: metal(BRASS, 0.2, 0.14, 0.08),
      bar: metal([1, 0.62, 0.24, 1], 0.3, 0, 0, 0),
      socket: metal([0.02, 0.02, 0.02, 0.4], 0.4, 0, 0, 0),
      base: lacquer(),
    };
    const view = {
      kind: '3d',
      /* labels: 24 of [main, small] (majors by fifths, then minors), nums: 6 numerals for major, 6 for minor,
         then the minor key's dominant */
      labels(list, nums, font) {
        atlas.paint((c, w) => {
          const cw = w * CW,
            ch = cw / 2;
          c.textAlign = 'center';
          /* one word in a cell, its capitals centred at y whatever the font, never wider than its key */
          const word = (k, txt, dy, px, wt, ink) => {
            c.font = `${wt} ${px}px ${font}`;
            const m = c.measureText(txt).width;
            if (m > cw * 0.88) c.font = `${wt} ${(px * cw * 0.88) / m}px ${font}`;
            c.fillStyle = ink;
            c.fillText(
              txt,
              (k % COLS) * cw + cw / 2,
              Math.floor(k / COLS) * ch + ch * (0.5 + dy) + c.measureText('H').actualBoundingBoxAscent / 2,
            );
          };
          const put = (k, main, small, size, wt) => {
            word(k, main, small ? -0.13 : 0, size, wt, '#f00');
            if (small) word(k, small, 0.3, size * 0.47, 600, '#0f0');
          };
          list.forEach(([a, b], k) => put(k, a, b, k < 12 ? ch * 0.66 : ch * 0.58, 700));
          nums.forEach((n, k) => put(24 + k, n, '', ch * 0.74, 700));
        });
      },
      /* the round display in the middle: draw(context, size) */
      hub(draw) {
        screen.paint((c, w) => draw(c, w));
      },
      /* { r, a }: distance from the centre and clockwise angle from the top, on the keys' plane */
      polar(x, y) {
        const p = hitPlane(canvas, cam, x, y, { at: 0.12 });
        return { r: hypot(p[0], p[2]), a: atan2(p[0], -p[2]) };
      },
      resize: R.resize,
      free: R.free,
      get quality() {
        return R.q;
      },
      set quality(q) {
        R.q = q;
        R.resize();
      },
      set onlost(f) {
        R.onlost = f;
      },
      render(s) {
        if (R.lost || !R.resize()) return;
        aim(s);
        const day = s.day,
          key = norm([-0.2 + s.look[0] * 0.22, 0.8, -0.58 + s.look[1] * 0.12]);
        const items = [],
          add = (kind, mesh, m, u, extra) => items.push({ kind, mesh, m, u, ...extra });
        add(
          'glow',
          M.ground,
          move(0, -0.158, 0.18),
          { uMix: 1, uX: [0.66, 0, 0, 0], uGlow: [0, 0, 0] },
          { op: day ? 0.62 : 0.85 },
        );
        add('surface', M.base, move(0, 0, 0), FIX.base, { cast: true });
        /* the plate glows under the window: the light leaks through the gaps */
        add('surface', M.plate, move(0, 0, 0), { ...metal([0.02, 0.02, 0.022, 0.6], 0.5, 0, 0, 0) });
        add(
          'glow',
          M.glow,
          chain(move(0, 0.003, -0.66), scale(1.75, 1, 1.35)),
          { uGlow: [1, 0.46, 0.1], uMix: 0, uX: [0, 0, 0, 0] },
          { op: 0.5 + (s.beat || 0) * 0.9 },
        );
        const letters = [],
          lamps = [];
        for (let g = 0; g < 2; g++)
          for (let k = 0; k < 12; k++) {
            const G = RING[g],
              id = g * 12 + k,
              a = wrap(k * STEP + s.phi),
              /* under the window: three keys of each ring */
              inWin = smooth(0.86, 0.72, abs(a)),
              /* the dominant of the minor key stands apart, four steps clockwise */
              dom = g === 0 ? s.mode * smooth(0.3, 0.16, abs(wrap(a - 4 * STEP))) : 0,
              on = max(inWin, dom),
              tonic = smooth(0.3, 0.1, abs(a)) * (g ? s.mode : 1 - s.mode),
              now = s.now[id] || 0,
              y = on * 0.026 + tonic * 0.024 + now * 0.03 - (s.press[id] || 0) * 0.045,
              m = mul(turnY(-(k * STEP + s.phi)), move(0, y, 0)),
              u = brassKey(k, g);
            u.uMix = min(1, on * (0.72 + 0.28 * tonic + 0.2 * now));
            u.uGlow = AMBER.map((c) => c * (on * 0.16 + tonic * 0.24 + now * 1.1));
            u.uX[3] = now;
            add('surface', M.key[g], m, u, { cast: true });
            const px = sin(k * STEP + s.phi),
              pz = -cos(k * STEP + s.phi);
            letters.push([
              g ? M.small : M.big,
              move(px * G.at, G.top + y + 0.0022, pz * G.at),
              {
                uCell: cell(id),
                uA: [0.97, 0.92, 0.82, 0.6],
                uB: [0.045, 0.026, 0.01, 0],
                uC2: [0.66, 0.59, 0.5],
                uMix: smooth(0.35, 0.65, on),
                uCut: on,
              },
              { op: 0.86 + 0.14 * on },
            ]);
            if (s.leds[id] > 0.01) {
              const lx = px * G.at,
                lz = pz * G.at + (g || s.pair ? G.led : 0.092),
                ly = G.top + y + 0.0008;
              add('surface', M.socket, move(lx, ly, lz), FIX.socket);
              add('surface', M.led, move(lx, ly, lz), {
                ...metal([0.95, 0.9, 0.84, 0], 0.3, 0, 0, 0),
                uQ: [0.3, 0.3, 1, 1],
              });
              if (now > 0.02) lamps.push([lx, ly + 0.016, lz, 0.25, s.leds[id] * now]);
            }
          }
        add('surface', M.bezel, move(0, 0, 0), FIX.bezel, { cast: true });
        add('surface', M.collar, move(0, 0, 0), FIX.collar, { cast: true });
        for (const a of [-1.5, 1.5]) add('surface', M.bar, turnY(-a * STEP), FIX.bar, { cast: true });
        add('screen', M.glass, move(0, 0.1, 0), { uMix: 1 }, { tex: screen });
        /* numerals engraved on the bezel (outer ring) and on the collar (inner ring) */
        const num = (k, a, r, y, op) =>
          op > 0.01 &&
          items.push({
            kind: 'print',
            mesh: M.num,
            m: move(sin(a) * r, y, -cos(a) * r),
            u: {
              uCell: cell(24 + k),
              uA: [0.05, 0.028, 0.01, 0],
              uB: [0.05, 0.028, 0.01, 0],
              uC2: [0, 0, 0],
              uMix: 0,
              uCut: 1,
            },
            tex: atlas,
            op,
          });
        for (const [mesh, m, u, e] of letters) items.push({ kind: 'print', mesh, m, u, tex: atlas, ...e });
        NUM_AT.forEach(([a, inner], k) => {
          const r = inner ? 0.324 : 1.062,
            y = inner ? 0.1192 : 0.192;
          num(k, a * STEP, r, y, 1 - s.mode);
          num(6 + k, a * STEP, r, y, s.mode);
        });
        num(12, 4 * STEP, 1.062, 0.192, s.mode);
        for (const [x, y, z, size, op] of lamps)
          add(
            'glow',
            M.glow,
            chain(move(x, y, z), scale(size, 1, size)),
            { uGlow: [1, 0.55, 0.16], uMix: 0, uX: [0, 0, 0, 0] },
            { op },
          );
        R.draw(items, cam, { key, size: 1.5, stage: [day ? 1 : 0, 1, s.beat || 0, 0], gain: day ? 0.92 : 1.05 });
      },
    };
    return view;
  }

  /* =====================================================================================================
     THE METRONOME — a lacquered pyramid with a brass rod; the front is a lit display with the tempo scale.
     render(s): s.angle the lean of the rod, s.pos where the weight is (0 low and fast … 1 high and slow),
     s.wind the turn of the key on its side, s.hold how much the weight is being held, then as in the wheel.
     ===================================================================================================== */
  function metronome(canvas) {
    const R = renderer(canvas);
    if (!R) return null;
    const H = 1.86,
      LOW = [0.62, 0.46],
      TOP = [0.27, 0.2],
      lean = Math.atan((LOW[1] - TOP[1]) / H),
      LEN = H / cos(lean),
      /* the front, in its own measures: x across, v up along the slope from the foot */
      half = (v) => LOW[0] + ((TOP[0] - LOW[0]) * v) / LEN,
      V0 = 0.085,
      V1 = 1.765,
      /* the front holds two pictures: the scale above, the readout below this height */
      VJ = 0.5,
      PIV = 0.575,
      ROD = 1.15,
      TRAVEL = [0.2, 1.08],
      GW = 1.1,
      /* the brass round the pictures */
      EDGE = 0.078,
      out = (ol) => ol.map(([x, z, nx, nz]) => [x, z, -nx, -nz]),
      trap = (m, a, b, ra, rb) =>
        out(
          round(
            [
              [-half(a) + m, -a, ra],
              [half(a) - m, -a, ra],
              [half(b) - m, -b, rb],
              [-half(b) + m, -b, rb],
            ],
            true,
            5,
          ),
        );
    const M = {
      body: R.mesh(
        loft([
          [-1, LOW[0], LOW[1], 0.05],
          [-1 + H, TOP[0], TOP[1], 0.035],
        ]),
      ),
      roof: R.mesh(
        loft(
          [
            [-1 + H + 0.045, 0.262, 0.193, 0.03],
            [-1 + H + 0.15, 0.1, 0.075, 0.02],
            [-1 + H + 0.162, 0.07, 0.05, 0.02],
            [-1 + H + 0.164, 0.001, 0.001, 0.0004],
          ],
          0.2,
        ),
      ),
      ring: R.mesh(extrude(rrect(0.288, 0.218, 0.036), 0, 0.05, 0.014)),
      foot: R.mesh(extrude(rrect(0.7, 0.54, 0.07), 0, 0.12, 0.03, 6)),
      band: R.mesh(extrude(rrect(0.645, 0.485, 0.05), 0, 0.034, 0.012)),
      ball: R.mesh(
        lathe(
          round([
            [0.001, 0],
            [0.05, 0, 0.02],
            [0.058, -0.03, 0.02],
            [0.03, -0.06],
          ]),
          28,
        ),
      ),
      frame: R.mesh(extrude(trap(0.052, V0 - 0.026, V1 + 0.026, 0.05, 0.04), 0, 0.03, 0.012)),
      upper: R.mesh(plate(trap(EDGE, VJ, V1, 0, 0.024), GW, V1 - VJ, VJ)),
      lower: R.mesh(plate(trap(EDGE, V0, VJ, 0.03, 0), GW, VJ - V0, V0)),
      rod: R.mesh(
        extrude(
          out(
            round(
              [
                [-0.0105, 0.05, 0.004],
                [0.0105, 0.05, 0.004],
                [0.0105, -ROD, 0.004],
                [-0.0105, -ROD, 0.004],
              ],
              true,
              3,
            ),
          ),
          0,
          0.016,
          0.0036,
          3,
        ),
      ),
      weight: R.mesh(
        extrude(
          out(
            round(
              [
                [-0.068, 0.066, 0.02],
                [0.068, 0.066, 0.02],
                [0.1, -0.066, 0.02],
                [-0.1, -0.066, 0.02],
              ],
              true,
              5,
            ),
          ),
          -0.022,
          0.044,
          0.014,
          5,
        ),
      ),
      hub: R.mesh(
        lathe(
          round([
            [0.0001, 0.052],
            [0.03, 0.05, 0.01],
            [0.042, 0.036, 0.01],
            [0.05, 0.0],
          ]),
          48,
        ),
      ),
      shaft: R.mesh(
        lathe(
          round([
            [0.05, -0.02],
            [0.05, 0.016, 0.006],
            [0.02, 0.018],
            [0.02, 0.12],
            [0.0001, 0.12],
          ]),
          32,
        ),
      ),
      wing: R.mesh(extrude(pill(0.055, 0.04), -0.009, 0.009, 0.006, 4)),
      ground: R.mesh(card(1.94, 1.6)),
      glow: R.mesh(card(1, 1)),
    };
    const SW = 640,
      px = SW / GW,
      scaleTex = R.sheet(SW, Math.round((V1 - VJ) * px)),
      readTex = R.sheet(SW, Math.round((VJ - V0) * px));
    const cam = { fov: 0.4, aspect: 1, eye: [0, 0, 6], v: null, p: null };
    const aim = (s) => {
      cam.aspect = canvas.clientWidth / max(1, canvas.clientHeight);
      const e = 1 - s.enter,
        el = 0.17 + s.look[1] * 0.1 + e * 0.35,
        az = 0.36 + s.look[0] * 0.3 - e * 1.1,
        d = (1.3 / tan(cam.fov / 2) / min(1, cam.aspect / 0.72)) * (1 + e * 0.45);
      cam.eye = [sin(az) * cos(el) * d, sin(el) * d, cos(az) * cos(el) * d];
      cam.v = lookAt(cam.eye, [0.03, -0.1, 0]);
      cam.p = perspective(cam.fov, cam.aspect, 0.5, 20);
    };
    const FRONT = chain(move(0, -1, LOW[1]), turnX(-lean), turnX(PI / 2)),
      brass = (rough, spread, groove, kind = 2, angle = 0) => metal(BRASS, rough, spread, groove, kind, angle),
      FIX = {
        body: { ...lacquer(), uQ: [0.42, 0.42, 1, 1] },
        foot: { ...lacquer(), uQ: [0.42, 0.42, 1, 1] },
        ring: brass(0.22, 0.12, 0.06),
        frame: brass(0.24, 0.1, 0.05, 2, PI / 2),
        rod: brass(0.2, 0, 0, 0),
        hub: brass(0.2, 0.14, 0.08, 1),
        shaft: brass(0.22, 0, 0, 0),
        weight: { ...brass(0.24, 0.14, 0.09), uX: [0.9, 0, 0, 0] },
      };
    const view = {
      kind: '3d',
      /* the two pictures on the front. scale: draw(context, width, height, at, pivot, wide), at(pos) is the height, in
         pixels, of the mark the weight points to, wide(y) how far the plate goes from its middle at that height;
         readout: draw(context, width, height) */
      scale(draw) {
        scaleTex.paint((c, w, h) =>
          draw(
            c,
            w,
            h,
            (pos) => h - (PIV - VJ + TRAVEL[0] + pos * (TRAVEL[1] - TRAVEL[0])) * px,
            h - (PIV - VJ) * px,
            (y) => (half(VJ + (h - y) / px) - EDGE) * px,
          ),
        );
      },
      readout(draw) {
        readTex.paint(draw);
      },
      /* where the weight is on the page, in pixels from the corner of the canvas, with the rod upright */
      spot(pos) {
        if (!cam.v) return null;
        const q = chain(
            cam.p,
            cam.v,
            FRONT,
            move(0, 0.08, -(PIV + TRAVEL[0] + pos * (TRAVEL[1] - TRAVEL[0]) - 0.066)),
          ).slice(12),
          w = canvas.clientWidth,
          h = canvas.clientHeight;
        return [((q[0] / q[3] + 1) / 2) * w, ((1 - q[1] / q[3]) / 2) * h];
      },
      /* what is under the pointer: { pos: along the travel of the weight, off: distance from the rod } */
      hit(x, y, angle) {
        const b = canvas.getBoundingClientRect(),
          nx = ((x - b.left) / b.width) * 2 - 1,
          ny = 1 - ((y - b.top) / b.height) * 2,
          t = tan(cam.fov / 2),
          v = cam.v,
          dir = [0, 1, 2].map((k) => v[k * 4] * nx * t * cam.aspect + v[k * 4 + 1] * ny * t - v[k * 4 + 2]),
          F = FRONT,
          into = (q) => [0, 1, 2].map((k) => F[k * 4] * q[0] + F[k * 4 + 1] * q[1] + F[k * 4 + 2] * q[2]),
          o = into(sub(cam.eye, [F[12], F[13], F[14]])),
          d = into(dir),
          k = (0.08 - o[1]) / d[1],
          right = o[0] + d[0] * k,
          up = -(o[2] + d[2] * k) - PIV;
        return {
          pos: (up * cos(angle) + right * sin(angle) - TRAVEL[0]) / (TRAVEL[1] - TRAVEL[0]),
          off: right * cos(angle) - up * sin(angle),
        };
      },
      resize: R.resize,
      free: R.free,
      get quality() {
        return R.q;
      },
      set quality(q) {
        R.q = q;
        R.resize();
      },
      set onlost(f) {
        R.onlost = f;
      },
      render(s) {
        if (R.lost || !R.resize()) return;
        aim(s);
        const day = s.day,
          key = norm([-0.42 + s.look[0] * 0.25, 0.8, 0.52 + s.look[1] * 0.12]),
          items = [],
          add = (kind, mesh, m, u, extra) => items.push({ kind, mesh, m, u, ...extra }),
          cast = { cast: true };
        add(
          'glow',
          M.ground,
          move(0, -1.212, 0.06),
          { uMix: 1, uX: [0.55, 0, 0, 0], uGlow: [0, 0, 0] },
          { op: day ? 0.62 : 0.85 },
        );
        for (const [x, z] of [
          [-0.56, 0.4],
          [0.56, 0.4],
          [-0.56, -0.4],
          [0.56, -0.4],
        ])
          add('surface', M.ball, move(x, -1.15, z), FIX.hub, cast);
        add('surface', M.foot, move(0, -1.15, 0), FIX.foot, cast);
        add('surface', M.band, move(0, -1.034, 0), FIX.ring, cast);
        add('surface', M.body, move(0, 0, 0), FIX.body, cast);
        add('surface', M.ring, move(0, -1 + H, 0), FIX.ring, cast);
        add('surface', M.roof, move(0, 0, 0), FIX.body, cast);
        add('surface', M.frame, FRONT, FIX.frame, cast);
        /* the key that winds it, on the right side; it unwinds slowly while the rod swings */
        const kx = 0.62 - (0.35 * 0.36) / H,
          side = chain(move(kx, -0.64, 0), turnZ(0.186), turnX(s.wind), turnZ(-PI / 2));
        add('surface', M.shaft, side, FIX.shaft, cast);
        add('surface', M.wing, chain(side, move(0, 0.15, 0), turnX(PI / 2)), FIX.shaft, cast);
        const swing = chain(FRONT, move(0, 0.052, -PIV), turnY(-s.angle)),
          along = TRAVEL[0] + s.pos * (TRAVEL[1] - TRAVEL[0]);
        add('surface', M.rod, swing, FIX.rod, cast);
        add(
          'surface',
          M.weight,
          chain(swing, move(0, s.hold * 0.03, -along + 0.066), scale(1 + s.hold * 0.06, 1, 1 + s.hold * 0.06)),
          FIX.weight,
          cast,
        );
        add('surface', M.hub, chain(FRONT, move(0, 0.03, -PIV)), FIX.hub, cast);
        const glass = chain(FRONT, move(0, 0.031, 0));
        add('screen', M.upper, glass, { uMix: 0 }, { tex: scaleTex });
        add('screen', M.lower, glass, { uMix: 0 }, { tex: readTex });
        R.draw(items, cam, {
          key,
          size: 1.5,
          at: [0, -0.1, 0],
          stage: [day ? 1 : 0, 1, s.beat || 0, 1],
          gain: day ? 0.92 : 1.05,
        });
      },
    };
    return view;
  }

  return { wheel, metronome };
})();
