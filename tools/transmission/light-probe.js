import {
  DataTexture,
  EquirectangularReflectionMapping,
  FloatType,
  RGBAFormat,
  PMREMGenerator,
} from 'three';

export function reflectorEnvironment(renderer) {
  const width = 256,
    height = 128,
    packed = new Float32Array(width * height * 4);
  // Analytic softboxes: a large cool window, a narrow raking bar, and warm bounce.
  function softbox(x, y, z, axis, tangent, halfWidth, halfHeight, softness) {
    const normalDot = x * axis[0] + y * axis[1] + z * axis[2];
    if (normalDot <= 0.01) return 0;
    const tx = tangent[0],
      ty = tangent[1],
      tz = tangent[2];
    const bx = axis[1] * tz - axis[2] * ty,
      by = axis[2] * tx - axis[0] * tz,
      bz = axis[0] * ty - axis[1] * tx;
    const u = (x * tx + y * ty + z * tz) / normalDot;
    const v = (x * bx + y * by + z * bz) / normalDot;
    const edge = Math.max(
      (Math.abs(u) - halfWidth) / softness,
      (Math.abs(v) - halfHeight) / softness,
    );
    return Math.max(0, Math.min(1, 0.5 - edge));
  }
  const norm = (a) => {
    const n = Math.hypot(...a);
    return a.map((v) => v / n);
  };
  const lights = [
    [[-0.4, -0.6, 0.7], [1, 0, 0.57], 0.68, 0.31, 0.13, [4.3, 4.4, 4.2]],
    [[0.76, -0.13, 0.42], [-0.48, 0, 0.87], 0.62, 0.065, 0.045, [5.4, 5.1, 4.5]],
    [[-0.39, 0.74, 0.29], [0.59, 0, 0.8], 0.72, 0.24, 0.07, [2.6, 2.85, 3.0]],
    [[0.15, 0.32, -0.91], [0.98, 0, 0.16], 0.77, 0.38, 0.16, [0.91, 0.78, 0.59]],
  ].map(([axis, tangent, ...params]) => [norm(axis), norm(tangent), ...params]);
  for (let j = 0; j < height; j++)
    for (let i = 0; i < width; i++) {
      // Three's equirectangular sampling uses atan(z,x), asin(y).
      const lon = ((i + 0.5) / width - 0.5) * 2 * Math.PI,
        lat = ((j + 0.5) / height - 0.5) * Math.PI;
      const x = Math.cos(lat) * Math.cos(lon),
        y = Math.sin(lat),
        z = Math.cos(lat) * Math.sin(lon);
      const low = 0.105 + 0.13 * Math.max(0, z);
      const rgb = [low * 0.94, low, low * 1.04];
      for (const [axis, tangent, ww, hh, f, e] of lights) {
        const a = softbox(x, y, z, axis, tangent, ww, hh, f);
        for (let k = 0; k < 3; k++) rgb[k] += a * e[k];
      }
      const at = (j * width + i) * 4;
      packed.set([...rgb, 1], at);
    }
  const texture = new DataTexture(packed, width, height, RGBAFormat, FloatType);
  texture.mapping = EquirectangularReflectionMapping;
  texture.needsUpdate = true;
  const prefilter = new PMREMGenerator(renderer);
  const environment = prefilter.fromEquirectangular(texture);
  texture.dispose();
  prefilter.dispose();
  return environment;
}
