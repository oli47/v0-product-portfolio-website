export const CELL = 5

const VARS = ['--hero-1', '--hero-2', '--hero-3', '--hero-4', '--hero-5']

const VERT = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`

const FRAG = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 uRes;
uniform float uTime;
uniform float uProgress;
uniform float uMode;
uniform vec3 uMouse;
uniform vec3 uPal[5];
out vec4 outColor;

const float BAYER[16] = float[16](0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.);

float bayer(ivec2 c) { return (BAYER[(c.y & 3) * 4 + (c.x & 3)] + 0.5) / 16.0; }

float hash(vec2 p) {
  uvec2 q = uvec2(ivec2(p));
  uint h = q.x * 374761393u + q.y * 668265263u;
  h = (h ^ (h >> 13u)) * 1274126177u;
  h ^= h >> 16u;
  return float(h) / 4294967295.0;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y;
}

float fbm(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.1 + vec2(17.0, 9.0)) * 0.3 + noise(p * 4.3 + vec2(41.0, 23.0)) * 0.15;
}

void main() {
  ivec2 cell = ivec2(int(gl_FragCoord.x), int(uRes.y) - 1 - int(gl_FragCoord.y));
  vec2 c = vec2(cell);
  vec2 px = c * ${CELL}.0;
  float t = uTime * 0.00005;
  float drift = uProgress * 0.9;
  vec2 uv = c / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 q = (uv - vec2(0.5, 0.47)) * vec2(aspect, 1.0);
  float hole = length(q / vec2(0.4 + uProgress * 0.2, 0.2 + uProgress * 0.1));
  float clearing = 1.0 - smoothstep(0.3, 1.2, hole);
  float wx = px.x * 0.0015 + t * 1.3;
  float wy = px.y * 0.0022 - t * 0.7 + drift;
  float warp = noise(vec2(wx * 0.55 + 5.0, wy * 0.55 - t)) * 1.8;
  float v = fbm(vec2(wx + warp, wy + warp * 0.6));
  v = (v - 0.33) * 2.6;
  float edge = (noise(vec2(px.x * 0.004 + t * 3.0, 7.0)) - 0.5) * 0.18;
  float bottom = smoothstep(0.66, 0.98, uv.y + edge);
  float top = 1.0 - smoothstep(0.0, 0.16, uv.y - edge * 0.5);
  if (uMouse.z > 0.01) {
    float mx = c.x - uMouse.x;
    float my = (c.y - uMouse.y) * 1.2;
    float mr = uRes.x * 0.09;
    v += exp(-(mx * mx + my * my) / (mr * mr)) * 0.7 * uMouse.z;
  }
  float calm = max(bottom, top);
  if (uMode > 0.5) { clearing = 0.0; calm = 1.0 - smoothstep(-0.05, 0.75, uv.y + edge * 2.0); v += 0.15; }
  v = v * (1.0 - clearing * 0.6) - clearing * 0.04;
  v = v * (1.0 - calm) - calm * 0.3;
  v = clamp(v, 0.0, 1.0);
  float scaled = v * 3.0;
  int level = int(floor(scaled));
  if (scaled - float(level) > bayer(cell)) level += 1;
  level = min(level, 3);
  vec3 col = uPal[level];
  if ((cell.x & 1) == 0 && (cell.y & 1) == 0 && level >= 2) {
    float h = noise(vec2(px.x * 0.006 - t * 2.2 + 31.0, px.y * 0.008 + t * 1.1 - drift * 2.0));
    if (h > 0.62 + bayer(cell >> 1) * 0.3) col = uPal[0];
  }
  outColor = vec4(col, 1.0);
}`

function hexToRgb(value: string): [number, number, number] {
  const h = value.trim().replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, src)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader))
    return null
  }
  return shader
}

export type Dither = {
  resize: (width: number, height: number) => { cols: number; rows: number }
  readPalette: () => void
  draw: (time: number, progress?: number, mouse?: [number, number, number]) => void
}

export function createDither(canvas: HTMLCanvasElement, mode: 'hero' | 'band'): Dither | null {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: false })
  if (!gl) return null
  const vs = compile(gl, gl.VERTEX_SHADER, VERT)
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
  if (!vs || !fs) return null
  const program = gl.createProgram()
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  const u = (name: string) => gl.getUniformLocation(program, name)
  const uRes = u('uRes')
  const uTime = u('uTime')
  const uProgress = u('uProgress')
  const uMouse = u('uMouse')
  const uPal = u('uPal')
  gl.uniform1f(u('uMode'), mode === 'band' ? 1 : 0)

  const readPalette = () => {
    const css = getComputedStyle(document.documentElement)
    gl.uniform3fv(uPal, VARS.flatMap((v) => hexToRgb(css.getPropertyValue(v) || '#ffffff')))
  }
  readPalette()

  return {
    readPalette,
    resize: (width, height) => {
      const cols = Math.ceil(width / CELL) + 1
      const rows = Math.ceil(height / CELL) + 1
      canvas.width = cols
      canvas.height = rows
      canvas.style.width = `${cols * CELL}px`
      canvas.style.height = `${rows * CELL}px`
      gl.viewport(0, 0, cols, rows)
      gl.uniform2f(uRes, cols, rows)
      return { cols, rows }
    },
    draw: (time, progress = 0, mouse = [-1, -1, 0]) => {
      gl.uniform1f(uTime, time)
      gl.uniform1f(uProgress, progress)
      gl.uniform3f(uMouse, mouse[0], mouse[1], mouse[2])
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
  }
}
