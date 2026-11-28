(() => {
  const host = document.querySelector('.brain-model');
  const canvas = document.querySelector('.brain-canvas');
  const narrative = document.querySelector('.research-narrative');
  if (!host || !canvas || !narrative || !window.THREE || !window.BRAIN_ATLAS_BASE64) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.physicallyCorrectLights = true;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 100);
  camera.position.set(0, 0.08, 4.6);

  scene.add(new THREE.HemisphereLight(0xfff8ef, 0x789a91, 2.15));
  const key = new THREE.DirectionalLight(0xffead9, 4.2);
  key.position.set(-3.5, 4.5, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xbadfd4, 3.4);
  rim.position.set(4, 1.5, -4);
  scene.add(rim);
  const fill = new THREE.PointLight(0xff8b5e, 2.1, 9);
  fill.position.set(-2.2, -1.2, 3.2);
  scene.add(fill);

  const specimen = new THREE.Group();
  scene.add(specimen);
  let activeRegion = narrative.dataset.active || 'frontal';
  let ready = false;

  const neutral = new THREE.Color('#cfd7d8');
  const activeColors = {
    frontal: new THREE.Color('#d93608'),
    parietal: new THREE.Color('#287444'),
    temporal: new THREE.Color('#c77d04'),
    limbic: new THREE.Color('#a91f59')
  };
  const regionMeshes = new Map();

  const createMaterial = () => new THREE.MeshPhysicalMaterial({
    color: neutral.clone(),
    emissive: new THREE.Color('#27312f'),
    emissiveIntensity: 0.035,
    roughness: 0.18,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.14,
    transmission: 0.42,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const regionsFor = region => {
    if (region === 'limbic') return ['hippocampus', 'amygdala'];
    if (region === 'frontal') return ['frontal-lobe', 'prefrontal-cortex'];
    return [region + '-lobe'];
  };

  function applyRegion(region) {
    activeRegion = region;
    regionMeshes.forEach((mesh, name) => {
      const isActive = regionsFor(region).includes(name);
      const internalView = region === 'limbic';
      mesh.material.color.copy(isActive ? activeColors[region] : neutral);
      mesh.material.emissive.copy(isActive ? activeColors[region] : new THREE.Color('#27312f'));
      mesh.material.emissiveIntensity = isActive ? 0.24 : 0.03;
      mesh.material.opacity = isActive ? 1 : (internalView && name.includes('-lobe') ? 0.13 : 0.27);
      mesh.material.transmission = isActive ? 0 : (internalView ? 0.55 : 0.42);
      mesh.material.roughness = isActive ? 0.12 : 0.2;
      mesh.material.depthWrite = isActive;
      mesh.material.needsUpdate = true;
    });
  }

  function decodeModel(encoded) {
    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return bytes.buffer;
  }

  new THREE.GLTFLoader().parse(decodeModel(window.BRAIN_ATLAS_BASE64), '', gltf => {
    gltf.scene.traverse(object => {
      if (!object.isMesh) return;
      const name = (object.name || '').toLowerCase();
      if (name === 'unified-cortex' || name.startsWith('hit-proxy--')) {
        object.visible = false;
        return;
      }
      object.material = createMaterial();
      object.castShadow = false;
      object.receiveShadow = false;
      regionMeshes.set(name, object);
    });

    const bounds = new THREE.Box3().setFromObject(gltf.scene);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 2.38 / Math.max(size.x, size.y, size.z);
    gltf.scene.scale.setScalar(scale);
    gltf.scene.position.copy(center).multiplyScalar(-scale);
    gltf.scene.rotation.set(-0.08, -0.42, 0.08);
    specimen.add(gltf.scene);
    applyRegion(activeRegion);
    ready = true;
    host.classList.add('is-ready');
  }, error => {
    console.error('The 3D brain model could not be loaded.', error);
    host.classList.add('load-failed');
  });

  new MutationObserver(() => applyRegion(narrative.dataset.active || 'frontal'))
    .observe(narrative, { attributes: true, attributeFilter: ['data-active'] });

  function resize() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  const clock = new THREE.Clock();
  function render() {
    const elapsed = clock.getElapsedTime();
    if (ready && !reducedMotion.matches) {
      specimen.rotation.y = elapsed * 0.24;
      specimen.rotation.x = Math.sin(elapsed * 0.48) * 0.055;
      specimen.position.y = Math.sin(elapsed * 0.72) * 0.075;
      specimen.position.x = Math.cos(elapsed * 0.41) * 0.025;
    }
    renderer.render(scene, camera);
    requestAnimationFrame(render);
  }

  new ResizeObserver(resize).observe(host);
  resize();
  render();
})();
