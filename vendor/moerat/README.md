# Portfolio glass renderer

The scene, DOM capture, WebGL2 worker, shaders and protocol come from
[unzoid/liquid-glass at 34a4e2a](https://github.com/unzoid/liquid-glass/tree/34a4e2a8af3003874159ad4a80c8674e771f8ef0/packages/liquid-glass/src)
under the [MIT license](LICENSE). The production bundle includes a copy of the
notice at `/liquid-glass-LICENSE.txt`. The app uses its own React controls and springs.
The published npm 0.1.0 bundle uses an earlier refraction profile.

## Local changes

- `scene/scene.ts` accepts per-surface optical settings, reports GPU failures to React
  and checks the visible glass bounds before copying live frames.
- `protocol.ts`, `render/glass.ts` and `render/renderer.ts` accept an instantaneous
  merge radius from the portfolio spring. The frost cache retains fractional sigma.
  The menu uses the multi-body program from its first circular pose.
- `render/shaders/glass.frag.glsl` uses the portfolio's CSS-pixel displacement,
  RGB channel order, dark lighting, tone and uniform fill. The shader keeps
  the upstream circular cross section and smooth union.
- `capture/` uses explicit fields for TypeScript's erasable syntax, stages live media
  in reusable canvases, follows the sky paint events and avoids repeated image decodes
  during small scale transitions. Pixel probes are retained for unknown sources.
- `core/dot-frame.ts` shares the star drawing routine between the page and worker.
  `capture/bitmaps.ts` and `render/display-list.ts` also accept these circle lists
  and decoded frames from opaque videos. Only bitmap and video handles are transferable.
- The Vite imports for shader text and the inline worker are unchanged.
  Keep the upstream license and the public copy in sync when updating.
