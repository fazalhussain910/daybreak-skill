# The 3D stage (Three.js)

One fixed `<canvas id="gl">` behind `main`, one `WebGLRenderer`, one scene holding every object. Each frame asks "which pinned section is on screen, and how far through it am I?" and poses the objects. No second canvas, no per-section renderer.

Files to start from (in `assets/src/stage/`): `glass.js` (the glass material), `ribbon-example.js` (Hybra's logo as a ribbon: replace with the brand's shape), `kit.js` (`studio()` reflections and `particles()` dust), `bloom.js` (a cheap dual-filter glow), `util.js` (`span`, `mix`, `damp`, easing, `slab()`, `glow()` sprites).

## Glass without a transmission pass

`glass.js` refracts a cube map three times with slightly different ratios (one per colour channel, so edges split into colour), adds one internal bounce and a Fresnel reflection that gets blurrier towards the rim (so the outline stays smooth without antialiasing). Colour comes from a per-vertex `color` attribute: bake the brand gradient into the geometry. It is one draw call and cheap enough for integrated graphics.

The cube map is `studio(renderer)`: a dark sphere with nine glowing soft boxes (white, accent 1, accent 2) rendered once into a 512px `WebGLCubeRenderTarget` with mipmaps. Change the box colours to the brand's accents. Metal and glass both reflect it, which is what makes them look expensive.

Shapes: a tube/ribbon swept along the logo's curves (as in `ribbon-example.js`), an extruded rounded `slab()` for cards and devices, or a simple torus/sphere. Lift crossing strands in `z` so they weave.

## Choreography

```js
function pinned(section) {           // progress 0..1 through a tall pinned section
  const r = section.getBoundingClientRect(), travel = r.height - innerHeight
  return { p: clamp01(-r.top / travel), on: r.top < innerHeight && r.bottom > 0 }
}
// inside a scene: windows of progress, eased
const lift = inOut(span(p, 0.02, 0.3)), dive = inOut(span(p, 0.36, 0.58))
obj.position.y = mix(mix(start.y, 1.9, lift), -0.35, dive)
```
Smooth `p` with `damp(prev, raw, 14, dt)` unless it jumps more than 0.3 (a link jump). Map DOM boxes to world space so the 3D object sits exactly where its still image was (`toWorld(cx, cy, h)` from the camera's view height). Add a slow idle spin, a small bob and a mouse tilt (`damp` towards the pointer, not on touch). Additive glow sprites behind the object; ~190 dust particles (60 on phones) moved in the vertex shader.

Typical acts: hero object floats, lifts and dives into a product scene that rises, opens and lights up; cards fly in, spin and merge into one with a burst of glow; the object returns in the final section where its placeholder `<div>` is.

## Performance rules

- `antialias` only on phones (bloom pass multisamples on computers), `stencil: false`, `NoToneMapping`, `renderer.debug.checkShaderErrors` only in dev.
- Pixel ratio `min(devicePixelRatio, 1.5, sqrt(4.2e6 / (w*h)))` × a quality factor, so 4K screens stay affordable.
- Render only while a 3D section is on screen (IntersectionObserver, `gl-idle` class hides the canvas) and the tab is visible.
- Before the first frame: make everything visible, `await renderer.compileAsync(scene, camera)` (for the bloom target too), `renderer.initTexture()` each texture with a `breathe()` between, then add `gl-on` (the canvas fades in, the still images fade out).
- Adaptive quality: average 90 frames; above 22 ms, step down (bloom glow off → fewer MSAA samples → 0.85 resolution). If a step does not help by 10%, undo it and stop: something else is slow. Ignore frames while the window is unfocused.
- Handle `webglcontextlost`: stop the loop, remove `gl-on`, the stills come back.
- Bloom: shrink-and-grow on small targets with packed `UnsignedInt101111Type` HDR, plus 1/180 of noise to hide banding.

## Still images

Render the hero object, product scene and cards from the live page with Puppeteer (hide `main`, set a fixed time, screenshot the canvas region, convert with sharp to WebP ~84). The same stills make the Open Graph image. Re-render whenever the 3D changes.
