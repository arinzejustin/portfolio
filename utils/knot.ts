// A closed trefoil tube. Each instance draws one strip around the cross section.
// Generate the surface on the GPU so pointer movement only changes two uniforms.
const vertex = `#version 300 es
precision highp float;
uniform vec3 angles;
out vec3 n;
out vec3 tangent;
out float depth;
out vec2 uv;
out float visibility;
const float TAU = 6.2831853;

vec3 curve(float t) {
  return vec3(sin(t) + 2. * sin(2. * t), cos(t) - 2. * cos(2. * t), -1.12 * sin(3. * t));
}
mat2 rotate(float a) { return mat2(cos(a), sin(a), -sin(a), cos(a)); }
vec3 orient(vec3 p) {
  p.yz = rotate(angles.x) * p.yz;
  p.xz = rotate(angles.y) * p.xz;
  p.xy = rotate(angles.z) * p.xy;
  return p;
}
void main() {
  uv = vec2(float(gl_InstanceID + gl_VertexID % 2) / 288., float(gl_VertexID / 2) / 80.);
  float t = uv.x * TAU;
  float a = uv.y * TAU;
  float twist = t * 2.;
  vec3 center = curve(t);
  vec3 dir = normalize(curve(t + .002) - curve(t - .002));
  vec3 side = normalize(cross(dir, vec3(0., 0., 1.)));
  vec3 U = cos(twist)*side + sin(twist)*cross(dir,side);
  vec3 V = cross(dir,U);
  vec3 normal = normalize(cos(a)*U*.58 + sin(a)*V*1.08);
  vec3 p = center + 1.08*cos(a)*U + .58*sin(a)*V;
  vec3 pos = orient(p);
  // Attenuate reflections where the tube curls back toward itself.
  visibility = 1.;
  for (int i = 0; i < 24; i++) {
    vec3 d = curve(TAU * float(i) / 24.) - p;
    visibility -= .36 * max(0., dot(normal, normalize(d))) / dot(d,d);
  }
  visibility = clamp(visibility, .08, 1.);
  n = orient(normal);
  tangent = orient(dir);
  depth = pos.z;
  gl_Position = vec4(pos.xy / 4.20, -pos.z / 5., 1.);
}`

const fragment = `#version 300 es
precision highp float;
in vec3 n;
in vec3 tangent;
in vec2 uv;
in float visibility;
in float depth;
out vec4 color;

float strip(vec3 reflection, vec3 axis, float offset, float width) {
  float d = (dot(reflection, normalize(axis)) - offset) / width;
  return exp(-d*d);
}
void main() {
  vec3 smoothN = normalize(n);
  vec3 T = normalize(tangent);
  float line = uv.y * 76.;
  float fade = 1. - smoothstep(.22, .62, fwidth(line));
  float phase = line * 6.2831853;
  float ridge = cos(phase) * fade;
  vec3 N = normalize(smoothN + cross(T,smoothN) * (.105 * sin(phase) * fade));
  vec3 r = reflect(vec3(0., 0., -1.), N);
  float rim = pow(1. - clamp(smoothN.z, 0., 1.), 2.6);
  float key = max(0., dot(N, normalize(vec3(-.55, .86, .32))));
  float bounce = max(0., dot(N, normalize(vec3(.75, -.7, -.38))));
  float box = strip(r,vec3(.32,1.,-.12),.58,.25);
  float hot = strip(r, vec3(1.,-.35,.23), -.68, .092);
  float top = strip(r, vec3(.28,1.,.45), .76,.036);
  float lower = strip(r, vec3(-.2,1.,.23), -.51,.13);
  float dark = smoothstep(-.22,.38,r.y+.25*r.x);
  float fresnel = .48 + .52 * pow(1.-abs(N.z), 1.6);
  float shade = visibility * (.66 + .175 * depth);
  vec3 copper = vec3(1., .215, .060);
  vec3 light = vec3(1.,.66,.42);
  vec3 c = copper * (.052 + key*.67 + bounce*.32 + dark*.14 + rim*.67);
  c += copper * fresnel * (box*1.2+hot*1.45+lower*.82);
  c += light * (.66*top + .45*pow(box, 6.) + .6*pow(hot,4.) + .32*pow(lower,4.));
  c *= .91 + .14 * ridge - .34 * pow(max(0., -ridge),3.);
  c = c * shade + vec3(.033,.014,.009) + rim*vec3(.32,.104,.02);
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711,.005837))));
  color = vec4(c + (grain-.5)*.044, 1.);
}`

export function knotRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!gl) return
  const program = gl.createProgram()
  if (!program) return
  for (const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program))
    gl.deleteProgram(program)
    return
  }
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  const angles = gl.getUniformLocation(program,'angles')
  return {
    draw(x = .08, y = .12, z = .72) {
      gl.viewport(0,0,canvas.width,canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniform3f(angles,x,y,z)
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,162,288)
    },
    destroy: () => gl.deleteProgram(program)
  }
}
