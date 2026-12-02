export function chooseContext(canvas) {
  const options = {
    alpha: true,
    antialias: true,
    depth: true,
    stencil: false,
    powerPreference: 'low-power',
    preserveDrawingBuffer: false,
    failIfMajorPerformanceCaveat: true,
  };
  const gl = canvas.getContext('webgl2', options);
  if (!gl) return null;
  const extension = gl.getExtension('WEBGL_debug_renderer_info');
  const name = extension ? gl.getParameter(extension.UNMASKED_RENDERER_WEBGL) : '';
  if (
    /SwiftShader|llvmpipe|softpipe|Microsoft Basic Render Driver|software rasterizer/i.test(name)
  ) {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return null;
  }
  return { canvas, gl, options };
}
