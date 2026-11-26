import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import heroRobotImageUrl from '../assets/images/hero-3d-robot.png';

export type HeroLightingTheme = 'sapphire' | 'violet' | 'gold';

interface HeroScene3DProps {
  lightingTheme?: HeroLightingTheme;
}

interface ThemePalette {
  primary: number;
  secondary: number;
  accentStrength: number;
}

const THEME_PALETTES: Record<HeroLightingTheme, ThemePalette> = {
  sapphire: {
    primary: 0x38bdf8,
    secondary: 0x6366f1,
    accentStrength: 0.22,
  },
  violet: {
    primary: 0xc084fc,
    secondary: 0x38bdf8,
    accentStrength: 0.34,
  },
  gold: {
    primary: 0xfbbf24,
    secondary: 0x38bdf8,
    accentStrength: 0.32,
  },
};

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

// ---------------------------------------------------------------------------
// SEAMLESS FULL-BLEED FRAMELESS 3D DEPTH-SCULPTED LIGHTFIELD SHADER
// Preserves exact 518x740 portrait proportions in the center and seamlessly
// continues the midnight-navy studio wall & wooden desk edge-to-edge.
// ---------------------------------------------------------------------------
const LIGHTFIELD_VERTEX_SHADER = `
  uniform sampler2D uDepthMap;
  uniform float uDepthScale;
  uniform vec2 uUvScale;
  varying vec2 vMeshUv;
  varying vec2 vImgUv;
  varying vec3 vViewPos;

  void main() {
    vMeshUv = uv;
    // Map full-bleed viewport UV into natural unstretched portrait UV space
    vec2 imgUv = (uv - vec2(0.5)) * uUvScale + vec2(0.5);
    vImgUv = imgUv;

    vec2 clampedUv = clamp(imgUv, vec2(0.004), vec2(0.996));
    float d = texture2D(uDepthMap, clampedUv).r;

    // Smoothly taper displacement near viewport edges so full-bleed stays seamless
    vec2 edgeDist = min(uv, 1.0 - uv);
    float edgeMask = smoothstep(0.0, 0.08, min(edgeDist.x, edgeDist.y));

    vec3 displaced = position;
    displaced.z += (d - 0.26) * uDepthScale * edgeMask;

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const LIGHTFIELD_FRAGMENT_SHADER = `
  uniform sampler2D uMap;
  uniform sampler2D uDepthMap;
  uniform vec2 uParallax;
  uniform vec2 uTexelSize;
  uniform float uTime;
  uniform vec3 uPrimaryColor;
  uniform vec3 uSecondaryColor;
  uniform float uAccentStrength;
  varying vec2 vMeshUv;
  varying vec2 vImgUv;
  varying vec3 vViewPos;

  void main() {
    // 5-step stereoscopic depth-parallax raymarch for lifelike 3D depth separation
    vec2 baseUv = vImgUv;
    vec2 uv = baseUv;
    float depth = texture2D(uDepthMap, clamp(uv, vec2(0.004), vec2(0.996))).r;
    for (int i = 0; i < 5; i++) {
      float layerOffset = (depth - 0.40);
      uv = baseUv - uParallax * layerOffset;
      depth = texture2D(uDepthMap, clamp(uv, vec2(0.004), vec2(0.996))).r;
    }

    // Clamp to outer edge columns so the midnight-navy studio wall & desk extend edge-to-edge seamlessly
    vec2 sampleUv = clamp(uv, vec2(0.003), vec2(0.997));

    // Detect glowing cyan holographic data tablet, robot eyes, and upper white innovation mind-map
    vec3 probe = texture2D(uMap, sampleUv).rgb;
    float inPortrait = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
    float cyanHoloMask = smoothstep(0.05, 0.28, probe.b - probe.r * 0.90) * inPortrait;
    float diagramMask = smoothstep(0.38, 0.76, dot(probe, vec3(0.333))) * step(0.50, sampleUv.y) * inPortrait;
    float activeHolo = clamp(cyanHoloMask + diagramMask * 0.5, 0.0, 1.0);

    vec2 finalUv = clamp(uv - uParallax * activeHolo * 0.20, vec2(0.003), vec2(0.997));

    // 5-tap adaptive unsharp-mask clarity filter inside portrait for razor-sharp HD detail
    vec3 cCenter = texture2D(uMap, finalUv).rgb;
    vec3 cN = texture2D(uMap, clamp(finalUv + vec2(0.0, uTexelSize.y), vec2(0.003), vec2(0.997))).rgb;
    vec3 cS = texture2D(uMap, clamp(finalUv - vec2(0.0, uTexelSize.y), vec2(0.003), vec2(0.997))).rgb;
    vec3 cE = texture2D(uMap, clamp(finalUv + vec2(uTexelSize.x, 0.0), vec2(0.003), vec2(0.997))).rgb;
    vec3 cW = texture2D(uMap, clamp(finalUv - vec2(uTexelSize.x, 0.0), vec2(0.003), vec2(0.997))).rgb;
    vec3 blur = (cN + cS + cE + cW) * 0.25;
    vec3 sharp = clamp(cCenter + (cCenter - blur) * (0.36 * inPortrait), 0.0, 1.0);

    vec3 color = pow(sharp, vec3(0.98));

    // Dynamic 3D normal-estimated specular highlight applied strictly to foreground sculpted subjects
    float fgMask = smoothstep(0.35, 0.85, depth) * inPortrait;
    float dL = texture2D(uDepthMap, clamp(finalUv - vec2(0.012, 0.0), vec2(0.004), vec2(0.996))).r;
    float dR = texture2D(uDepthMap, clamp(finalUv + vec2(0.012, 0.0), vec2(0.004), vec2(0.996))).r;
    float dD = texture2D(uDepthMap, clamp(finalUv - vec2(0.0, 0.012), vec2(0.004), vec2(0.996))).r;
    float dU = texture2D(uDepthMap, clamp(finalUv + vec2(0.0, 0.012), vec2(0.004), vec2(0.996))).r;
    vec3 surfNormal = normalize(vec3((dL - dR) * 2.8, (dD - dU) * 2.8, 1.0));
    vec3 lightDir = normalize(vec3(-0.32 + uParallax.x * 16.0, 0.44 - uParallax.y * 16.0, 1.0));
    vec3 viewDir = normalize(-vViewPos);
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(surfNormal, halfVec), 0.0), 30.0) * fgMask;
    float rim = pow(1.0 - max(dot(surfNormal, viewDir), 0.0), 2.8) * fgMask;

    // Living luminous pulse on glowing holographic tablet, blue eyes & mind-map lines
    float holoPulse = 0.05 + 0.05 * sin(uTime * 2.1 + finalUv.x * 5.0 - finalUv.y * 3.0);
    color += mix(vec3(0.22, 0.80, 1.0), uPrimaryColor, 0.65) * activeHolo * (holoPulse + uAccentStrength * 0.14);

    // Theme-tinted studio specular & rim gleam on the 3D robot & laptop (never muddying dark background)
    color += uPrimaryColor * spec * (0.14 + uAccentStrength * 0.45);
    color += mix(uPrimaryColor, uSecondaryColor, 0.35) * rim * uAccentStrength * 0.32;

    // Very subtle radial studio vignette at the far viewport corners so floating mini-cards pop cleanly
    float cornerShade = smoothstep(0.84, 0.38, length(vMeshUv - vec2(0.5)));
    color *= mix(0.82, 1.02, cornerShade);

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

// ---------------------------------------------------------------------------
// SUBTLE 3D FLOATING HOLOGRAPHIC BOKEH MOTES IN FOREGROUND Z-SPACE
// ---------------------------------------------------------------------------
const BOKEH_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aTint;
  varying vec3 vTint;
  varying float vTwinkle;

  void main() {
    vTint = aTint;
    vTwinkle = 0.42 + 0.58 * sin(uTime * 1.5 + aPhase);
    vec3 pos = position;
    pos.y += sin(uTime * 0.55 + aPhase) * 0.09;
    pos.x += cos(uTime * 0.42 + aPhase * 1.3) * 0.05;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float size = aScale * uPixelRatio * (13.0 / max(-mvPos.z, 1.2));
    gl_PointSize = clamp(size, 2.0, 16.0);
  }
`;

const BOKEH_FRAGMENT_SHADER = `
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform vec3 uWhite;
  varying vec3 vTint;
  varying float vTwinkle;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float core = smoothstep(0.22, 0.0, d);
    float halo = exp(-d * d * 18.0);
    float alpha = clamp((halo * 0.62 + core * 0.48) * vTwinkle * 0.72, 0.0, 0.85);
    vec3 col = uPrimary * vTint.r + uSecondary * vTint.g + uWhite * vTint.b;
    col = mix(col, vec3(1.0), core * 0.5);
    gl_FragColor = vec4(col, alpha);
  }
`;

// ---------------------------------------------------------------------------
// SCULPTED SPATIAL DEPTH MAP TAILORED FOR hero-3d-robot.png (518x740 portrait)
// White = closest foreground (laptop, desk, glowing holographic tablet, robot)
// Mid   = upper innovation mind-map diagrams
// Dark  = deep midnight navy studio backdrop
// ---------------------------------------------------------------------------
function createSculptedDepthTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 732;
  const rawCanvas = document.createElement('canvas');
  rawCanvas.width = w;
  rawCanvas.height = h;
  const ctx = rawCanvas.getContext('2d')!;

  ctx.fillStyle = '#121212';
  ctx.fillRect(0, 0, w, h);

  const paintRadialDepth = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    innerAlpha: number,
    brightness: number
  ) => {
    ctx.save();
    ctx.translate(cx * w, cy * h);
    ctx.scale(1, (ry * h) / (rx * w));
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx * w);
    const c = Math.round(brightness * 255);
    g.addColorStop(0, `rgba(${c}, ${c}, ${c}, ${innerAlpha})`);
    g.addColorStop(0.58, `rgba(${c}, ${c}, ${c}, ${innerAlpha * 0.6})`);
    g.addColorStop(1, `rgba(${c}, ${c}, ${c}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx * w, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Floating innovation mind-map icons in upper half
  paintRadialDepth(0.43, 0.28, 0.16, 0.11, 0.85, 0.68);
  paintRadialDepth(0.55, 0.12, 0.12, 0.08, 0.78, 0.56);
  paintRadialDepth(0.25, 0.16, 0.12, 0.08, 0.78, 0.58);
  paintRadialDepth(0.68, 0.21, 0.12, 0.09, 0.78, 0.6);
  paintRadialDepth(0.69, 0.31, 0.1, 0.07, 0.76, 0.58);
  paintRadialDepth(0.22, 0.28, 0.1, 0.07, 0.74, 0.55);
  paintRadialDepth(0.18, 0.46, 0.14, 0.07, 0.78, 0.62);

  // Hero AI Robot (strong foreground 3D sculpted volume)
  paintRadialDepth(0.68, 0.5, 0.13, 0.1, 0.98, 0.92);
  paintRadialDepth(0.69, 0.69, 0.18, 0.14, 0.98, 0.9);
  paintRadialDepth(0.81, 0.72, 0.11, 0.12, 0.95, 0.89);
  paintRadialDepth(0.69, 0.88, 0.15, 0.1, 0.95, 0.86);

  // Glowing Cyan Holographic Data Interface
  paintRadialDepth(0.43, 0.67, 0.19, 0.12, 0.98, 0.95);

  // Foreground Silver Laptop & Desk Surface
  paintRadialDepth(0.25, 0.81, 0.24, 0.13, 0.98, 0.98);
  paintRadialDepth(0.08, 0.84, 0.09, 0.09, 0.95, 0.94);

  const deskGrad = ctx.createLinearGradient(0, h * 0.88, 0, h);
  deskGrad.addColorStop(0, 'rgba(250, 250, 250, 0)');
  deskGrad.addColorStop(1, 'rgba(255, 255, 255, 0.98)');
  ctx.fillStyle = deskGrad;
  ctx.fillRect(0, h * 0.88, w, h * 0.12);

  // Smooth Gaussian blur pass so 3D vertex relief has silky contours
  const smoothCanvas = document.createElement('canvas');
  smoothCanvas.width = w;
  smoothCanvas.height = h;
  const sCtx = smoothCanvas.getContext('2d')!;
  sCtx.filter = 'blur(14px)';
  sCtx.drawImage(rawCanvas, 0, 0);
  sCtx.filter = 'none';

  const tex = new THREE.CanvasTexture(smoothCanvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}

export const HeroScene3D: React.FC<HeroScene3DProps> = ({ lightingTheme = 'sapphire' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<HeroLightingTheme>(lightingTheme);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    themeRef.current = lightingTheme;
  }, [lightingTheme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();

    const getDimensions = () => ({
      width: Math.max(container.clientWidth, 300),
      height: Math.max(container.clientHeight, 340),
    });

    const { width, height } = getDimensions();
    const cameraZ = 4.6;
    const cameraFov = 34;
    const camera = new THREE.PerspectiveCamera(cameraFov, width / height, 0.1, 40);
    camera.position.set(0, 0, cameraZ);
    camera.lookAt(0, 0, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const pixelRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.style.cursor = 'grab';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposableGeometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      disposableMaterials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      disposableTextures.push(t);
      return t;
    };

    const initial = THEME_PALETTES[themeRef.current];

    // ------------------------------------------------------------------
    // 1. SINGLE-PASS SEAMLESS FULL-BLEED 3D SCULPTED LIGHTFIELD MESH
    // ------------------------------------------------------------------
    const depthTex = trackTex(createSculptedDepthTexture());
    let imageAspect = 518 / 740;

    let textureLoaded = false;
    const textureLoader = new THREE.TextureLoader();
    const heroTexture = trackTex(
      textureLoader.load(heroRobotImageUrl, (loadedTex) => {
        loadedTex.colorSpace = THREE.SRGBColorSpace;
        loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
        loadedTex.magFilter = THREE.LinearFilter;
        loadedTex.wrapS = THREE.ClampToEdgeWrapping;
        loadedTex.wrapT = THREE.ClampToEdgeWrapping;
        loadedTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        loadedTex.needsUpdate = true;
        textureLoaded = true;
        if (loadedTex.image && loadedTex.image.width && loadedTex.image.height) {
          imageAspect = loadedTex.image.width / loadedTex.image.height;
          surfaceMat.uniforms.uTexelSize.value.set(
            1 / loadedTex.image.width,
            1 / loadedTex.image.height
          );
          const dims = getDimensions();
          updateLayoutScale(dims.width, dims.height);
        }
        renderer.render(scene, camera);
        setSceneReady(true);
      })
    );
    heroTexture.colorSpace = THREE.SRGBColorSpace;
    heroTexture.minFilter = THREE.LinearMipmapLinearFilter;
    heroTexture.magFilter = THREE.LinearFilter;
    heroTexture.wrapS = THREE.ClampToEdgeWrapping;
    heroTexture.wrapT = THREE.ClampToEdgeWrapping;
    heroTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const surfaceMat = trackMat(
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: heroTexture },
          uDepthMap: { value: depthTex },
          uDepthScale: { value: 0.44 },
          uUvScale: { value: new THREE.Vector2(1.5, 1.0) },
          uParallax: { value: new THREE.Vector2(0, 0) },
          uTexelSize: { value: new THREE.Vector2(1 / 518, 1 / 740) },
          uTime: { value: 0 },
          uPrimaryColor: { value: new THREE.Color(initial.primary) },
          uSecondaryColor: { value: new THREE.Color(initial.secondary) },
          uAccentStrength: { value: initial.accentStrength },
        },
        vertexShader: LIGHTFIELD_VERTEX_SHADER,
        fragmentShader: LIGHTFIELD_FRAGMENT_SHADER,
      })
    );

    const segmentsX = isSoftwareGl ? 44 : 64;
    const segmentsY = isSoftwareGl ? 44 : 64;
    const surfaceMesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1, 1, segmentsX, segmentsY)),
      surfaceMat
    );
    scene.add(surfaceMesh);

    // Overscan full-bleed mesh so 3D camera orbit NEVER exposes edges, while mapping
    // the central portrait at exact natural aspect ratio (518x740) with seamless edge extension
    const updateLayoutScale = (w: number, h: number) => {
      const containerAspect = w / h;
      const visH = 2 * cameraZ * Math.tan(THREE.MathUtils.degToRad(cameraFov * 0.5));
      const visW = visH * containerAspect;
      const overscan = 1.2;
      const meshW = visW * overscan;
      const meshH = visH * overscan;
      surfaceMesh.scale.set(meshW, meshH, 1);

      // Fit portrait cleanly to visible height (1.02x) so mind-map, robot & laptop are 100% visible
      const uvScaleY = overscan / 1.02;
      const uvScaleX = (meshW / (meshH * imageAspect)) * uvScaleY;
      surfaceMat.uniforms.uUvScale.value.set(uvScaleX, uvScaleY);
    };
    updateLayoutScale(width, height);

    // ------------------------------------------------------------------
    // 2. SUBTLE FOREGROUND 3D FLOATING HOLOGRAPHIC LIGHT MOTES
    // ------------------------------------------------------------------
    const particleCount = isSoftwareGl ? 90 : 160;
    const pPositions = new Float32Array(particleCount * 3);
    const pScales = new Float32Array(particleCount);
    const pPhases = new Float32Array(particleCount);
    const pTints = new Float32Array(particleCount * 3);

    let seed = 7319;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (rand() - 0.5) * 4.2;
      pPositions[i * 3 + 1] = (rand() - 0.5) * 3.4;
      pPositions[i * 3 + 2] = 0.35 + rand() * 1.25;

      pScales[i] = 0.45 + Math.pow(rand(), 2.4) * 1.6;
      pPhases[i] = rand() * Math.PI * 2;

      const pick = rand();
      if (pick < 0.55) {
        pTints[i * 3] = 1;
        pTints[i * 3 + 1] = 0;
        pTints[i * 3 + 2] = 0;
      } else if (pick < 0.8) {
        pTints[i * 3] = 0;
        pTints[i * 3 + 1] = 1;
        pTints[i * 3 + 2] = 0;
      } else {
        pTints[i * 3] = 0;
        pTints[i * 3 + 1] = 0;
        pTints[i * 3 + 2] = 1;
      }
    }

    const bokehGeo = trackGeo(new THREE.BufferGeometry());
    bokehGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    bokehGeo.setAttribute('aScale', new THREE.BufferAttribute(pScales, 1));
    bokehGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhases, 1));
    bokehGeo.setAttribute('aTint', new THREE.BufferAttribute(pTints, 3));

    const bokehMat = trackMat(
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: pixelRatio },
          uPrimary: { value: new THREE.Color(initial.primary) },
          uSecondary: { value: new THREE.Color(initial.secondary) },
          uWhite: { value: new THREE.Color(0xffffff) },
        },
        vertexShader: BOKEH_VERTEX_SHADER,
        fragmentShader: BOKEH_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const bokehPoints = new THREE.Points(bokehGeo, bokehMat);
    scene.add(bokehPoints);

    // ------------------------------------------------------------------
    // INTERACTION: SMOOTH 3D CAMERA ORBIT + MOUSE PARALLAX + DBLCLICK RESET
    // ------------------------------------------------------------------
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragYaw = 0;
    let dragPitch = 0;
    let pointerNormX = 0;
    let pointerNormY = 0;
    let smoothYaw = 0;
    let smoothPitch = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
      try {
        renderer.domElement.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNormX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointerNormY = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;

      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      dragYaw = THREE.MathUtils.clamp(dragYaw + dx * 0.0022, -0.17, 0.17);
      dragPitch = THREE.MathUtils.clamp(dragPitch + dy * 0.0018, -0.1, 0.1);
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if not captured
      }
    };

    const onPointerLeave = () => {
      if (!isDragging) {
        pointerNormX = 0;
        pointerNormY = 0;
      }
    };

    const onDoubleClick = () => {
      dragYaw = 0;
      dragPitch = 0;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('dblclick', onDoubleClick);

    const handleResize = () => {
      if (!mountRef.current) return;
      const dims = getDimensions();
      camera.aspect = dims.width / dims.height;
      camera.updateProjectionMatrix();
      renderer.setSize(dims.width, dims.height);
      updateLayoutScale(dims.width, dims.height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const targetPrimaryColor = new THREE.Color();
    const targetSecondaryColor = new THREE.Color();

    let disposed = false;
    let frameId = 0;
    const startTime = performance.now();
    let lastTime = startTime;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const elapsed = (now - startTime) * 0.001;
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      // Smoothly transition studio lighting theme
      const palette = THEME_PALETTES[themeRef.current];
      targetPrimaryColor.setHex(palette.primary);
      targetSecondaryColor.setHex(palette.secondary);

      const lerpAlpha = 1 - Math.exp(-6.0 * dt);
      surfaceMat.uniforms.uPrimaryColor.value.lerp(targetPrimaryColor, lerpAlpha);
      surfaceMat.uniforms.uSecondaryColor.value.lerp(targetSecondaryColor, lerpAlpha);
      surfaceMat.uniforms.uAccentStrength.value +=
        (palette.accentStrength - surfaceMat.uniforms.uAccentStrength.value) * lerpAlpha;

      bokehMat.uniforms.uPrimary.value.lerp(targetPrimaryColor, lerpAlpha);
      bokehMat.uniforms.uSecondary.value.lerp(targetSecondaryColor, lerpAlpha);

      const animTime = prefersReducedMotion ? 0 : elapsed;
      surfaceMat.uniforms.uTime.value = animTime;
      bokehMat.uniforms.uTime.value = animTime;

      // Organic subtle spatial orbit + mouse/drag 3D inspection
      const autoYaw = prefersReducedMotion ? 0 : Math.sin(animTime * 0.65) * 0.05;
      const autoPitch = prefersReducedMotion ? 0 : Math.cos(animTime * 0.48) * 0.025;

      const desiredYaw = THREE.MathUtils.clamp(
        dragYaw + pointerNormX * 0.095 + autoYaw,
        -0.19,
        0.19
      );
      const desiredPitch = THREE.MathUtils.clamp(
        dragPitch + pointerNormY * 0.055 + autoPitch,
        -0.11,
        0.11
      );

      const damp = 1 - Math.exp(-5.5 * dt);
      smoothYaw += (desiredYaw - smoothYaw) * damp;
      smoothPitch += (desiredPitch - smoothPitch) * damp;

      // Orbit the 3D camera smoothly around the sculpted depth surface
      camera.position.x = Math.sin(smoothYaw) * cameraZ;
      camera.position.y = -Math.sin(smoothPitch) * cameraZ;
      camera.position.z = Math.cos(smoothYaw) * Math.cos(smoothPitch) * cameraZ;
      camera.lookAt(0, 0, 0.14);

      // Pair real 3D camera orbit with fragment depth parallax for crisp 3D relief
      surfaceMat.uniforms.uParallax.value.set(smoothYaw * 0.11, -smoothPitch * 0.11);

      // Gentle drift of foreground holographic particles
      bokehPoints.position.x = -smoothYaw * 0.35;
      bokehPoints.position.y = smoothPitch * 0.35;

      renderer.render(scene, camera);

      if (!textureLoaded && heroTexture.image) {
        textureLoaded = true;
        setSceneReady(true);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    renderer.render(scene, camera);
    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('dblclick', onDoubleClick);

      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      data-testid="hero-3d-stage"
      data-scene-ready={sceneReady ? 'true' : 'false'}
      aria-label="Interactive 3D futuristic AI robot analyzing data with holographic interface. Move or drag cursor to inspect in 3D, double-click to reset."
      className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] select-none overflow-hidden"
    >
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
};
