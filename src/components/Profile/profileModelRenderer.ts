import {
  ACESFilmicToneMapping,
  Box3,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  LoadingManager,
  Material,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PlaneGeometry,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Texture,
  Vector3,
  WebGLRenderer,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import type { Object3D } from 'three'

const faceTargets = ['blink', 'mouthClose', 'smirk']

function createStudioEnvironment(renderer: WebGLRenderer, waistUp: boolean) {
  const studio = new Scene()
  studio.background = new Color(waistUp ? 0x202632 : 0x45494c)
  const plane = new PlaneGeometry()
  const panels = waistUp ? [
    { color: 0xfff3e5, intensity: 2.4, position: [-3.6, 4, 4.7], size: [4.8, 5.7] },
    { color: 0xe8f2ff, intensity: 0.65, position: [4.1, 1.2, 3], size: [2.5, 5.6] },
    { color: 0xe6f2ff, intensity: 3.2, position: [3.2, 3.7, -4.3], size: [3.6, 5.4] },
  ] as const : [
    { color: 0xfff4e7, intensity: 3.4, position: [-3.5, 3.8, 4.5], size: [5, 6] },
    { color: 0xe8efff, intensity: 0.9, position: [3.8, 0.9, 4], size: [5, 4] },
    { color: 0xe2f5ff, intensity: 1.9, position: [3, 2.5, -4.1], size: [2.8, 4.8] },
  ] as const

  for (const { color, intensity, position: [x, y, z], size: [width, height] } of panels) {
    const material = new MeshBasicMaterial({ color: new Color(color).multiplyScalar(intensity) })
    const panel = new Mesh(plane, material)
    panel.position.set(x, y, z)
    panel.scale.set(width, height, 1)
    panel.lookAt(0, 0, 0)
    studio.add(panel)
  }

  const generator = new PMREMGenerator(renderer)
  try {
    return generator.fromScene(studio, 0.18)
  } finally {
    generator.dispose()
    plane.dispose()
    for (const panel of studio.children) {
      if (panel instanceof Mesh) panel.material.dispose()
    }
  }
}

function disposeModel(model: Object3D) {
  const materials = new Set<Material>()
  const textures = new Set<Texture>()
  model.traverse((object) => {
    if (!(object instanceof Mesh)) return
    object.geometry.dispose()
    const meshMaterials = Array.isArray(object.material) ? object.material : [object.material]
    for (const material of meshMaterials) materials.add(material)
  })
  for (const material of materials) {
    for (const property of Object.values(material)) {
      if (property instanceof Texture) textures.add(property)
    }
    material.dispose()
  }
  for (const texture of textures) {
    if (texture.image instanceof ImageBitmap) texture.image.close()
    texture.dispose()
  }
}

export async function createProfileModelRenderer(
  canvas: HTMLCanvasElement,
  signal: AbortSignal,
  { url, framing, normalizeSpecular }: { url: string; framing: 'full' | 'waist-up'; normalizeSpecular: boolean },
) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Could not load profile model: ${url}`)
  const data = await response.arrayBuffer()
  const loading = new LoadingManager()
  let assetFailed = false
  loading.onError = () => { assetFailed = true }
  const { scene: model } = await new GLTFLoader(loading).setMeshoptDecoder(MeshoptDecoder).parseAsync(data, '')
  const waistUp = framing === 'waist-up'
  let face: { weights: number[]; targets: Record<string, number> } | undefined
  model.traverse((object) => {
    if (!(object instanceof Mesh) || !object.morphTargetInfluences) return
    const targets = object.morphTargetDictionary
    if (targets && faceTargets.every((target) => target in targets)) {
      face = { weights: object.morphTargetInfluences, targets }
    }
  })
  let renderer: WebGLRenderer | undefined
  let key: DirectionalLight | undefined

  try {
    signal.throwIfAborted()
    // GLTFLoader can resolve with a mesh even when its textures fail.
    if (assetFailed) throw new Error(`Could not load profile model textures: ${url}`)
    renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      // The glass header samples the last frame when the model scrolls underneath it.
      preserveDrawingBuffer: true,
    })
    renderer.toneMapping = waistUp ? NeutralToneMapping : ACESFilmicToneMapping
    renderer.toneMappingExposure = waistUp ? 0.91 : 1.05

    const environment = createStudioEnvironment(renderer, waistUp)

    const scene = new Scene()
    scene.environment = environment.texture
    scene.environmentIntensity = waistUp ? 0.9 : 1.35
    scene.add(waistUp
      ? new HemisphereLight(0xf2f5ff, 0x596371, 0.35)
      : new HemisphereLight(0xf2f5ff, 0xa5b09d, 0.65))
    if (normalizeSpecular) {
      const materials = new Set<MeshPhysicalMaterial>()
      model.traverse((object) => {
        if (!(object instanceof Mesh)) return
        const meshMaterials = Array.isArray(object.material) ? object.material : [object.material]
        for (const material of meshMaterials) {
          if (material instanceof MeshPhysicalMaterial) materials.add(material)
        }
      })
      for (const material of materials) {
        // HY3D exports an overbright specular tint that exaggerates the creases.
        const tint = material.specularColor
        tint.multiplyScalar(1 / Math.max(1, tint.r, tint.g, tint.b))
        material.normalScale.multiplyScalar(0.65)
      }
    }

    // Frame the resting mesh, since morph bounds include the moving vertices.
    const bounds = new Box3().setFromObject(model, Boolean(face))
    const center = bounds.getCenter(new Vector3())
    const size = bounds.getSize(new Vector3())
    if (waistUp) {
      center.y = bounds.min.y + size.y * 0.725
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = PCFShadowMap
      key = new DirectionalLight(0xfff5ea, 1.85)
      key.position.set(-1.1, 1.4, 1.5).multiplyScalar(size.y)
      key.castShadow = true
      key.shadow.mapSize.set(1024, 1024)
      key.shadow.radius = 2.2
      key.shadow.normalBias = size.y * 0.0025
      const extent = size.y * 0.68
      key.shadow.camera.left = -extent
      key.shadow.camera.right = extent
      key.shadow.camera.top = extent
      key.shadow.camera.bottom = -extent
      key.shadow.camera.near = size.y * 0.1
      key.shadow.camera.far = size.y * 4
      scene.add(key)
      model.traverse((object) => {
        if (object instanceof Mesh) {
          object.castShadow = true
          object.receiveShadow = true
        }
      })
    }
    const pivot = new Group()
    model.position.sub(center)
    pivot.add(model)
    scene.add(pivot)

    const camera = new PerspectiveCamera(33, 1, waistUp ? size.y * 0.025 : 0.01, 100)
    const framedHeight = waistUp ? size.y * 0.73 : Math.max(size.x, size.y) * 1.22
    camera.position.z = framedHeight / (2 * Math.tan(camera.fov * Math.PI / 360)) + size.z * (waistUp ? 0.2 : 0.35)
    camera.far = camera.position.z * 4
    const drawing = renderer

    return {
      hasFaceAnimation: Boolean(face),
      resize(width: number, height: number) {
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        drawing.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        drawing.setSize(width, height, false)
      },
      draw(pitch: number, yaw: number, expression?: { blink: number; mouth: number; smirk: number }) {
        if (face) {
          const { targets, weights } = face
          const blink = expression?.blink ?? 0
          weights[targets.blink] = blink
          weights[targets.mouthClose] = expression?.mouth ?? 0
          weights[targets.smirk] = expression?.smirk ?? 0
        }
        pivot.rotation.set(pitch, yaw, 0)
        drawing.render(scene, camera)
      },
      dispose() {
        key?.shadow.dispose()
        environment.dispose()
        disposeModel(model)
        drawing.dispose()
      },
    }
  } catch (error) {
    key?.shadow.dispose()
    renderer?.dispose()
    disposeModel(model)
    throw error
  }
}
