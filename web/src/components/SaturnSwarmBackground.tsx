import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GPUComputationRenderer } from 'three/examples/jsm/misc/GPUComputationRenderer.js'
import { AfterimagePass } from 'three/examples/jsm/postprocessing/AfterimagePass.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { FilmPass } from 'three/examples/jsm/postprocessing/FilmPass.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'

const COUNT = 20000
const PARAMS = {
  loop: 14.88,
  spin: 0.884,
  size: 39.85,
  ring: 2.387,
  tilt: 0.46,
  blast: 148,
  chaos: 1.68,
  brightness: 0.95,
}

const ColorGradeCompositeShader = {
  uniforms: {
    tDiffuse: { value: null },
    bgColor: { value: new THREE.Color('#000000') },
    uBrightness: { value: 0.0 },
    uContrast: { value: 1.2 },
    uSaturation: { value: 1.12 },
    uHueShift: { value: 0.0 },
    uExposure: { value: 1.0 },
    uToneMap: { value: 1 },
    uTintColor: { value: new THREE.Color(0xffffff) },
    uTintShadow: { value: new THREE.Color(0x000000) },
    uTintAmt: { value: 0.0 },
    uInvert: { value: 0.0 },
    uSolarize: { value: 0.0 },
    uPosterize: { value: 0.0 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec3  bgColor;
    uniform float uBrightness;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uHueShift;
    uniform float uExposure;
    uniform int   uToneMap;
    uniform vec3  uTintColor;
    uniform vec3  uTintShadow;
    uniform float uTintAmt;
    uniform float uInvert;
    uniform float uSolarize;
    uniform float uPosterize;
    varying vec2  vUv;

    vec3 rotateHue(vec3 col, float h) {
      float ang = h * 6.28318530718;
      float c = cos(ang), s = sin(ang);
      float sq = 0.57735026919;
      return col * c + cross(vec3(sq,sq,sq), col) * s + vec3(sq,sq,sq) * dot(vec3(sq,sq,sq), col) * (1.0 - c);
    }
    vec3 acesToneMap(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.,1.); }
    vec3 reinhardToneMap(vec3 x){ return x/(x+1.); }
    vec3 filmicToneMap(vec3 x){
      vec3 X=max(vec3(0.),x-0.004);
      return (X*(6.2*X+0.5))/(X*(6.2*X+1.7)+0.06);
    }

    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      float bgAlpha = clamp(max(texel.r, max(texel.g, texel.b)), 0.0, 1.0);
      vec3 col = texel.rgb + bgColor * (1.0 - bgAlpha);
      col *= uExposure;
      if (uToneMap == 1) col = acesToneMap(col);
      else if (uToneMap == 2) col = reinhardToneMap(col);
      else if (uToneMap == 3) col = filmicToneMap(col);
      col = col + uBrightness;
      col = (col - 0.5) * uContrast + 0.5;
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(lum), col, uSaturation);
      if (uHueShift != 0.0) col = rotateHue(col, uHueShift);
      if (uTintAmt > 0.0) {
        float lumDt = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(col, mix(uTintShadow, uTintColor, lumDt), uTintAmt);
      }
      if (uSolarize > 0.0) {
        float lumS = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(col, 1.0 - col, step(uSolarize, lumS));
      }
      if (uInvert > 0.5) col = 1.0 - col;
      if (uPosterize >= 2.0) col = floor(col * uPosterize + 0.5) / uPosterize;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
}

const BgCompositeShader = {
  uniforms: {
    tDiffuse: { value: null },
    bgColor: { value: new THREE.Color('#000000') },
  },
  vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec3 bgColor;
    varying vec2 vUv;
    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      float alpha = clamp(max(texel.r, max(texel.g, texel.b)), 0.0, 1.0);
      gl_FragColor = vec4(texel.rgb + bgColor * (1.0 - alpha), 1.0);
    }
  `,
}

const CustomVignetteShader = {
  uniforms: {
    tDiffuse: { value: null },
    offset: { value: 1.0 },
    darkness: { value: 0.75 },
    color: { value: new THREE.Color('#000000') },
  },
  vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform float offset;
    uniform float darkness;
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      vec2 uv = (vUv - vec2(0.5)) * vec2(offset);
      float mixFactor = clamp(dot(uv, uv) * darkness, 0.0, 1.0);
      gl_FragColor = vec4(mix(texel.rgb, color, mixFactor), texel.a);
    }
  `,
}

const POS_SHADER = `
  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec3 pos = texture2D(texturePosition, uv).xyz;
    vec3 vel = texture2D(textureVelocity, uv).xyz;
    pos += vel * 0.016;
    gl_FragColor = vec4(pos, 1.0);
  }
`

const VEL_SHADER = `
  uniform float uDeltaTime;
  uniform float uDamping;
  uniform sampler2D textureTarget;

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec3 pos = texture2D(texturePosition, uv).xyz;
    vec3 vel = texture2D(textureVelocity, uv).xyz;
    vec3 target = texture2D(textureTarget, uv).xyz;

    vec3 desiredVel = (target - pos) * 25.0;
    vec3 force = (desiredVel - vel) * 40.0;

    vel += force * uDeltaTime;
    vel *= (1.0 - uDamping);

    float maxVel = 800.0;
    if (length(vel) > maxVel) {
      vel = normalize(vel) * maxVel;
    }
    gl_FragColor = vec4(vel, 1.0);
  }
`

export function SaturnSwarmBackground({ theme }: { theme: 'dark' | 'light' }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    )
    camera.position.set(0, 0, 100)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    container.appendChild(renderer.domElement)

    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.62,
      0.3,
      0.32
    )
    composer.addPass(bloomPass)

    const afterimagePass = new AfterimagePass(0.12)
    composer.addPass(afterimagePass)

    const filmPass = new FilmPass(0.025, false)
    composer.addPass(filmPass)

    const bgCompositePass = new ShaderPass(BgCompositeShader)
    composer.addPass(bgCompositePass)

    const vignettePass = new ShaderPass(CustomVignetteShader)
    composer.addPass(vignettePass)

    const cgPass = new ShaderPass(ColorGradeCompositeShader)
    composer.addPass(cgPass)
    composer.passes[composer.passes.length - 1].renderToScreen = true

    const geometry = new THREE.TetrahedronGeometry(0.25).clone()
    const W = Math.ceil(Math.sqrt(COUNT))
    const H = W
    const references = new Float32Array(COUNT * 2)
    for (let i = 0; i < COUNT; i++) {
      references[i * 2] = ((i % W) + 0.5) / W
      references[i * 2 + 1] = (Math.floor(i / W) + 0.5) / H
    }
    geometry.setAttribute('reference', new THREE.InstancedBufferAttribute(references, 2))

    const scales = new Float32Array(COUNT).fill(1.0)
    const opacities = new Float32Array(COUNT).fill(1.0)
    geometry.setAttribute('instanceScale', new THREE.InstancedBufferAttribute(scales, 1))
    geometry.setAttribute('instanceOpacity', new THREE.InstancedBufferAttribute(opacities, 1))

    const material = new THREE.MeshBasicMaterial({ color: 0xffffff })
    material.onBeforeCompile = (shader) => {
      shader.uniforms.texturePosition = { value: null }
      shader.uniforms.gpgpuEnabled = { value: 1.0 }
      material.userData.shader = shader

      shader.vertexShader =
        `
        attribute vec2 reference;
        attribute float instanceScale;
        attribute float instanceOpacity;
        varying float vInstanceOpacity;
        uniform sampler2D texturePosition;
        uniform float gpgpuEnabled;
      ` + shader.vertexShader

      shader.vertexShader = shader.vertexShader.replace(
        '#include <project_vertex>',
        `
        vec4 mvPosition = vec4( transformed, 1.0 );
        #ifdef USE_BATCHING
          mvPosition = batchingMatrix * mvPosition;
        #endif
        #ifdef USE_INSTANCING
          mvPosition.xyz *= instanceScale;
          vInstanceOpacity = instanceOpacity;
          mat4 m = instanceMatrix;
          if (gpgpuEnabled > 0.5) {
            m[3] = vec4(0.0, 0.0, 0.0, 1.0);
          }
          mvPosition = m * mvPosition;
          if (gpgpuEnabled > 0.5) {
            mvPosition.xyz += texture2D(texturePosition, reference).xyz;
          } else {
            mvPosition.xyz += vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
          }
        #endif
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
      `
      )

      shader.fragmentShader =
        `
        varying float vInstanceOpacity;
      ` + shader.fragmentShader

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
        #include <color_fragment>
        diffuseColor.a *= vInstanceOpacity;
      `
      )
    }

    const instancedMesh = new THREE.InstancedMesh(geometry, material, COUNT)
    instancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    scene.add(instancedMesh)

    const dummy = new THREE.Object3D()
    const color = new THREE.Color()
    const target = new THREE.Vector3()
    const targets: THREE.Vector3[] = []

    for (let i = 0; i < COUNT; i++) {
      const p = new THREE.Vector3(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100
      )
      targets.push(p)
      instancedMesh.setColorAt(i, color.setHex(0x00ff88))
    }

    const targetTex = new THREE.DataTexture(
      new Float32Array(W * H * 4),
      W,
      H,
      THREE.RGBAFormat,
      THREE.FloatType
    )

    const gpuCompute = new GPUComputationRenderer(W, H, renderer)
    const dtPosition = gpuCompute.createTexture()
    const dtVelocity = gpuCompute.createTexture()

    const posArray = dtPosition.image.data as Float32Array
    const velArray = dtVelocity.image.data as Float32Array
    for (let i = 0; i < W * H; i++) {
      const idx = i * 4
      posArray[idx] = (Math.random() - 0.5) * 100
      posArray[idx + 1] = (Math.random() - 0.5) * 100
      posArray[idx + 2] = (Math.random() - 0.5) * 100
      posArray[idx + 3] = 1.0
      velArray[idx] = 0
      velArray[idx + 1] = 0
      velArray[idx + 2] = 0
      velArray[idx + 3] = 0
    }

    const positionVariable = gpuCompute.addVariable('texturePosition', POS_SHADER, dtPosition)
    const velocityVariable = gpuCompute.addVariable('textureVelocity', VEL_SHADER, dtVelocity)
    gpuCompute.setVariableDependencies(positionVariable, [positionVariable, velocityVariable])
    gpuCompute.setVariableDependencies(velocityVariable, [positionVariable, velocityVariable])

    const velocityUniforms = velocityVariable.material.uniforms
    velocityUniforms.uDeltaTime = { value: 0.016 }
    velocityUniforms.uDamping = { value: 0.08 }
    velocityUniforms.textureTarget = { value: targetTex }

    const gpuError = gpuCompute.init()
    if (gpuError !== null) {
      return
    }

    const pointer = { x: 0, y: 0 }
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      composer.setSize(window.innerWidth, window.innerHeight)
      bloomPass.resolution.set(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    const PI = Math.PI
    const TAU = PI * 2
    const smooth = (v: number) => {
      const x = Math.max(0, Math.min(1, v))
      return x * x * (3 - 2 * x)
    }

    const START_TIME = PARAMS.loop * 0.45
    const clock = new THREE.Clock()
    let rafId = 0
    let smoothedScrollTime = START_TIME

    const updateSwarm = (time: number, delta: number, scrollRatio: number) => {
      const {
        loop: loopDuration,
        spin: spinSpeed,
        size: planetSize,
        ring: ringWidth,
        tilt: ringTilt,
        blast: blastRadius,
        chaos: turbulence,
        brightness,
      } = PARAMS

      const phase = (((time / Math.max(0.01, loopDuration)) % 1) + 1) % 1
      const burst = smooth((phase - 0.25) / 0.23)
      const collapse = smooth((phase - 0.64) / 0.24)
      const explosion = reducedMotion ? 0 : burst * (1 - collapse)

      const revolutions = Math.max(1, Math.round(spinSpeed * 3))
      const spin = phase * TAU * revolutions
      const cs = Math.cos(spin)
      const sn = Math.sin(spin)
      const ct = Math.cos(ringTilt)
      const st = Math.sin(ringTilt)

      const innerRadius = planetSize * 1.18
      const outerRadius = planetSize * ringWidth

      for (let i = 0; i < COUNT; i++) {
        const h1 = (i * 0.61803398875) % 1
        const h2 = (i * 0.75487766625) % 1
        const h3 = (i * 0.569840291) % 1
        const h4 = (i * 0.438579021) % 1
        const h5 = (i * 0.328173921) % 1
        const h6 = (i * 0.219471983) % 1

        const fraction = i / COUNT
        const isPlanet = fraction < 0.6
        const isRing = fraction >= 0.6 && fraction < 0.94
        const isDust = fraction >= 0.94

        const sphereU = h1 * 2 - 1
        const sphereAngle = h2 * TAU
        const sphereR = Math.sqrt(Math.max(0, 1 - sphereU * sphereU))
        const sx = sphereR * Math.cos(sphereAngle)
        const sy = sphereU
        const sz = sphereR * Math.sin(sphereAngle)

        const terrain =
          Math.sin(sphereAngle * 11 + sphereU * 8) * 0.015 +
          Math.cos(sphereAngle * 23 - sphereU * 16) * 0.008
        const surfaceRadius = planetSize * (1 + terrain)

        const planetX = (sx * cs - sz * sn) * surfaceRadius
        const planetY = sy * surfaceRadius
        const planetZ = (sx * sn + sz * cs) * surfaceRadius

        const ringRadius = Math.sqrt(
          innerRadius * innerRadius + h1 * (outerRadius * outerRadius - innerRadius * innerRadius)
        )
        const ringAngle = h2 * TAU + spin
        const rx = Math.cos(ringAngle) * ringRadius
        const ry = Math.sin(ringAngle) * ringRadius
        const rz = (h3 - 0.5) * 0.65

        const ringX = rx
        const ringY = ry * ct - rz * st
        const ringZ = ry * st + rz * ct

        const ringBands = Math.sin(ringRadius * 2.8) * Math.cos(ringRadius * 9.5)
        const ringGap = Math.sin(ringRadius * 0.47)
        const ringDensity = 0.65 + ringBands * 0.2 + ringGap * 0.15

        const haloRadius = planetSize * (1.35 + h1 * (ringWidth - 0.6))
        const haloAngle = h2 * TAU + spin
        const haloX = Math.cos(haloAngle) * haloRadius
        const haloY = Math.sin(haloAngle) * haloRadius * ct
        const haloZ = Math.sin(haloAngle) * haloRadius * st + (h3 - 0.5) * 12

        const coreX = isPlanet ? planetX : isRing ? ringX : haloX
        const coreY = isPlanet ? planetY : isRing ? ringY : haloY
        const coreZ = isPlanet ? planetZ : isRing ? ringZ : haloZ

        const directionZ = h3 * 2 - 1
        const directionAngle = h4 * TAU
        const directionR = Math.sqrt(Math.max(0, 1 - directionZ * directionZ))
        const dx = Math.cos(directionAngle) * directionR
        const dy = Math.sin(directionAngle) * directionR
        const dz = directionZ

        const distance = blastRadius * (0.3 + Math.pow(h5, 0.7) * 1.4)
        const swirl = explosion * (3.5 + h6 * 6)
        const cw = Math.cos(swirl)
        const sw = Math.sin(swirl)
        const spiralX = dx * cw - dy * sw
        const spiralY = dx * sw + dy * cw

        const noiseX = Math.sin(h1 * 79 + phase * TAU) * Math.cos(h3 * 43 - phase * TAU)
        const noiseY = Math.sin(h2 * 67 - phase * TAU) * Math.cos(h4 * 89 + phase * TAU)
        const noiseZ = Math.sin(h5 * 97 + phase * TAU) * Math.cos(h6 * 53 - phase * TAU)

        let px = coreX + spiralX * distance * explosion + noiseX * turbulence * explosion * 8
        let py = coreY + spiralY * distance * explosion + noiseY * turbulence * explosion * 8
        let pz = coreZ + dz * distance * explosion * 0.85 + noiseZ * turbulence * explosion * 8

        const spiralArm = Math.sin(h2 * 18 + phase * TAU * 2) * explosion * 5
        px += spiralX * spiralArm
        py += spiralY * spiralArm

        const breathing = Math.sin(phase * TAU + h2 * 15) * 0.12 * (1 - explosion)
        px += sx * breathing
        py += sy * breathing
        pz += sz * breathing

        target.set(px, py, pz)
        targets[i].copy(target)

        const planetaryBands = Math.sin(sphereU * 19 + sphereAngle * 2) * Math.cos(sphereU * 7)
        const planetaryClouds = Math.sin(sphereU * 39 + sphereAngle * 11)
        const planetHue = 0.61 + planetaryBands * 0.045 + planetaryClouds * 0.018
        const planetSat = 0.48 + h4 * 0.28
        const rim = Math.pow(1 - Math.abs(sz), 5)
        const planetLight = 0.24 + planetaryBands * 0.11 + h5 * 0.11 + rim * 0.16

        const ringHue = 0.59 + ringBands * 0.025
        const ringSat = 0.1 + h3 * 0.18
        const ringLight = 0.39 + ringBands * 0.15 + h4 * 0.2

        const haloHue = 0.61
        const haloSat = 0.22
        const haloLight = 0.45 + h5 * 0.35

        let hue = isPlanet ? planetHue : isRing ? ringHue : haloHue
        let saturation = isPlanet ? planetSat : isRing ? ringSat : haloSat
        let lightness = isPlanet ? planetLight : isRing ? ringLight : haloLight

        const plasmaHue = 0.58 + h3 * 0.22
        const plasmaSat = 0.25 + h4 * 0.65
        const plasmaLight = 0.55 + h5 * 0.4

        hue = hue * (1 - explosion) + plasmaHue * explosion
        saturation = saturation * (1 - explosion) + plasmaSat * explosion
        lightness = lightness * (1 - explosion) + plasmaLight * explosion

        const sparkle = Math.pow(Math.max(0, Math.sin(phase * TAU * 6 + h4 * 100)), 12)
        lightness += sparkle * explosion * 0.12 * brightness

        color.setHSL(
          Math.max(0, Math.min(1, hue)),
          Math.max(0, Math.min(1, saturation)),
          Math.max(0.02, Math.min(0.98, lightness))
        )

        const baseSize = isPlanet ? 0.72 : isRing ? 0.46 : 0.25
        const cosmicDustSize = 0.16 + h5 * 0.42 + sparkle * 0.45
        scales[i] = baseSize * (1 - explosion) + cosmicDustSize * explosion

        const dustOpacity = 0.52 + h2 * 0.45
        let opacity = 0.98 * (1 - explosion) + dustOpacity * explosion
        if (isRing) opacity *= Math.max(0.28, ringDensity)
        if (isDust) opacity *= 0.58
        opacities[i] = Math.max(0, Math.min(1, opacity))

        dummy.position.set(0, 0, 0)
        dummy.rotation.set(0, 0, 0)
        dummy.updateMatrix()
        instancedMesh.setMatrixAt(i, dummy.matrix)
        instancedMesh.setColorAt(i, color)
      }

      if (instancedMesh.instanceColor) instancedMesh.instanceColor.needsUpdate = true
      instancedMesh.instanceMatrix.needsUpdate = true
      geometry.attributes.instanceScale.needsUpdate = true
      geometry.attributes.instanceOpacity.needsUpdate = true

      const data = targetTex.image.data as Float32Array
      for (let i = 0; i < W * H; i++) {
        const idx = i * 4
        if (i < COUNT) {
          const p = targets[i]
          data[idx] = p.x
          data[idx + 1] = p.y
          data[idx + 2] = p.z
        } else {
          data[idx] = 999999.0
          data[idx + 1] = 999999.0
          data[idx + 2] = 999999.0
        }
        data[idx + 3] = 1.0
      }
      targetTex.needsUpdate = true

      velocityUniforms.uDeltaTime.value = Math.min(delta, 0.05)
      gpuCompute.compute()

      const posTexture = gpuCompute.getCurrentRenderTarget(positionVariable).texture
      if (material.userData.shader) {
        material.userData.shader.uniforms.texturePosition.value = posTexture
        material.userData.shader.uniforms.gpgpuEnabled.value = 1.0
      }

      // Smooth orbit + scroll-linked camera drift across the portfolio
      const orbitAngle = reducedMotion ? 0.35 : time * 0.14 + pointer.x * 0.25
      const radius = 100 - scrollRatio * 12
      camera.position.x = Math.sin(orbitAngle) * radius
      camera.position.z = Math.cos(orbitAngle) * radius
      camera.position.y = (scrollRatio - 0.3) * 28 + pointer.y * 8
      camera.lookAt(0, 0, 0)

      composer.render(delta)
    }

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const delta = Math.min(clock.getDelta(), 0.05)
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const scrollRatio = Math.max(0, Math.min(1, window.scrollY / maxScroll))
      const targetScrollTime = START_TIME + scrollRatio * PARAMS.loop
      const k = 1 - Math.exp(-6 * delta)
      smoothedScrollTime += (targetScrollTime - smoothedScrollTime) * k
      updateSwarm(smoothedScrollTime, delta, scrollRatio)
    }

    if (reducedMotion) {
      updateSwarm(START_TIME, 0.016, 0)
    } else {
      animate()
    }

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      geometry.dispose()
      material.dispose()
      targetTex.dispose()
      gpuCompute.dispose()
      composer.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      style={{
        opacity: theme === 'dark' ? 0.32 : 0.1,
        mixBlendMode: theme === 'dark' ? 'screen' : 'multiply',
      }}
    />
  )
}
