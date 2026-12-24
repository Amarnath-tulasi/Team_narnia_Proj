import * as THREE from 'three';

// Deterministic pseudo-random helper so procedural terrain looks organic and consistent
function hash(x, y, z = 0) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * Generates an organic jagged floating island underside mesh geometry
 * with flat sculpted plateau top and craggy rocky underside.
 */
export function createFloatingIslandGeometry(radius = 1.6, height = 2.0, radialSegs = 28, seed = 1) {
  const geo = new THREE.ConeGeometry(radius, height, radialSegs, 8, false);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Normalized depth from top (1) to bottom tip (0)
    const t = (y + height * 0.5) / height;
    const angle = Math.atan2(z, x);

    const n1 = Math.sin(angle * 3 + seed * 1.7) * 0.14;
    const n2 = Math.cos(angle * 7 - seed * 2.3 + y * 2.1) * 0.08;
    const n3 = (hash(x * 2.1, y * 2.3, seed) - 0.5) * 0.12;

    if (t < 0.98) {
      // Taper inward steeply like fantasy floating rock spires
      const cragScale = 1 + n1 + n2 + n3 * (1 - t * 0.4);
      const profile = Math.pow(t, 0.62);
      const origR = Math.hypot(x, z);
      if (origR > 0.001) {
        const targetR = (radius * profile) * cragScale;
        x = (x / origR) * targetR;
        z = (z / origR) * targetR;
      }
      y += (hash(x, z, seed * 3) - 0.5) * 0.16 * (1 - t);
    } else {
      // Subtle undulating terrain rim on top plateau
      y += Math.sin(angle * 4 + seed) * 0.04;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.rotateX(Math.PI); // Flip tip downward
  geo.computeVertexNormals();
  return geo;
}

/**
 * Custom GLSL swirling dimensional vortex portal shader.
 */
export function createPortalVortexMaterial(colorInner = '#f5d0fe', colorMid = '#9333ea', colorOuter = '#38bdf8') {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
      uColorInner: { value: new THREE.Color(colorInner) },
      uColorMid: { value: new THREE.Color(colorMid) },
      uColorOuter: { value: new THREE.Color(colorOuter) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uColorInner;
      uniform vec3 uColorMid;
      uniform vec3 uColorOuter;
      varying vec2 vUv;

      float noise(vec2 p) {
        return sin(p.x * 6.0 + sin(p.y * 5.0 + uTime * 1.4)) * 0.5 + 0.5;
      }

      void main() {
        vec2 centered = vUv * 2.0 - 1.0;
        float r = length(centered);
        float angle = atan(centered.y, centered.x);

        // Multi-arm swirling galaxy vortex
        float spiral1 = sin(angle * 5.0 - r * 14.0 + uTime * 2.6);
        float spiral2 = sin(angle * 3.0 + r * 9.0 - uTime * 1.8);
        float swirl = smoothstep(-0.2, 0.95, spiral1 * 0.65 + spiral2 * 0.45);

        // Luminous rim + bright singularity core
        float core = exp(-r * 3.8);
        float ring = smoothstep(0.62, 0.84, r) * smoothstep(1.0, 0.82, r);
        float mask = smoothstep(1.02, 0.58, r);
        float energy = (swirl * 0.72 + ring * 1.4 + core * 1.8) * mask;

        vec3 col = mix(uColorOuter, uColorMid, smoothstep(0.92, 0.35, r));
        col = mix(col, uColorInner, clamp(core * 1.4 + swirl * 0.35, 0.0, 1.0));
        col *= (0.75 + 0.35 * noise(centered * 3.0)) * uIntensity;

        float alpha = clamp(energy * 0.92, 0.0, 0.98);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * Custom GLSL animated cascading waterfall shader for floating castle islands.
 */
export function createWaterfallMaterial(colorTop = '#c4b5fd', colorBottom = '#38bdf8') {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uColorTop: { value: new THREE.Color(colorTop) },
      uColorBottom: { value: new THREE.Color(colorBottom) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColorTop;
      uniform vec3 uColorBottom;
      varying vec2 vUv;

      void main() {
        float flow1 = sin((vUv.y * 20.0 + uTime * 4.2) + sin(vUv.x * 16.0) * 1.2) * 0.5 + 0.5;
        float flow2 = sin((vUv.y * 34.0 + uTime * 6.5) + vUv.x * 24.0) * 0.5 + 0.5;
        float streak = mix(flow1, flow2, 0.45);
        float edgeFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
        float topFade = smoothstep(1.0, 0.88, vUv.y);
        float botFade = smoothstep(0.0, 0.36, vUv.y);

        vec3 col = mix(uColorBottom, uColorTop, vUv.y);
        col += vec3(0.35, 0.35, 0.55) * pow(streak, 3.0);

        float alpha = (0.35 + streak * 0.55) * edgeFade * topFade * botFade;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * Custom GLSL luminous moon surface with procedural craters and lilac atmospheric rim.
 */
export function createMoonMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColorLight: { value: new THREE.Color('#f4ebff') },
      uColorMid: { value: new THREE.Color('#c8a8f0') },
      uColorDark: { value: new THREE.Color('#5a3d8c') },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vPos;
      varying vec2 vUv;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPos = position;
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColorLight;
      uniform vec3 uColorMid;
      uniform vec3 uColorDark;
      varying vec3 vNormal;
      varying vec3 vPos;
      varying vec2 vUv;

      float fbm(vec3 p) {
        float v = 0.0;
        v += sin(p.x * 2.1 + sin(p.y * 1.9)) * 0.5;
        v += cos(p.y * 3.7 - sin(p.z * 2.9)) * 0.28;
        v += sin(p.z * 6.5 + p.x * 4.2) * 0.14;
        v += cos(p.x * 11.0 + p.y * 9.0) * 0.08;
        return v * 0.5 + 0.5;
      }

      void main() {
        float craters = fbm(vPos * 0.9);
        float fine = fbm(vPos * 2.6);
        float shade = smoothstep(0.18, 0.85, craters * 0.72 + fine * 0.28);

        // Soft top-left celestial lighting + glowing limb
        vec3 lightDir = normalize(vec3(-0.35, 0.45, 0.82));
        float ndl = max(dot(vNormal, lightDir), 0.15);
        float rim = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 2.8);

        vec3 col = mix(uColorDark, uColorMid, shade);
        col = mix(col, uColorLight, pow(shade, 1.8) * ndl);
        col += vec3(0.55, 0.35, 0.95) * rim * 0.7;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/**
 * Custom GLSL deep cosmic nebula sky dome.
 */
export function createCosmicSkyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = normalize(wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;

      float swirlNoise(vec3 p) {
        return sin(p.x * 3.1 + sin(p.y * 2.6 + uTime * 0.05)) *
               cos(p.z * 2.7 - sin(p.x * 2.1 - uTime * 0.04));
      }

      void main() {
        float h = clamp(vWorldPos.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 deepNavy = vec3(0.031, 0.039, 0.094);
        vec3 indigo = vec3(0.068, 0.055, 0.195);
        vec3 violetNeb = vec3(0.24, 0.10, 0.42);
        vec3 magentaMist = vec3(0.35, 0.11, 0.38);

        float neb = smoothstep(-0.2, 0.75, swirlNoise(vWorldPos * 2.4));
        float band = exp(-pow((vWorldPos.y + 0.08 - vWorldPos.x * 0.18) * 3.2, 2.0));

        vec3 col = mix(deepNavy, indigo, smoothstep(0.0, 0.7, h));
        col += violetNeb * neb * band * 0.65;
        col += magentaMist * pow(neb, 2.0) * smoothstep(-0.3, 0.5, vWorldPos.x) * 0.25;

        // Keep left side darker for razor-sharp headline readability
        float leftDarken = smoothstep(-0.65, 0.2, vWorldPos.x);
        col = mix(deepNavy * 0.92, col, 0.45 + 0.55 * leftDarken);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/**
 * Custom GLSL soft glowing planetary halo / atmosphere shader.
 */
export function createGlowHaloMaterial(color = '#a855f7', opacity = 0.38, power = 2.6) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
      uPower: { value: power },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uPower;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        float rim = max(dot(normalize(vNormal), normalize(vViewPos)), 0.0);
        float intensity = pow(rim, uPower) * uOpacity;
        gl_FragColor = vec4(uColor, intensity);
      }
    `,
  });
}
