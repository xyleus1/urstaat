// A fixed orthographic camera lets the stationary mill be shaded once.
// The moving stock, door, roll keys and winding are depth-tested against it.
const meshURL = new URL('./media/lineage/factory-mesh.gz', import.meta.url);
const TAU = Math.PI * 2;
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const wrap = (n) => n - Math.floor(n);
const smooth = (n) => {
  const t = clamp(n, 0, 1);
  return t * t * (3 - 2 * t);
};
const bearings = [
  [23, -16],
  [4, -16],
  [-14, -16],
  [25, 9],
  [8, 9],
  [-10, 9],
  [-27, 9],
];
const base = [69, 99, 136, 162, 201, 42, 111, 152, 220, 90];
const gloss = [26, 18, 32, 42, 48, 13, 7, 29, 10, 16];
// Iron and aluminum share the olive graphite ink of the lineage print.
// Clay, brass and exposed furnace heat retain their separate pigments.
const tint = [
  [0, 1, -8],
  [1, 2, -9],
  [1, 2, -8],
  [2, 2, -7],
  [5, 4, -7],
  [-2, 1, -6],
  [16, 4, -16],
  [15, 5, -15],
  [32, -43, -72],
  [1, 1, -9],
];
let sharedMesh;

export function unpackFactoryMesh(raw) {
  const bytes = new DataView(raw),
    count = bytes.getUint32(0, true),
    indexCount = bytes.getUint32(4, true);
  const pos = new Float32Array(count * 3),
    normal = new Float32Array(count * 3);
  const material = new Uint8Array(count),
    location = new Uint8Array(count),
    joint = new Uint8Array(count);
  const fixed = [],
    moving = [],
    fixedVertices = [],
    movingVertices = [];
  const packed = new Uint8Array(raw);
  for (let k = 0; k < 3; k++) {
    let previous = 0;
    const start = 8 + 2 * k * count;
    for (let i = 0; i < count; i++) {
      previous = (previous + packed[start + i] + (packed[start + count + i] << 8)) & 65535;
      pos[i * 3 + k] = ((previous << 16) >> 16) / 512;
      normal[i * 3 + k] = bytes.getInt8(8 + (6 + k) * count + i) / 127;
    }
  }
  for (let i = 0; i < count; i++) {
    material[i] = packed[8 + 9 * count + i];
    location[i] = packed[8 + 10 * count + i];
    joint[i] = packed[8 + 11 * count + i];
    (joint[i] ? movingVertices : fixedVertices).push(i);
  }
  const start = 8 + count * 12;
  let previous = 0,
    dst;
  for (let i = 0; i < indexCount; i++) {
    previous = (previous + packed[start + i] + (packed[start + indexCount + i] << 8)) & 65535;
    if (i % 3 === 0) dst = joint[previous] ? moving : fixed;
    dst.push(previous);
  }
  return {
    count,
    pos,
    normal,
    material,
    location,
    joint,
    fixed,
    moving,
    fixedVertices,
    movingVertices,
  };
}

export async function loadFactoryMesh() {
  if (!sharedMesh)
    sharedMesh = (async () => {
      const response = await fetch(meshURL);
      if (!response.ok) throw Error('Factory geometry unavailable');
      const raw = await new Response(
        response.body.pipeThrough(new DecompressionStream('gzip')),
      ).arrayBuffer();
      return unpackFactoryMesh(raw);
    })().catch((error) => {
      sharedMesh = null;
      throw error;
    });
  return sharedMesh;
}

// Phase follows recovered trim from optical sorting into the furnace, then
// hot slab through the stand and onto the drum. No stock crosses the upper gap.
function movements(seconds) {
  const pose = Array.from({ length: 13 }, () => ({
    dx: 0,
    dy: 0,
    a: 0,
    ox: 0,
    oy: 0,
    sx: 1,
    sy: 1,
  }));
  for (const [id, offset] of [
    [1, 0.2],
    [2, 0.7],
  ]) {
    const t = wrap(seconds / 8.1 + offset),
      p = pose[id];
    p.dx = 6.4 - 25.3 * t;
    p.sx = smooth((1 - t) / 0.15) * smooth(t / 0.055);
    p.dy = -0.52 * smooth((t - 0.83) / 0.17);
    p.a = -0.11 * smooth((t - 0.85) / 0.15);
  }
  const scan = pose[3];
  scan.dx = 0.24 * Math.sin(TAU * seconds * 0.8);
  scan.sx = 0.52 + 0.48 * Math.cos((TAU * seconds) / 4.05 - 1.7);
  for (const [id, offset] of [
    [4, 0.23],
    [5, 0.73],
  ]) {
    const t = wrap(seconds / 13.9 + offset),
      p = pose[id];
    p.dx = -3.84 - 15.13 * t;
    p.dy = 0.17 * t;
    p.sx = Math.min(smooth(t / 0.16), smooth((1 - t) / 0.13));
    p.oy = 2.21;
    p.sy = 1 - 0.6 * smooth((t - 0.8) / 0.16);
  }
  const charging = wrap(seconds / 4.05 + 0.59);
  pose[6].dy = 0.76 * smooth(charging / 0.2) * smooth((0.78 - charging) / 0.26);
  for (const [id, off] of [
    [7, 0.12],
    [9, 0.62],
  ]) {
    const t = wrap(seconds / 5.65 + off),
      x = -17.05 * t;
    pose[id].dx = x;
    pose[id].dy = 2.511 + x * 0.088;
    pose[id].sx = Math.min(smooth(t / 0.045), smooth((1 - t) / 0.04));
  }
  pose[8].ox = -0.38;
  pose[8].oy = 4.04;
  pose[8].a = -0.95 * seconds;
  for (const [id, y, r, dir] of [
    [10, 3, 0.59, -1],
    [11, 1.86, 0.52, 1],
    [12, 4.74, 1.14, 1],
  ]) {
    pose[id].oy = y;
    pose[id].a = ((dir * 3.02) / r) * seconds;
  }
  for (const p of pose) {
    p.c = Math.cos(p.a);
    p.s = Math.sin(p.a);
  }
  return pose;
}

function camera(mesh, w, h, compact) {
  const az = ((compact ? 48 : 19) * Math.PI) / 180,
    el = ((compact ? 36 : 27) * Math.PI) / 180;
  const ca = Math.cos(az),
    sa = Math.sin(az),
    ce = Math.cos(el),
    se = Math.sin(el);
  const sites = bearings.map(([x, z]) => [
    compact && z < 0 ? x - 13 : x,
    compact && z < 0 ? z - 5 : z,
  ]);
  const ux = sa * se,
    uz = ca * se;
  let l = Infinity,
    r = -Infinity,
    t = Infinity,
    b = -Infinity;
  for (const i of mesh.fixedVertices) {
    const [cx, cz] = sites[mesh.location[i]],
      k = i * 3,
      x = mesh.pos[k] + cx,
      y = mesh.pos[k + 1],
      z = mesh.pos[k + 2] + cz;
    const xx = ca * x - sa * z,
      yy = ux * x - ce * y + uz * z;
    l = Math.min(l, xx);
    r = Math.max(r, xx);
    t = Math.min(t, yy);
    b = Math.max(b, yy);
  }
  const scale = Math.min(
    (w * (compact ? 0.97 : 0.92)) / (r - l),
    (h * (compact ? 0.95 : 0.9)) / (b - t),
  );
  return {
    sa,
    ca,
    ce,
    se,
    sites,
    scale,
    ex: sa * ce,
    ey: se,
    ez: ca * ce,
    x: w / 2 - (l + r) * 0.5 * scale,
    y: h / 2 - (t + b) * 0.5 * scale,
  };
}

export function rasterFactory(mesh, w, h, compact, image) {
  const c = camera(mesh, w, h, compact),
    n = mesh.count,
    count = w * h;
  const xx = new Float32Array(n),
    yy = new Float32Array(n),
    zz = new Float32Array(n),
    lum = new Float32Array(n);
  const depth = new Float32Array(count);
  const pixels = new Uint32Array(image.data.buffer),
    grain = new Int8Array(count);
  let seed = 631;
  for (let i = 0; i < count; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
    grain[i] = (seed >>> 30) - 1;
  }
  const loc = mesh.pos,
    norm = mesh.normal;
  const warmth = new Uint8Array(13);
  warmth[1] = warmth[2] = 27; // Recovered trim passing the optical sorter.
  function project(indices, pose) {
    for (const i of indices) {
      const k = i * 3,
        id = mesh.joint[i],
        mat = mesh.material[i],
        s = mesh.location[i];
      let x = loc[k],
        y = loc[k + 1],
        nx = norm[k],
        ny = norm[k + 1];
      const nz = norm[k + 2];
      if (id) {
        const p = pose[id],
          px = (x - p.ox) * p.sx,
          py = (y - p.oy) * p.sy;
        x = px * p.c - py * p.s + p.ox + p.dx;
        y = px * p.s + py * p.c + p.oy + p.dy;
        const nnx = nx * p.c - ny * p.s;
        ny = nx * p.s + ny * p.c;
        nx = nnx;
      }
      const localY = y,
        sx = x + c.sites[s][0],
        z = loc[k + 2] + c.sites[s][1];
      xx[i] = c.x + c.scale * (c.ca * sx - c.sa * z);
      yy[i] = c.y + c.scale * (c.sa * c.se * sx - c.ce * y + c.ca * c.se * z);
      zz[i] = c.ex * sx + c.ey * y + c.ez * z;
      // A nearby broad softbox has appreciably different incident angles over
      // the roof, feed bed and lowest machinery. Flat stock retains a gradient.
      const lx = -8 - 0.44 * x,
        ly = 13 - 0.44 * y,
        lz = 9 - 0.44 * loc[k + 2],
        ll = 1 / Math.hypot(lx, ly, lz);
      const key = Math.max(0, (lx * nx + ly * ny + lz * nz) * ll);
      const back = Math.max(0, 0.68 * nx + 0.5 * ny - 0.48 * nz),
        ndv = clamp(nx * c.ex + ny * c.ey + nz * c.ez, 0, 1);
      const glint =
        Math.pow(Math.max(0, -0.16 * nx + 0.61 * ny + 0.78 * nz), 8) +
        0.72 * Math.pow(Math.max(0, 0.85 * nx + 0.36 * ny + 0.39 * nz), 14);
      const occlusion = 0.67 + 0.33 * smooth((localY + 0.6) / 3.7),
        panel = 0.54 * nx + 0.24 * ny + 0.63 * nz;
      const bounce = 14 * Math.max(0, panel) * Math.exp(-Math.pow((x + 2 * z - 1) / 6.7, 2));
      const light = base[mat] * (0.31 + 0.68 * key + 0.29 * back) * occlusion +
        gloss[mat] * 1.26 * glint + bounce + 10 * Math.pow(1 - ndv, 2) + 8;
      // Diffuse paper light lifts the shadows while preserving continuous
      // shading across the round tanks, cast frames and winding.
      lum[i] = mat === 8 ? 132 + 16 * key : 231 * Math.pow(clamp(light / 255, 0, 1), 0.54);
    }
  }
  function draw(tris) {
    for (let k = 0; k < tris.length; k += 3) {
      const i = tris[k],
        j = tris[k + 1],
        p = tris[k + 2],
        x0 = xx[i],
        y0 = yy[i],
        x1 = xx[j],
        y1 = yy[j],
        x2 = xx[p],
        y2 = yy[p];
      const a = x1 - x0,
        b = y1 - y0,
        d = x2 - x0,
        e = y2 - y0,
        det = a * e - b * d;
      if (det >= -0.002) continue;
      const xlo = Math.max(0, Math.ceil(Math.min(x0, x1, x2) - 0.5)),
        xhi = Math.min(w - 1, Math.floor(Math.max(x0, x1, x2) - 0.5));
      const ylo = Math.max(0, Math.ceil(Math.min(y0, y1, y2) - 0.5)),
        yhi = Math.min(h - 1, Math.floor(Math.max(y0, y1, y2) - 0.5));
      const inv = 1 / det,
        dx1 = e * inv,
        dy1 = -d * inv,
        dx2 = -b * inv,
        dy2 = a * inv;
      const z0 = zz[i],
        dz1 = zz[j] - z0,
        dz2 = zz[p] - z0,
        s0 = lum[i],
        ds1 = lum[j] - s0,
        ds2 = lum[p] - s0;
      const color = tint[mesh.material[i]],
        heat = warmth[mesh.joint[i]],
        dr = color[0] + (heat >> 2),
        dg = color[1] - heat,
        db = color[2] - (heat + (heat >> 1));
      for (let y = ylo; y <= yhi; y++) {
        const row = y * w,
          fy = y + 0.5 - y0,
          fx = xlo + 0.5 - x0;
        let u = fx * dx1 + fy * dy1,
          v = fx * dx2 + fy * dy2;
        for (let x = xlo; x <= xhi; x++, u += dx1, v += dx2) {
          if (u < 0 || v < 0 || u + v > 1) continue;
          const at = row + x,
            z = z0 + u * dz1 + v * dz2;
          if (z <= depth[at]) continue;
          depth[at] = z;
          const shade = (s0 + u * ds1 + v * ds2 + grain[at]) | 0;
          pixels[at] =
            0xff000000 |
            (Math.min(255, shade + db) << 16) |
            (Math.min(255, shade + dg) << 8) |
            Math.min(255, shade + dr);
        }
      }
    }
  }
  // A dilute graphite contact shadow lets the surrounding paper show through.
  for (const [s, [x, z]] of c.sites.entries()) {
    const px = c.x + c.scale * (c.ca * x - c.sa * z),
      py = c.y + c.scale * (c.sa * c.se * x + c.ca * c.se * z);
    const rx = (s < 3 ? 7.2 : 8.0) * c.scale,
      ry = 3.8 * c.scale * c.se;
    for (let y = Math.max(0, Math.floor(py - ry * 1.7)); y < Math.min(h, py + ry * 1.7); y++) {
      for (let x0 = Math.max(0, Math.floor(px - rx * 1.5)); x0 < Math.min(w, px + rx * 1.5); x0++) {
        const ax = (x0 - px) / rx,
          ay = (y - py - (x0 - px) * c.sa * c.se) / ry;
        const alpha = Math.round(59 * Math.exp(-2.2 * (ax * ax + ay * ay)));
        if (alpha > 1) pixels[y * w + x0] = (alpha << 24) | 0x454c4b;
      }
    }
  }
  depth.fill(-Infinity);
  project(mesh.fixedVertices);
  draw(mesh.fixed);
  const stillColor = pixels.slice(),
    stillDepth = depth.slice();
  return (seconds) => {
    pixels.set(stillColor);
    depth.set(stillDepth);
    for (const [id, lag] of [
      [4, 0.23],
      [5, 0.73],
    ])
      warmth[id] = 14 + 23 * (1 - wrap(seconds / 13.9 + lag));
    project(mesh.movingVertices, movements(seconds));
    draw(mesh.moving);
    return image;
  };
}

export function paintFactory(mesh, canvas, compact, width, seconds = 0) {
  const w = Math.max(200, Math.round(width)),
    h = Math.round(w / (compact ? 1.4 : 2.25));
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { alpha: true });
  const draw = rasterFactory(mesh, w, h, compact, ctx.createImageData(w, h));
  const render = (phase) => ctx.putImageData(draw(phase), 0, 0);
  render(seconds);
  return render;
}

export function mountFactoryField(stage) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText =
    'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none';
  const picture = stage.querySelector('picture');
  const context = canvas.getContext('2d');
  if (!context) return { setPlaying() {}, dispose() {} };
  const compact = matchMedia('(max-width:650px)');
  let mesh,
    loading,
    render,
    worker,
    busy = false,
    w = 0,
    small,
    active = false,
    dead = false,
    ticket = 0,
    last = 0,
    seconds = 0;
  function reveal() {
    if (!canvas.isConnected) stage.append(canvas);
    canvas.style.visibility = '';
    if (picture) picture.style.visibility = 'hidden';
  }
  function requestPaint() {
    if (!w || !active || dead) return;
    if (worker) {
      if (busy) return;
      busy = true;
      worker.postMessage({ width: w, compact: small, seconds });
    } else if (mesh) {
      if (!render) render = paintFactory(mesh, canvas, small, w, seconds);
      else render(seconds);
      reveal();
    }
  }
  function resize() {
    const width = Math.round(
      Math.min(compact.matches ? 470 : 860, stage.clientWidth * (compact.matches ? 0.97 : 0.8)),
    );
    if (!width || (w === width && small === compact.matches)) return;
    w = Math.max(200, width);
    small = compact.matches;
    render = null;
    if (!active && canvas.isConnected) {
      canvas.style.visibility = 'hidden';
      if (picture) picture.style.visibility = '';
    }
    requestPaint();
  }
  function local() {
    worker?.terminate();
    worker = null;
    busy = false;
    if (dead) return;
    loading ??= loadFactoryMesh()
      .then((data) => {
        mesh = data;
        requestPaint();
      })
      .catch(() => {
        loading = null;
      });
  }
  function start() {
    if (!mesh && !worker && !loading) {
      if (typeof Worker === 'function' && typeof OffscreenCanvas === 'function') {
        try {
          worker = new Worker(new URL('./factory-field-worker.js?v=engraved-1', import.meta.url), {
            type: 'module',
          });
          worker.onerror = local;
          worker.onmessage = ({ data }) => {
            busy = false;
            if (data.error) {
              local();
              return;
            }
            const image = data.image;
            if (!dead && active && image.width === w && data.compact === small) {
              if (canvas.width !== w || canvas.height !== image.height) {
                canvas.width = w;
                canvas.height = image.height;
              }
              context.clearRect(0, 0, w, canvas.height);
              context.drawImage(image, 0, 0);
              reveal();
            }
            image.close();
          };
        } catch {
          local();
        }
      } else local();
    }
    resize();
    requestPaint();
  }
  function frame(now) {
    if (!active || dead) return;
    if (!last) last = now;
    if (now - last >= 1000 / 24 - 1) {
      seconds += Math.min(0.09, (now - last) / 1000);
      last = now;
      requestPaint();
    }
    ticket = requestAnimationFrame(frame);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  compact.addEventListener('change', resize);
  return {
    setPlaying(play) {
      active = !!play;
      if (!active) {
        cancelAnimationFrame(ticket);
        ticket = 0;
        last = 0;
        return;
      }
      if (dead || ticket) return;
      start();
      ticket = requestAnimationFrame(frame);
    },
    dispose() {
      dead = true;
      active = false;
      cancelAnimationFrame(ticket);
      worker?.terminate();
      observer.disconnect();
      compact.removeEventListener('change', resize);
      canvas.remove();
      if (picture) picture.style.visibility = '';
    },
  };
}
