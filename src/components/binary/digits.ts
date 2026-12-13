/**
 * Draws the portrait's digits with WebGL: every digit is one point, and all of them go to the graphics card
 * in a single draw call. (On a 2D canvas each digit was its own drawImage, about 6,000 a frame.)
 */

/** Floats per digit: x, y (CSS px), sprite index (digit * SIZE_STEPS + size step), shade (see VERTEX). */
export const STRIDE = 4;
export const SIZE_STEPS = 8;

// shade: 0..1 is the opacity; + 2 when the digit is hot (persimmon).
const VERTEX = `
attribute vec4 a;
uniform vec2 uView;
uniform float uPoint;
varying vec2 vCell;
varying vec4 vColor;
void main() {
  gl_Position = vec4(a.x / uView.x * 2. - 1., 1. - a.y / uView.y * 2., 0., 1.);
  gl_PointSize = uPoint;
  vCell = vec2(mod(a.z, ${SIZE_STEPS}.), floor(a.z / ${SIZE_STEPS}.));
  float hot = step(1.5, a.w);
  vColor = vec4(mix(vec3(23., 38., 42.), vec3(232., 90., 30.), hot) / 255., a.w - hot * 2.);
}`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D uAtlas;
varying vec2 vCell;
varying vec4 vColor;
void main() {
  float a = texture2D(uAtlas, (vCell + gl_PointCoord) / vec2(${SIZE_STEPS}., 2.)).a * vColor.a;
  gl_FragColor = vec4(vColor.rgb * a, a);
}`;

/** Returns null when WebGL is missing. `onLost` runs if the browser takes the context away later. */
export function createDigits(canvas: HTMLCanvasElement, onLost: () => void) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  if (!gl || gl.isContextLost()) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  const a = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, STRIDE, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  for (const [key, value] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
  ] as const)
    gl.texParameteri(gl.TEXTURE_2D, key, value);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uView = gl.getUniformLocation(program, "uView");
  const uPoint = gl.getUniformLocation(program, "uPoint");
  canvas.addEventListener("webglcontextlost", onLost);

  return {
    /** Match the canvas to its box, and redraw the digit sheet at the exact sizes used, so they stay sharp. */
    resize(w: number, h: number, dpr: number, cell: number, font: string) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uView, w, h);

      const size = (step: number) => (0.45 + (step / (SIZE_STEPS - 1)) * 0.95) * cell * dpr;
      const side = Math.ceil(size(SIZE_STEPS - 1) * 1.1) + 2;
      const sheet = document.createElement("canvas");
      sheet.width = side * SIZE_STEPS;
      sheet.height = side * 2;
      const ctx = sheet.getContext("2d");
      if (!ctx) return;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fff";
      for (let digit = 0; digit < 2; digit++)
        for (let step = 0; step < SIZE_STEPS; step++) {
          ctx.font = `500 ${size(step)}px ${font}, ui-monospace, monospace`;
          ctx.fillText(String(digit), (step + 0.5) * side, (digit + 0.5) * side + 1);
        }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
      gl.uniform1f(uPoint, side);
    },
    draw(points: Float32Array, count: number) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.POINTS, 0, count);
    },
    /** The context stays with the canvas: React may mount the same canvas again. */
    dispose() {
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
