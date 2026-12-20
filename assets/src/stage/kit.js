// Reusable pieces of the Hybra OS stage: a studio cube map for glass and metal to reflect, and GPU dust.
import { AdditiveBlending, BackSide, BoxGeometry, BufferAttribute, BufferGeometry, Color, CubeCamera, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, Points, Scene, ShaderMaterial, SphereGeometry, WebGLCubeRenderTarget } from 'three'

/** A small dark photo studio: soft boxes that the glass and metal reflect */
export async function studio(renderer) {
  const s = new Scene()
  s.add(new Mesh(new SphereGeometry(20, 16, 12), new MeshBasicMaterial({ color: '#05060c', side: BackSide })))
  const box = (color, power, x, y, z, w, h) => {
    const m = new Mesh(new BoxGeometry(w, h, 0.1), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power) }))
    m.position.set(x, y, z)
    m.lookAt(0, 0, 0)
    s.add(m)
  }
  box('#ffffff', 3.2, -7, 7, 6, 6, 1.6)
  box('#ffffff', 2.4, 8, 5, 3, 1.1, 8)
  box('#dff8ff', 2, 0, 10, -2, 9, 2.5)
  box('#3dd6f5', 1.8, 9, -2, -6, 5, 7)
  box('#5c6cf0', 2.2, -9, -1, -5, 5, 8)
  box('#8fa0ff', 1.6, -4, -8, 5, 8, 2)
  box('#ffffff', 2.6, -2, 1, -10, 1, 9)
  box('#3dd6f5', 1.4, 4, 3, -9, 2, 6)
  box('#ffffff', 1.2, 3, -2, 11, 3, 1)
  const rt = new WebGLCubeRenderTarget(512, { type: HalfFloatType, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter })
  const cam = new CubeCamera(0.1, 50, rt)
  renderer.setRenderTarget(rt)
  await renderer.compileAsync(s, cam.children[0])
  renderer.setRenderTarget(null)
  cam.update(renderer, s)
  s.traverse((o) => {
    o.geometry?.dispose()
    o.material?.dispose()
  })
  return rt.texture
}

/** Slow dust, moved on the graphics card */
export function particles(n) {
  const pos = new Float32Array(n * 3), seed = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    pos.set([(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 11, -2 - Math.random() * 8], i * 3)
    seed[i] = Math.random()
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(pos, 3))
  g.setAttribute('seed', new BufferAttribute(seed, 1))
  const m = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { t: { value: 0 }, px: { value: 1 } },
    vertexShader: `attribute float seed; uniform float t, px; varying float a; varying float s;
      void main() { vec3 p = position; s = seed;
        p.x += sin(t * .12 + seed * 40.) * .8; p.y += mod(t * (.04 + seed * .1) + seed * 11. + 5.5, 11.) - 5.5 - position.y * .6;
        a = (.25 + .75 * pow(.5 + .5 * sin(t * (.4 + seed) + seed * 60.), 2.)) * smoothstep(5.5, 3.5, abs(p.y));
        vec4 v = modelViewMatrix * vec4(p, 1.); gl_PointSize = (1.6 + seed * 3.4) * px * 14. / -v.z; gl_Position = projectionMatrix * v; }`,
    fragmentShader: `varying float a; varying float s; void main() { float d = length(gl_PointCoord - .5); 
        gl_FragColor = vec4(mix(vec3(.36,.42,.94), vec3(.24,.84,.96), step(.5, s)), a * smoothstep(.5, .05, d) * .8); }`,
  })
  const points = new Points(g, m)
  points.frustumCulled = false
  return { points, tick: (t) => { m.uniforms.t.value = t; m.uniforms.px.value = Math.min(devicePixelRatio, 1.5) } }
}
