// Lembaran website di halaman depan: tiap halaman turun dari atas, melengkung, lalu mengalir ke arah penonton.
// Ditulis langsung dengan WebGL2 supaya tidak perlu memuat pustaka 3D.

const WIDTH = 2.1
const GAP = 0.24
const RADIUS = 1.7
const WALL = 7.5
const FLOOR = 7
const ARC = (Math.PI / 2) * RADIUS
const LENGTH = WALL + ARC + FLOOR
const SEGMENTS = 120
const STEP = WIDTH + GAP
/** Jumlah lembaran yang muat di layar. Sisanya masuk saat rak bergeser. */
const SHOWN = 3
const REPEAT = WIDTH * (4096 / 768)

const vertex = `#version 300 es
in vec3 place; in vec3 facing; in vec2 at;
uniform mat4 view; uniform float shift, lift, time, slide, calm;
out vec2 uv; out float along; out float light;
void main() {
  vec3 p = place;
  p += facing * (lift + (1. - calm) * sin(at.y * 1.1 + time * .9 + shift) * .05);
  p.x += shift;
  uv = vec2(at.x, (at.y + slide) / ${REPEAT.toFixed(4)});
  along = at.y / ${LENGTH.toFixed(4)};
  light = .84 + .16 * facing.z - .1 * facing.y * facing.z;
  gl_Position = view * vec4(p, 1.);
}`

const fragment = `#version 300 es
precision highp float;
in vec2 uv; in float along; in float light;
uniform sampler2D page; uniform float focus, reveal, tint, fade; uniform vec3 stage;
out vec4 color;
void main() {
  vec3 c = texture(page, uv).rgb * light;
  c = mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, tint);
  c = mix(mix(stage, c, .42), c, focus);
  float a = smoothstep(0., .16, along) * (1. - smoothstep(.8, 1., along));
  a *= 1. - smoothstep(reveal - .12, reveal, along);
  a *= fade;
  color = vec4(c * a, a);
}`

type Point = [number, number, number]

/** Titik dan arah hadap di sepanjang lembaran, dihitung dari ujung atas. */
function pathAt(s: number): { y: number; z: number; ny: number; nz: number } {
  if (s < WALL) return { y: RADIUS + WALL - s, z: -RADIUS, ny: 0, nz: 1 }
  if (s < WALL + ARC) {
    const a = (s - WALL) / RADIUS
    return { y: RADIUS - Math.sin(a) * RADIUS, z: -Math.cos(a) * RADIUS, ny: Math.sin(a), nz: Math.cos(a) }
  }
  return { y: 0, z: s - WALL - ARC, ny: 1, nz: 0 }
}

function multiply(a: number[], b: number[]) {
  const out = new Array<number>(16).fill(0)
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) out[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]
  return out
}

function camera(aspect: number) {
  const wide = aspect > 1
  const eye: Point = wide ? [-3.6, 3.7, 10.2] : [-2.2, 4.4, 11.5]
  const target: Point = wide ? [-2.15, 2.35, 0] : [-0.1, 2.3, 0]
  const sub = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
  const unit = (v: Point): Point => {
    const l = Math.hypot(...v)
    return [v[0] / l, v[1] / l, v[2] / l]
  }
  const cross = (a: Point, b: Point): Point => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
  const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
  // Sedikit dimiringkan supaya lembarannya jatuh diagonal di layar.
  const z = unit(sub(eye, target))
  const x = unit(cross(wide ? [0.16, 1, 0] : [0.08, 1, 0], z))
  const y = cross(z, x)
  const look = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]
  const f = 1 / Math.tan((wide ? 36 : 40) * (Math.PI / 360))
  const near = 0.1
  const far = 60
  const lens = [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]
  return multiply(lens, look)
}

export type Sheets = {
  /** `follow` menggeser rak supaya lembaran ini terlihat. */
  setActive(index: number, follow?: boolean): void
  /** Lembaran yang tampil berwarna, atau -1 kalau semuanya hitam putih. */
  setColored(index: number): void
  setPlaying(playing: boolean): void
  pick(x: number, y: number): number
  destroy(): void
}

export function createSheets(canvas: HTMLCanvasElement, items: { image: string; stage: string }[], calm: boolean): Sheets | null {
  const gl = canvas.getContext?.('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true })
  if (!gl) return null

  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const u = Object.fromEntries(['view', 'shift', 'lift', 'time', 'slide', 'calm', 'focus', 'reveal', 'stage', 'tint', 'fade'].map((n) => [n, uniform(n)]))

  const data: number[] = []
  for (let i = 0; i <= SEGMENTS; i++) {
    const s = (i / SEGMENTS) * LENGTH
    const p = pathAt(s)
    for (const side of [0, 1]) data.push((side - 0.5) * WIDTH, p.y, p.z, 0, p.ny, p.nz, side, s)
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW)
  let offset = 0
  for (const [name, size] of [['place', 3], ['facing', 3], ['at', 2]] as const) {
    const location = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, offset)
    offset += size * 4
  }
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const anisotropy = gl.getExtension('EXT_texture_filter_anisotropic')
  const sheets = items.map((item, i) => ({
    texture: null as WebGLTexture | null,
    stage: [1, 3, 5].map((k) => parseInt(item.stage.slice(k, k + 2), 16) / 255),
    shift: (i - (SHOWN - 1) / 2) * STEP,
    focus: i === 0 ? 1 : 0,
    reveal: 0,
    tint: 0,
    slide: i * 1.7,
    speed: 0.42 + i * 0.09,
  }))

  let active = 0
  let colored = -1
  let pan = 0
  let panGoal = 0
  let playing = true
  let visible = true
  let gone = false
  let frame = 0
  let last = 0
  let time = 0
  let scroll = window.scrollY
  let view = camera(1)
  const stage = [...sheets[0].stage]

  function draw(now: number) {
    frame = 0
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const ease = calm ? 1 : 1 - Math.exp(-dt * 5)
    const moved = window.scrollY - scroll
    scroll = window.scrollY
    if (playing && !calm) time += dt
    pan += (panGoal - pan) * (calm ? 1 : 1 - Math.exp(-dt * 3))
    let settling = Math.abs(panGoal - pan) > 0.002

    gl!.viewport(0, 0, canvas.width, canvas.height)
    gl!.clearColor(0, 0, 0, 0)
    gl!.clear(gl!.COLOR_BUFFER_BIT)
    gl!.uniformMatrix4fv(u.view, false, view)
    gl!.uniform1f(u.time, time)
    gl!.uniform1f(u.calm, calm ? 1 : 0)
    for (let k = 0; k < 3; k++) stage[k] += (sheets[active].stage[k] - stage[k]) * ease
    gl!.uniform3fv(u.stage, stage)

    sheets.forEach((sheet, i) => {
      if (!sheet.texture) return
      const goal = i === active ? 1 : 0
      sheet.focus += (goal - sheet.focus) * ease
      const tint = i === colored ? 1 : 0
      sheet.tint += (tint - sheet.tint) * ease
      sheet.reveal = calm ? 1.2 : Math.min(1.2, sheet.reveal + dt * 0.95)
      if (Math.abs(goal - sheet.focus) > 0.002 || Math.abs(tint - sheet.tint) > 0.002 || sheet.reveal < 1.2) settling = true
      if (!calm) sheet.slide += (playing ? dt * sheet.speed : 0) + moved * 0.003
      gl!.bindTexture(gl!.TEXTURE_2D, sheet.texture)
      gl!.uniform1f(u.shift, sheet.shift - pan)
      // Lembaran yang keluar di kiri memudar supaya tidak menimpa judul.
      gl!.uniform1f(u.fade, Math.min(1, Math.max(0, 1 + (sheet.shift - pan + STEP) / (STEP * 0.6))))
      gl!.uniform1f(u.slide, sheet.slide)
      gl!.uniform1f(u.lift, sheet.focus * 0.32)
      gl!.uniform1f(u.focus, sheet.focus)
      gl!.uniform1f(u.tint, sheet.tint)
      gl!.uniform1f(u.reveal, sheet.reveal)
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2)
    })
    if (visible && !gone && ((playing && !calm) || settling)) request()
  }

  function request() {
    if (frame || gone) return
    last = performance.now()
    frame = requestAnimationFrame(draw)
  }

  sheets.forEach((sheet, i) => {
    const image = new Image()
    image.src = items[i].image
    image
      .decode()
      .then(() => {
        if (gone) return
        const texture = gl.createTexture()
        gl.bindTexture(gl.TEXTURE_2D, texture)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
        gl.generateMipmap(gl.TEXTURE_2D)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
        if (anisotropy) gl.texParameterf(gl.TEXTURE_2D, anisotropy.TEXTURE_MAX_ANISOTROPY_EXT, 8)
        sheet.texture = texture
        request()
      })
      .catch(() => {})
  })

  const resize = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio, 2)
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio))
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio))
    view = camera(canvas.width / canvas.height)
    request()
  })
  resize.observe(canvas)
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) request()
  })
  watch.observe(canvas)

  /** Posisi titik lembaran di layar, 0 sampai 1. */
  function project(x: number, y: number, z: number) {
    const w = view[3] * x + view[7] * y + view[11] * z + view[15]
    return [
      ((view[0] * x + view[4] * y + view[8] * z + view[12]) / w + 1) / 2,
      (1 - (view[1] * x + view[5] * y + view[9] * z + view[13]) / w) / 2,
    ]
  }

  return {
    setActive(index, follow = true) {
      active = index
      if (follow) panGoal = Math.min(Math.max(index - 1, 0), Math.max(items.length - SHOWN, 0)) * STEP
      request()
    },
    setColored(index) {
      colored = index
      request()
    },
    setPlaying(next) {
      playing = next
      request()
    },
    pick(px, py) {
      return sheets.findIndex((sheet) => {
        if (sheet.shift - pan < -1.4 * STEP) return false
        for (let i = 10; i < 90; i++) {
          const p = pathAt((i / 100) * LENGTH)
          const [ax, ay] = project(sheet.shift - pan - WIDTH / 2, p.y, p.z)
          const [bx, by] = project(sheet.shift - pan + WIDTH / 2, p.y, p.z)
          const t = (px - ax) / (bx - ax)
          if (t >= 0 && t <= 1 && Math.abs(ay + (by - ay) * t - py) < 0.03) return true
        }
        return false
      })
    },
    destroy() {
      gone = true
      cancelAnimationFrame(frame)
      resize.disconnect()
      watch.disconnect()
      sheets.forEach((sheet) => gl.deleteTexture(sheet.texture))
      gl.deleteProgram(program)
    },
  }
}
