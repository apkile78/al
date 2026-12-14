type Vec3 = [number, number, number];

const vertexShader = `#version 300 es
in vec3 aPosition;
in vec3 aColor;
uniform mat4 uViewProjection;
uniform mat4 uModel;
out vec3 vColor;
void main() {
  gl_Position = uViewProjection * uModel * vec4(aPosition, 1.0);
  vColor = aColor;
}`;

const fragmentShader = `#version 300 es
precision highp float;
in vec3 vColor;
out vec4 outColor;
void main() {
  outColor = vec4(vColor, 1.0);
}`;

function identity(): Float32Array {
  return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
}

function multiply(a: Float32Array, b: Float32Array): Float32Array {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    out[c * 4 + r] =
      a[0 * 4 + r]! * b[c * 4 + 0]! +
      a[1 * 4 + r]! * b[c * 4 + 1]! +
      a[2 * 4 + r]! * b[c * 4 + 2]! +
      a[3 * 4 + r]! * b[c * 4 + 3]!;
  }
  return out;
}

function perspective(fov: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1 / Math.tan(fov / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0
  ]);
}

function lookAt(eye: Vec3, center: Vec3, up: Vec3): Float32Array {
  const norm = (v: Vec3): Vec3 => {
    const l = Math.hypot(...v) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  };
  const cross = (a: Vec3, b: Vec3): Vec3 => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ];
  const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const z = norm(sub(eye, center));
  const x = norm(cross(up, z));
  const y = cross(z, x);
  return new Float32Array([
    x[0], y[0], z[0], 0,
    x[1], y[1], z[1], 0,
    x[2], y[2], z[2], 0,
    -(x[0] * eye[0] + x[1] * eye[1] + x[2] * eye[2]),
    -(y[0] * eye[0] + y[1] * eye[1] + y[2] * eye[2]),
    -(z[0] * eye[0] + z[1] * eye[1] + z[2] * eye[2]), 1
  ]);
}

function modelMatrix(position: Vec3, scale: Vec3): Float32Array {
  const m = identity();
  m[0] = scale[0]; m[5] = scale[1]; m[10] = scale[2];
  m[12] = position[0]; m[13] = position[1]; m[14] = position[2];
  return m;
}

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Could not create WebGL shader.");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) ?? "Unknown shader error";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}

interface Mesh {
  vao: WebGLVertexArrayObject;
  count: number;
}

function createMesh(gl: WebGL2RenderingContext, vertices: number[]): Mesh {
  const vao = gl.createVertexArray();
  const buffer = gl.createBuffer();
  if (!vao || !buffer) throw new Error("Could not create mesh buffers.");
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  const stride = 6 * Float32Array.BYTES_PER_ELEMENT;
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 3 * Float32Array.BYTES_PER_ELEMENT);
  gl.bindVertexArray(null);
  return { vao, count: vertices.length / 6 };
}

function cubeVertices(): number[] {
  const faces: Array<[Vec3, Vec3, Vec3, Vec3, Vec3]> = [
    [[-0.5,-0.5, 0.5],[ 0.5,-0.5, 0.5],[ 0.5, 0.5, 0.5],[-0.5, 0.5, 0.5],[0.30,0.38,0.29]],
    [[ 0.5,-0.5,-0.5],[-0.5,-0.5,-0.5],[-0.5, 0.5,-0.5],[ 0.5, 0.5,-0.5],[0.20,0.27,0.21]],
    [[-0.5,-0.5,-0.5],[-0.5,-0.5, 0.5],[-0.5, 0.5, 0.5],[-0.5, 0.5,-0.5],[0.25,0.32,0.25]],
    [[ 0.5,-0.5, 0.5],[ 0.5,-0.5,-0.5],[ 0.5, 0.5,-0.5],[ 0.5, 0.5, 0.5],[0.36,0.43,0.32]],
    [[-0.5, 0.5, 0.5],[ 0.5, 0.5, 0.5],[ 0.5, 0.5,-0.5],[-0.5, 0.5,-0.5],[0.48,0.53,0.39]],
    [[-0.5,-0.5,-0.5],[ 0.5,-0.5,-0.5],[ 0.5,-0.5, 0.5],[-0.5,-0.5, 0.5],[0.16,0.21,0.17]]
  ];
  const result: number[] = [];
  for (const [a,b,c,d,color] of faces) {
    for (const p of [a,b,c,a,c,d]) result.push(...p, ...color);
  }
  return result;
}

function planeVertices(): number[] {
  const c: Vec3 = [0.24, 0.29, 0.22];
  const points: Vec3[] = [[-0.5,0,-0.5],[0.5,0,-0.5],[0.5,0,0.5],[-0.5,0,-0.5],[0.5,0,0.5],[-0.5,0,0.5]];
  return points.flatMap(p => [...p, ...c]);
}

export class Game {
  private readonly gl: WebGL2RenderingContext;
  private readonly program: WebGLProgram;
  private readonly cube: Mesh;
  private readonly plane: Mesh;
  private readonly vpLocation: WebGLUniformLocation;
  private readonly modelLocation: WebGLUniformLocation;
  private readonly keys = new Set<string>();
  private player: Vec3 = [0, 0.55, 0];
  private lastTime = 0;
  private frame = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
    if (!gl) throw new Error("This browser does not support WebGL 2.");
    this.gl = gl;

    const program = gl.createProgram();
    if (!program) throw new Error("Could not create WebGL program.");
    const vs = compileShader(gl, gl.VERTEX_SHADER, vertexShader);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.bindAttribLocation(program, 0, "aPosition");
    gl.bindAttribLocation(program, 1, "aColor");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) ?? "Could not link WebGL program.");
    }
    this.program = program;
    this.vpLocation = gl.getUniformLocation(program, "uViewProjection")!;
    this.modelLocation = gl.getUniformLocation(program, "uModel")!;
    this.cube = createMesh(gl, cubeVertices());
    this.plane = createMesh(gl, planeVertices());

    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    this.bindInput();
    this.resize();
    window.addEventListener("resize", () => this.resize());
  }

  start(): void {
    this.lastTime = performance.now();
    this.frame = requestAnimationFrame(this.loop);
  }

  private bindInput(): void {
    window.addEventListener("keydown", event => {
      const key = event.key.toLowerCase();
      if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
        event.preventDefault();
        this.keys.add(key);
      }
    });
    window.addEventListener("keyup", event => this.keys.delete(event.key.toLowerCase()));
    window.addEventListener("blur", () => this.keys.clear());
  }

  private resize(): void {
    const scale = 3;
    const width = Math.max(1, Math.floor(this.canvas.clientWidth / scale));
    const height = Math.max(1, Math.floor(this.canvas.clientHeight / scale));
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    this.gl.viewport(0, 0, width, height);
  }

  private readonly loop = (time: number): void => {
    const dt = Math.min((time - this.lastTime) / 1000, 0.05);
    this.lastTime = time;
    this.update(dt);
    this.render();
    this.frame = requestAnimationFrame(this.loop);
  };

  private update(dt: number): void {
    let x = 0;
    let z = 0;
    if (this.keys.has("w") || this.keys.has("arrowup")) z -= 1;
    if (this.keys.has("s") || this.keys.has("arrowdown")) z += 1;
    if (this.keys.has("a") || this.keys.has("arrowleft")) x -= 1;
    if (this.keys.has("d") || this.keys.has("arrowright")) x += 1;
    const length = Math.hypot(x, z);
    if (length > 0) {
      const speed = 3.2;
      this.player[0] += (x / length) * speed * dt;
      this.player[2] += (z / length) * speed * dt;
    }
  }

  private draw(mesh: Mesh, position: Vec3, scale: Vec3, vp: Float32Array): void {
    const gl = this.gl;
    gl.uniformMatrix4fv(this.vpLocation, false, vp);
    gl.uniformMatrix4fv(this.modelLocation, false, modelMatrix(position, scale));
    gl.bindVertexArray(mesh.vao);
    gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
  }

  private render(): void {
    const gl = this.gl;
    const target: Vec3 = [this.player[0], 0, this.player[2]];
    const eye: Vec3 = [target[0] + 12, 15, target[2] + 12];
    const view = lookAt(eye, target, [0, 1, 0]);
    const projection = perspective(Math.PI / 4.5, this.canvas.width / this.canvas.height, 0.1, 100);
    const vp = multiply(projection, view);

    gl.clearColor(0.055, 0.075, 0.06, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(this.program);

    this.draw(this.plane, [this.player[0], 0, this.player[2]], [36, 1, 36], vp);

    // Simple blockout props establish scale and depth while the world system is still being built.
    const props: Array<[Vec3, Vec3]> = [
      [[-3,0.7,-2],[1.5,1.4,1.5]],
      [[-1,0.5,-4],[1,1,1]],
      [[3,0.9,-2],[1.8,1.8,1.8]],
      [[4,0.45,2],[0.9,0.9,0.9]],
      [[-4,0.6,3],[1.2,1.2,1.2]],
      [[1,0.35,4],[0.7,0.7,0.7]]
    ];
    for (const [position, scale] of props) this.draw(this.cube, position, scale, vp);

    this.draw(this.cube, this.player, [0.65, 1.1, 0.65], vp);
  }
}
