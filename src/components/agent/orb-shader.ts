/** What the glass looks like this frame. The controller eases every value, so the colours never jump. */
export type Glass = {
  /** Where the orb is on screen, -1..1 on each axis (y up). Moves the light and the hue. */
  x: number;
  y: number;
  /** 0 hovering, 1 at full speed: how strongly yellow and pink wash through the body. */
  energy: number;
  /** Radians. The direction of the wash; turns with the distance travelled. */
  phase: number;
  /** 0 over paper, 1 over black: the glass goes from orange to deep red. */
  dark: number;
};

const VERTEX = `attribute vec2 a; varying vec2 p; void main(){ p = a; gl_Position = vec4(a, 0., 1.); }`;

const FRAGMENT = `
precision highp float;
varying vec2 p;
uniform vec2 uPos;
uniform float uEnergy, uPhase, uDark, uPx;

void main() {
  float r = length(p);
  float edge = 1. - uPx * 1.5;
  float alpha = 1. - smoothstep(edge - uPx, edge + uPx, r);
  if (alpha <= 0.) { gl_FragColor = vec4(0.); return; }
  float z = sqrt(max(0., 1. - r * r));
  vec3 n = vec3(p, z);

  // The lamp hangs over the middle of the page, so the light slides round the glass as the orb travels.
  vec3 l = normalize(vec3(-.38 - uPos.x * .38, .62 - uPos.y * .22, .72));
  float lit = dot(n, l);
  float rim = pow(1. - z, 1.5);

  // Body: golden toward the top left of the page, coral toward the bottom right.
  float hue = clamp(.5 + uPos.x * .3 - uPos.y * .3, 0., 1.);
  vec3 core = mix(vec3(1., .74, .36), vec3(1., .60, .42), hue);
  vec3 wall = mix(vec3(.96, .43, .08), vec3(.91, .27, .15), hue);
  core = mix(core, vec3(.56, .17, .13), uDark);
  wall = mix(wall, vec3(.74, .07, .05), uDark);
  vec3 c = mix(core, wall, smoothstep(0., 1., rim * 1.25 + (.45 - lit) * .42));

  // Light that has crossed the glass pools on the side away from the lamp.
  float pool = exp(-dot(p + l.xy * .62, p + l.xy * .62) * 5.);
  c += pool * mix(vec3(.16, .17, .08), vec3(.42, .16, .07), uDark);

  // The wash: yellow on one side, pink on the other, bent by the curve of the sphere.
  vec2 d = vec2(cos(uPhase), sin(uPhase));
  float band = dot(p, d) * (1.1 - .35 * z) + .14 * sin(dot(p, d.yx) * 3. + uPhase * 1.7);
  float wash = mix(.3, 1., uEnergy) * (1. - .45 * uDark);
  c = mix(c, vec3(1., .91, .38), smoothstep(.05, .95, band) * wash * .9);
  c = mix(c, vec3(.98, .55, .80), smoothstep(.15, 1., -band) * wash * .85);

  // Gloss: one soft window, one hard point, a bright lip on the lit edge.
  float spec = max(dot(n, normalize(l + vec3(0., 0., 1.))), 0.);
  c += vec3(1., .96, .86) * (pow(spec, 26.) * .3 + pow(spec, 190.) * .85);
  c += vec3(1., .72, .48) * smoothstep(.8, 1., r) * max(lit + .25, 0.) * .38;

  // A grain below one colour step, so the gradients never band.
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 160.;
  gl_FragColor = vec4(clamp(c, 0., 1.) * alpha, alpha);
}`;

/**
 * Draws the orb's glass. Returns null when WebGL is missing, and the CSS gradient under the canvas stays.
 * `onLost` runs if the browser takes the context away later.
 */
export function createGlass(canvas: HTMLCanvasElement, onLost: () => void) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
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

  // One triangle that covers the canvas.
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = { pos: at("uPos"), energy: at("uEnergy"), phase: at("uPhase"), dark: at("uDark"), px: at("uPx") };
  canvas.addEventListener("webglcontextlost", onLost);

  return {
    /** Match the canvas to its size on screen. */
    resize(cssSize: number) {
      const side = Math.round(cssSize * Math.min(window.devicePixelRatio || 1, 2));
      canvas.width = canvas.height = side;
      gl.viewport(0, 0, side, side);
      gl.uniform1f(u.px, 2 / side);
    },
    draw(g: Glass) {
      gl.uniform2f(u.pos, g.x, g.y);
      gl.uniform1f(u.energy, g.energy);
      gl.uniform1f(u.phase, g.phase);
      gl.uniform1f(u.dark, g.dark);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    /** The context stays with the canvas: React may mount the same canvas again. */
    dispose() {
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
