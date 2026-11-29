import vertexSource from './portrait.vert?raw'
import fragmentSource from './portrait.frag?raw'

const cardHalfWidth = 1
const cardHalfHeight = 1.5
const cornerRadius = 0.105
const bevel = 0.026
const halfDepth = 0.048
const cornerSteps = 10
const bevelSteps = 6
const ringSize = 4 * (cornerSteps + 1)
const vertexSize = 7

function cardMesh() {
  const vertices: number[] = []
  const indices: number[] = []

  function addRing(angle: number, front: boolean) {
    const radialNormal = Math.sin(angle)
    const depthNormal = Math.cos(angle)
    const radius = cornerRadius - bevel * (1 - radialNormal)
    const sign = front ? 1 : -1
    const z = sign * (halfDepth - bevel + bevel * depthNormal)
    const photoWeight = front ? depthNormal ** 4 : 0

    for (let corner = 0; corner < 4; corner++) {
      const centerX = (corner === 0 || corner === 3 ? 1 : -1) * (cardHalfWidth - cornerRadius)
      const centerY = (corner < 2 ? 1 : -1) * (cardHalfHeight - cornerRadius)
      for (let step = 0; step <= cornerSteps; step++) {
        const theta = (corner + step / cornerSteps) * Math.PI / 2
        const x = Math.cos(theta)
        const y = Math.sin(theta)
        vertices.push(
          centerX + x * radius, centerY + y * radius, z,
          x * radialNormal, y * radialNormal, sign * depthNormal, photoWeight,
        )
      }
    }
  }

  for (let step = 0; step <= bevelSteps; step++) {
    addRing(step / bevelSteps * Math.PI / 2, true)
  }
  for (let step = bevelSteps; step >= 0; step--) {
    addRing(step / bevelSteps * Math.PI / 2, false)
  }

  const ringCount = 2 * (bevelSteps + 1)
  for (let ring = 0; ring < ringCount - 1; ring++) {
    const current = ring * ringSize
    const below = current + ringSize
    for (let point = 0; point < ringSize; point++) {
      const next = (point + 1) % ringSize
      indices.push(current + point, below + point, current + next, current + next, below + point, below + next)
    }
  }

  const frontCenter = vertices.length / vertexSize
  const backCenter = frontCenter + 1
  const backRing = (ringCount - 1) * ringSize
  vertices.push(0, 0, halfDepth, 0, 0, 1, 1, 0, 0, -halfDepth, 0, 0, -1, 0)
  for (let point = 0; point < ringSize; point++) {
    const next = (point + 1) % ringSize
    indices.push(frontCenter, point, next, backCenter, backRing + next, backRing + point)
  }

  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) }
}

function buildProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  if (!program) throw new Error('Could not create the portrait shader program')

  const shaders: WebGLShader[] = []
  try {
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
      const shader = gl.createShader(type)
      if (!shader) throw new Error('Could not create a portrait shader')
      shaders.push(shader)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(shader) ?? 'Could not compile a portrait shader')
      }
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) ?? 'Could not link the portrait shader program')
    }
    for (const shader of shaders) gl.detachShader(program, shader)
    return program
  } catch (error) {
    gl.deleteProgram(program)
    throw error
  } finally {
    for (const shader of shaders) gl.deleteShader(shader)
  }
}

export function createPortraitRenderer(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!gl || gl.isContextLost()) return null

  const program = buildProgram(gl)
  const mesh = gl.createVertexArray()
  const vertexBuffer = gl.createBuffer()
  const indexBuffer = gl.createBuffer()
  const photo = gl.createTexture()
  const dispose = () => {
    gl.deleteVertexArray(mesh)
    gl.deleteBuffer(vertexBuffer)
    gl.deleteBuffer(indexBuffer)
    gl.deleteTexture(photo)
    gl.deleteProgram(program)
  }

  try {
    if (!mesh || !vertexBuffer || !indexBuffer || !photo) {
      throw new Error('Could not allocate portrait geometry and texture')
    }
    const { vertices, indices } = cardMesh()
    gl.bindVertexArray(mesh)
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)

    const stride = vertexSize * Float32Array.BYTES_PER_ELEMENT
    gl.enableVertexAttribArray(0)
    gl.enableVertexAttribArray(1)
    gl.enableVertexAttribArray(2)
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0)
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 3 * Float32Array.BYTES_PER_ELEMENT)
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, stride, 6 * Float32Array.BYTES_PER_ELEMENT)

    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, photo)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, image)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.generateMipmap(gl.TEXTURE_2D)

    gl.useProgram(program)
    const tilt = gl.getUniformLocation(program, 'uTilt')
    const aspect = gl.getUniformLocation(program, 'uViewportAspect')
    const phase = gl.getUniformLocation(program, 'uFoilPhase')
    gl.uniform1i(gl.getUniformLocation(program, 'uPhoto'), 0)
    gl.uniform1f(gl.getUniformLocation(program, 'uCameraDistance'), 4.35)
    gl.uniform2f(gl.getUniformLocation(program, 'uPhotoHalfSize'), cardHalfWidth - bevel, cardHalfHeight - bevel)
    gl.enable(gl.DEPTH_TEST)
    gl.enable(gl.CULL_FACE)
    gl.clearColor(0, 0, 0, 0)
    if (gl.getError() !== gl.NO_ERROR) throw new Error('Could not initialize the portrait renderer')

    return {
      draw(width: number, height: number, pitch: number, yaw: number, foilPhase: number) {
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width
          canvas.height = height
        }
        gl.viewport(0, 0, width, height)
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
        gl.uniform2f(tilt, pitch, yaw)
        gl.uniform1f(aspect, width / height)
        gl.uniform1f(phase, foilPhase)
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)
      },
      dispose,
    }
  } catch (error) {
    dispose()
    throw error
  }
}
