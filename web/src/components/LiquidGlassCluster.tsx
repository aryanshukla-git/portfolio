import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'

export type LiquidGlassClusterProps = {
  className?: string
  style?: CSSProperties
  shape?: 'X' | 'Torus' | 'Sphere'
  depth?: number
  size?: number
  speed?: number
  direction?: 'Clockwise' | 'Counterclockwise'
  tint?: string
  chromatic?: number
  frost?: number
  angleX?: number
  angleY?: number
  angleZ?: number
}

const BEVEL = 0.025
const CORE_REFRACT = 1.0
const IOR = 1.5
const THICKNESS = 2.0
const IDLE_FLOAT = 0.05
const TILT_RANGE = 0.45
const TILT_RATE = 5
const SPIN_YAW = 0.5
const SPIN_PITCH = 0.2
const FOV = (45 * Math.PI) / 180
const CAM_DIST = 5
const DEG = Math.PI / 180

function parseColor(
  input: string | undefined,
  fallback: [number, number, number]
): [number, number, number] {
  if (!input) return fallback
  const s = input.trim()
  if (s[0] === '#') {
    let h = s.slice(1)
    if (h.length === 3 || h.length === 4)
      h = h
        .split('')
        .map((c) => c + c)
        .join('')
    if (h.length >= 6) {
      const r = parseInt(h.slice(0, 2), 16) / 255
      const g = parseInt(h.slice(2, 4), 16) / 255
      const b = parseInt(h.slice(4, 6), 16) / 255
      if (!isNaN(r) && !isNaN(g) && !isNaN(b)) return [r, g, b]
    }
  }
  return fallback
}

function rotYX(yaw: number, pitch: number): Float32Array {
  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  const cx = Math.cos(pitch)
  const sx = Math.sin(pitch)
  const m = new Float32Array(9)
  m[0] = cy
  m[1] = 0
  m[2] = -sy
  m[3] = sy * sx
  m[4] = cx
  m[5] = cy * sx
  m[6] = sy * cx
  m[7] = -sx
  m[8] = cy * cx
  return m
}

function transpose3(m: Float32Array): Float32Array {
  const o = new Float32Array(9)
  o[0] = m[0]
  o[1] = m[3]
  o[2] = m[6]
  o[3] = m[1]
  o[4] = m[4]
  o[5] = m[7]
  o[6] = m[2]
  o[7] = m[5]
  o[8] = m[8]
  return o
}

function mul3(a: Float32Array, b: Float32Array): Float32Array {
  const o = new Float32Array(9)
  for (let c = 0; c < 3; c++)
    for (let r = 0; r < 3; r++)
      o[c * 3 + r] = a[r] * b[c * 3] + a[3 + r] * b[c * 3 + 1] + a[6 + r] * b[c * 3 + 2]
  return o
}

function rotYXZ(yaw: number, pitch: number, roll: number): Float32Array {
  const base = rotYX(yaw, pitch)
  if (roll === 0) return base
  const c = Math.cos(roll)
  const s = Math.sin(roll)
  const rz = new Float32Array([c, s, 0, -s, c, 0, 0, 0, 1])
  return mul3(base, rz)
}

function buildEnvCanvas(): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.fillStyle = '#1a1a1a'
  ctx.fillRect(0, 0, 1024, 512)

  const softbox = (x: number, y: number, w: number, h: number, intensity: number) => {
    const grd = ctx.createLinearGradient(x, y, x, y + h)
    grd.addColorStop(0, `rgba(255, 255, 255, ${intensity})`)
    grd.addColorStop(1, `rgba(50, 50, 50, ${intensity * 0.2})`)
    ctx.fillStyle = grd
    ctx.shadowColor = '#ffffff'
    ctx.shadowBlur = 80
    ctx.beginPath()
    const rr = (ctx as unknown as { roundRect?: (...args: number[]) => void }).roundRect
    if (typeof rr === 'function') rr.call(ctx, x, y, w, h, 60)
    else ctx.rect(x, y, w, h)
    ctx.fill()
  }
  softbox(50, 100, 300, 312, 1)
  softbox(674, 100, 300, 312, 1)
  softbox(350, -50, 324, 150, 0.9)
  ctx.shadowBlur = 0
  return canvas
}

const FULLSCREEN_VS = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`

const GLASS_FS = `
precision highp float;

uniform vec2 uRes;
uniform float uAspect;
uniform float uTanHalf;
uniform sampler2D uEnv;

uniform mat3 uRot;
uniform mat3 uRotT;
uniform vec3 uCenter;
uniform float uScale;
uniform float uBoundR;

uniform float uShape;
uniform float uHalfDepth;
uniform float uBevel;
uniform float uTorusTube;

uniform vec3 uTint;

const float PI = 3.14159265359;
const float CORE_REFRACT = ${CORE_REFRACT.toFixed(4)};
const float IOR = ${IOR.toFixed(4)};
const float THICKNESS = ${THICKNESS.toFixed(4)};

float sdCross(vec2 p, vec2 b) {
  p = abs(p);
  p = (p.y > p.x) ? p.yx : p.xy;
  vec2 q = p - b;
  float k = max(q.y, q.x);
  vec2 w = (k > 0.0) ? q : vec2(b.y - p.x, -k);
  return sign(k) * length(max(w, 0.0));
}

vec2 r45(vec2 p) {
  const float c = 0.7071067811865476;
  return vec2((p.x + p.y) * c, (p.y - p.x) * c);
}

float extrudeRound(float d2, float pz, float hd, float r) {
  vec2 q = vec2(d2 + r, abs(pz) - hd + r);
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

float map(vec3 p) {
  if (uShape < 0.5) {
    return extrudeRound(sdCross(r45(p.xy), vec2(1.3, 0.35)), p.z, uHalfDepth, uBevel);
  } else if (uShape < 1.5) {
    vec2 q = vec2(length(p.xy) - 0.8, p.z);
    return length(q) - uTorusTube;
  }
  return length(p) - 1.2;
}

vec3 mapNormal(vec3 p) {
  const float e = 0.0015;
  vec2 k = vec2(1.0, -1.0);
  return normalize(
    k.xyy * map(p + k.xyy * e) +
    k.yyx * map(p + k.yyx * e) +
    k.yxy * map(p + k.yxy * e) +
    k.xxx * map(p + k.xxx * e)
  );
}

void main() {
  vec2 screenUv = gl_FragCoord.xy / uRes;
  vec2 ndc = screenUv * 2.0 - 1.0;

  vec3 D = normalize(vec3(ndc.x * uTanHalf * uAspect, ndc.y * uTanHalf, -1.0));
  vec3 rd = normalize(uRotT * D);
  vec3 ro = (uRotT * -uCenter) / uScale;

  float bb = dot(ro, rd);
  float cc = dot(ro, ro) - uBoundR * uBoundR;
  float hh = bb * bb - cc;
  if (hh < 0.0) discard;
  hh = sqrt(hh);
  float t = max(-bb - hh, 0.0);
  float tMax = -bb + hh;

  bool hit = false;
  for (int i = 0; i < 72; i++) {
    if (t > tMax) break;
    float d = map(ro + rd * t);
    if (d < 0.001) { hit = true; break; }
    t += d * 0.9;
  }
  if (!hit) discard;

  vec3 pObj = ro + rd * t;
  vec3 nObj = mapNormal(pObj);

  vec3 vP = uCenter + uScale * (uRot * pObj);
  vec3 normal = normalize(uRot * nObj);
  vec3 viewDir = normalize(-vP);

  float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 4.0);
  vec3 reflectDir = reflect(-viewDir, normal);
  vec2 equirectUv = vec2(
    atan(reflectDir.z, reflectDir.x) / (2.0 * PI) + 0.5,
    asin(clamp(reflectDir.y, -1.0, 1.0)) / PI + 0.5
  );
  vec3 reflection = texture2D(uEnv, equirectUv).rgb * 2.4;

  vec3 clearGlassTint = mix(uTint, reflection, 0.5);
  vec3 finalColor = mix(clearGlassTint, reflection, fresnel * 0.8);
  float outAlpha = max(0.24, fresnel * 0.85);

  gl_FragColor = vec4(finalColor, outAlpha);
}`

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s)
    return null
  }
  return s
}

function link(gl: WebGLRenderingContext, vs: string, fs: string) {
  const v = compile(gl, gl.VERTEX_SHADER, vs)
  const f = compile(gl, gl.FRAGMENT_SHADER, fs)
  if (!v || !f) return null
  const p = gl.createProgram()!
  gl.attachShader(p, v)
  gl.attachShader(p, f)
  gl.linkProgram(p)
  gl.deleteShader(v)
  gl.deleteShader(f)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null
  return p
}

export default function LiquidGlassCluster({
  className,
  style,
  shape = 'Torus',
  depth = 53,
  size = 82,
  speed = 87,
  direction = 'Clockwise',
  tint = '#a7f3d0',
  angleX = 100,
  angleY = 0,
  angleZ = 0,
}: LiquidGlassClusterProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const live = useRef({ shape, depth, size, speed, direction, tint, angleX, angleY, angleZ })

  useEffect(() => {
    live.current = { shape, depth, size, speed, direction, tint, angleX, angleY, angleZ }
  }, [shape, depth, size, speed, direction, tint, angleX, angleY, angleZ])

  useEffect(() => {
    const canvas = canvasRef.current
    const host = hostRef.current
    if (!canvas || !host) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const opts = { antialias: false, alpha: true, premultipliedAlpha: true }
    const gl = (canvas.getContext('webgl2', opts) ||
      canvas.getContext('webgl', opts)) as WebGLRenderingContext | null
    if (!gl) return

    const prog = link(gl, FULLSCREEN_VS, GLASS_FS)
    if (!prog) return

    const u = {
      res: gl.getUniformLocation(prog, 'uRes'),
      aspect: gl.getUniformLocation(prog, 'uAspect'),
      tanHalf: gl.getUniformLocation(prog, 'uTanHalf'),
      env: gl.getUniformLocation(prog, 'uEnv'),
      rot: gl.getUniformLocation(prog, 'uRot'),
      rotT: gl.getUniformLocation(prog, 'uRotT'),
      center: gl.getUniformLocation(prog, 'uCenter'),
      scale: gl.getUniformLocation(prog, 'uScale'),
      boundR: gl.getUniformLocation(prog, 'uBoundR'),
      shape: gl.getUniformLocation(prog, 'uShape'),
      halfDepth: gl.getUniformLocation(prog, 'uHalfDepth'),
      bevel: gl.getUniformLocation(prog, 'uBevel'),
      torusTube: gl.getUniformLocation(prog, 'uTorusTube'),
      tint: gl.getUniformLocation(prog, 'uTint'),
    }
    const aPos = gl.getAttribLocation(prog, 'aPos')

    const quadBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)

    const envTex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, envTex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

    const envCanvas = buildEnvCanvas()
    if (envCanvas) {
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, envCanvas)
    }

    let vw = 1
    let vh = 1
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const cw = canvas.clientWidth || host.clientWidth || 1
      const ch = canvas.clientHeight || host.clientHeight || 1
      const w = Math.max(1, Math.round(cw * dpr))
      const h = Math.max(1, Math.round(ch * dpr))
      if (w === vw && h === vh) return
      vw = w
      vh = h
      canvas.width = w
      canvas.height = h
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    let baseYaw = 0
    let basePitch = 0
    let tiltX = 0
    let tiltY = 0
    let tiltTargetX = 0
    let tiltTargetY = 0

    const onPointerMove = (e: PointerEvent) => {
      tiltTargetX = ((e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1) * TILT_RANGE
      tiltTargetY = (-(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1) * TILT_RANGE
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    gl.disable(gl.DEPTH_TEST)
    gl.enable(gl.BLEND)
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.clearColor(0, 0, 0, 0)

    let raf = 0
    let prev = performance.now()
    let elapsed = 0

    const frame = (now: number) => {
      if (!reducedMotion) raf = requestAnimationFrame(frame)
      const dt = Math.min((now - prev) / 1000, 0.05)
      prev = now
      elapsed += dt
      const p = live.current

      const k = 1 - Math.exp(-TILT_RATE * dt)
      tiltX += (tiltTargetX - tiltX) * k
      tiltY += (tiltTargetY - tiltY) * k

      const spin = reducedMotion
        ? 0
        : (p.speed / 50) * (p.direction === 'Counterclockwise' ? -1 : 1)
      baseYaw += spin * SPIN_YAW * dt
      basePitch += spin * SPIN_PITCH * dt

      const yaw = baseYaw + tiltX + p.angleY * DEG
      const pitch = Math.max(-1.45, Math.min(1.45, basePitch - tiltY)) + p.angleX * DEG
      const rot = rotYXZ(yaw, pitch, p.angleZ * DEG)
      const rotT = transpose3(rot)

      const halfFrame = CAM_DIST * Math.tan(FOV / 2)
      const targetHalf = Math.max(0.02, p.size / 100) * halfFrame

      const nativeDepth = Math.max(0, p.depth / 100)
      const torusTube = Math.max(0.02, nativeDepth * 0.5)
      const shapeId = p.shape === 'X' ? 0 : p.shape === 'Torus' ? 1 : 2
      const refHalf = p.shape === 'X' ? 1.3 : p.shape === 'Torus' ? 0.8 + torusTube : 1.2
      const boundR =
        p.shape === 'X'
          ? Math.hypot(1.3, 0.35) + nativeDepth * 0.5 + BEVEL
          : p.shape === 'Torus'
            ? 0.8 + torusTube
            : 1.2

      const scale = targetHalf / refHalf
      const floatY = reducedMotion ? 0 : Math.sin(elapsed * 2) * IDLE_FLOAT

      gl.viewport(0, 0, vw, vh)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf)
      gl.useProgram(prog)
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, envTex)
      gl.uniform1i(u.env, 0)
      gl.uniform2f(u.res, vw, vh)
      gl.uniform1f(u.aspect, vw / vh)
      gl.uniform1f(u.tanHalf, Math.tan(FOV / 2))
      gl.uniformMatrix3fv(u.rot, false, rot)
      gl.uniformMatrix3fv(u.rotT, false, rotT)
      gl.uniform3f(u.center, 0, floatY, -CAM_DIST)
      gl.uniform1f(u.scale, scale)
      gl.uniform1f(u.boundR, boundR)
      gl.uniform1f(u.shape, shapeId)
      gl.uniform1f(u.halfDepth, nativeDepth * 0.5)
      gl.uniform1f(u.bevel, BEVEL)
      gl.uniform1f(u.torusTube, torusTube)
      const tintRgb = parseColor(p.tint, [1, 1, 1])
      gl.uniform3f(u.tint, tintRgb[0], tintRgb[1], tintRgb[2])

      gl.enableVertexAttribArray(aPos)
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
      />
    </div>
  )
}
