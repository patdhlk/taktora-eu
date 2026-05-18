/**
 * Lazy-loaded WebGL particle background for the hero.
 *
 * Constraints (per spec §"Motion"):
 *   - <40 KB compiled
 *   - Respects prefers-reduced-motion
 *   - Renders to a <canvas> already in the DOM at `selector`
 *   - 30 fps target
 */
export function mountHero(selector: string): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.querySelector<HTMLCanvasElement>(selector);
  if (!canvas) return;
  const gl = canvas.getContext('webgl');
  if (!gl) return;

  const resize = () => {
    canvas.width  = canvas.clientWidth  * window.devicePixelRatio;
    canvas.height = canvas.clientHeight * window.devicePixelRatio;
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener('resize', resize);

  // Minimal "moving stars" shader. Replace with anything that fits the
  // <40 KB constraint. The point is: lazy-loaded, GPU-rendered, accent-coloured.
  const vs = `
    attribute vec2 a_pos;
    void main() { gl_Position = vec4(a_pos, 0.0, 1.0); gl_PointSize = 2.0; }
  `;
  const fs = `
    precision mediump float;
    uniform vec3 u_color;
    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      float a = smoothstep(0.5, 0.0, d) * 0.4;
      gl_FragColor = vec4(u_color, a);
    }
  `;
  const compile = (type: number, src: string): WebGLShader => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const COUNT = 240;
  const points = new Float32Array(COUNT * 2);
  const velocities = new Float32Array(COUNT * 2);
  for (let i = 0; i < COUNT; i++) {
    points[i * 2]     = Math.random() * 2 - 1;
    points[i * 2 + 1] = Math.random() * 2 - 1;
    velocities[i * 2]     = (Math.random() - 0.5) * 0.0015;
    velocities[i * 2 + 1] = (Math.random() - 0.5) * 0.0015;
  }
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  const loc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const colorLoc = gl.getUniformLocation(prog, 'u_color');
  gl.uniform3f(colorLoc, 1.0, 0.478, 0.094);   /* #ff7a18 */
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

  let last = 0;
  const tick = (now: number) => {
    if (now - last < 33) { requestAnimationFrame(tick); return; }   /* ~30 fps */
    last = now;
    for (let i = 0; i < COUNT; i++) {
      points[i * 2]     += velocities[i * 2];
      points[i * 2 + 1] += velocities[i * 2 + 1];
      if (points[i * 2] >  1) points[i * 2] = -1;
      if (points[i * 2] < -1) points[i * 2] =  1;
      if (points[i * 2 + 1] >  1) points[i * 2 + 1] = -1;
      if (points[i * 2 + 1] < -1) points[i * 2 + 1] =  1;
    }
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.DYNAMIC_DRAW);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, COUNT);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
