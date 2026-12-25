// Shared water surface: a small wave grid on the CPU, and a shader per section that bends its picture.

const VERTEX = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

/** Every section's shader starts with this. Positions are in CSS pixels from the top left. */
const COMMON = `#version 300 es
precision highp float;
uniform sampler2D uWaves;
uniform vec2 uSize, uCell;
uniform float uDpr, uTime, uBend; // uBend: how many pixels a slope moves the picture
out vec4 color;

// Same two colors as globals.css
const vec3 SEA = vec3(0.1059, 0.2, 0.4784);
const vec3 FOAM = vec3(0.9333, 0.9451, 0.9686);

vec2 position() { return vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr; }
float wave(vec2 p) { return texture(uWaves, p / uSize).r; }
vec2 slopeAt(vec2 p) {
  return vec2(
    wave(p + vec2(uCell.x, 0.0)) - wave(p - vec2(uCell.x, 0.0)),
    wave(p + vec2(0.0, uCell.y)) - wave(p - vec2(0.0, uCell.y))
  );
}
// Calm swell that never stops
vec2 swellAt(vec2 p) {
  return 1.3 * vec2(
    sin(p.y * 0.021 + uTime * 1.1) + 0.5 * sin(p.y * 0.047 - uTime * 0.8),
    0.6 * sin(p.x * 0.012 + uTime * 0.9)
  );
}
// Light catches the side of each wave that faces up and left
float lightOn(vec2 slope) { return clamp(dot(slope, vec2(-0.7, -0.7)) * 2.2, -0.35, 1.0); }
float disc(vec2 p, vec3 star) { return smoothstep(star.z + 0.75, star.z - 0.75, distance(p, star.xy)); }
`;

// Texture units
const WAVES = 0;
const TEXT = 1;

/** Returns null when WebGL2 is missing, the plain HTML stays then. */
export function createWater(canvas: HTMLCanvasElement, fragment: string) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, COMMON + fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const locations = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string) => {
    if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
    return locations.get(name) ?? null;
  };

  gl.uniform1i(at("uText"), TEXT);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  for (const unit of [WAVES, TEXT]) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (unit === TEXT) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    }
  }

  let cols = 0;
  let rows = 0;
  let cell = 6;
  let debt = 0;
  let height = new Float32Array(0);
  let speed = new Float32Array(0);

  const step = () => {
    for (let row = 1; row < rows - 1; row++) {
      for (let i = row * cols + 1; i < row * cols + cols - 1; i++) {
        const pull = (height[i - 1] + height[i + 1] + height[i - cols] + height[i + cols]) / 4 - height[i];
        speed[i] = (speed[i] + pull * 0.9) * 0.984;
      }
    }
    for (let i = 0; i < height.length; i++) height[i] = (height[i] + speed[i]) * 0.998;
  };

  return {
    resize(width: number, tall: number, dpr: number) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(tall * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);

      // About 36k cells on any screen, so phones and big monitors cost the same.
      cell = Math.sqrt((width * tall) / 36000);
      cols = Math.ceil(width / cell);
      rows = Math.ceil(tall / cell);
      height = new Float32Array(cols * rows);
      speed = new Float32Array(cols * rows);

      gl.uniform2f(at("uSize"), width, tall);
      gl.uniform2f(at("uCell"), width / cols, tall / rows);
      gl.uniform1f(at("uDpr"), dpr);
      // Letters shrink with the screen, so the bending has to as well
      gl.uniform1f(at("uBend"), 90 * Math.min(1, Math.max(0.3, width / 1300)));
    },

    /** The sheet with the text that floats on the water. */
    picture(source: HTMLCanvasElement) {
      gl.activeTexture(gl.TEXTURE0 + TEXT);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    },

    /** Pushes the surface down around a point, everything else follows from that. */
    press(x: number, y: number, radius: number, force: number) {
      const cx = x / cell;
      const cy = y / cell;
      const r = radius / cell;
      const reach = Math.ceil(r * 2);
      for (let row = Math.max(1, Math.floor(cy - reach)); row < Math.min(rows - 1, cy + reach); row++) {
        for (let col = Math.max(1, Math.floor(cx - reach)); col < Math.min(cols - 1, cx + reach); col++) {
          const distance = ((col - cx) ** 2 + (row - cy) ** 2) / (r * r);
          speed[row * cols + col] -= force * Math.exp(-distance * 2);
        }
      }
    },

    /** Moves the waves on by `delta` ms and draws one frame. */
    draw(time: number, delta: number, values: Record<string, number | number[]>) {
      // Same wave speed on 60Hz and 144Hz screens
      debt = Math.min(debt + delta, 50);
      for (; debt >= 8.3; debt -= 8.3) step();

      gl.activeTexture(gl.TEXTURE0 + WAVES);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, cols, rows, 0, gl.RED, gl.FLOAT, height);
      gl.uniform1f(at("uTime"), time);
      for (const [name, value] of Object.entries(values)) {
        if (typeof value === "number") gl.uniform1f(at(name), value);
        else if (value.length === 2) gl.uniform2f(at(name), value[0], value[1]);
        else if (value.length === 3) gl.uniform3f(at(name), value[0], value[1], value[2]);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

/** Empty canvas the size of the section, scaled so drawing uses CSS pixels. */
export function createSheet(box: DOMRect, dpr: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(box.width * dpr);
  canvas.height = Math.round(box.height * dpr);
  const ctx = canvas.getContext("2d");
  ctx?.scale(dpr, dpr);
  return { canvas, ctx };
}

/** Draws one line of text exactly where the browser laid it out, so the water can bend it. */
export function drawText(ctx: CanvasRenderingContext2D, element: HTMLElement, box: DOMRect, color?: string) {
  const style = getComputedStyle(element);
  const rect = element.getBoundingClientRect();
  const text = element.textContent ?? "";
  ctx.fillStyle = color ?? style.color;
  ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  ctx.letterSpacing = style.letterSpacing;
  const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ctx.measureText(text);
  ctx.fillText(text, rect.left - box.left, rect.top - box.top + (rect.height + up - down) / 2);
}
