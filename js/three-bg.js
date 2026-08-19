(() => {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmallScreen = window.innerWidth < 768;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 55;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // ---- Particle field ----
  const PARTICLE_COUNT = isSmallScreen ? 900 : 2400;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);

  const palette = [
    new THREE.Color(0x8b5cf6), // primary
    new THREE.Color(0x06b6d4), // secondary
    new THREE.Color(0xec4899), // accent
  ];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 140;
    positions[i3 + 1] = (Math.random() - 0.5) * 140;
    positions[i3 + 2] = (Math.random() - 0.5) * 100;

    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i3] = c.r;
    colors[i3 + 1] = c.g;
    colors[i3 + 2] = c.b;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.55,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // ---- Connecting wire lines (subtle geometric accent) ----
  const lineGeo = new THREE.IcosahedronGeometry(26, 1);
  const lineMat = new THREE.MeshBasicMaterial({
    color: 0x8b5cf6,
    wireframe: true,
    transparent: true,
    opacity: 0.06,
  });
  const wireMesh = new THREE.Mesh(lineGeo, lineMat);
  wireMesh.position.set(18, -6, -20);
  scene.add(wireMesh);

  const lineGeo2 = new THREE.TorusGeometry(14, 0.4, 8, 60);
  const lineMat2 = new THREE.MeshBasicMaterial({
    color: 0x06b6d4,
    wireframe: true,
    transparent: true,
    opacity: 0.08,
  });
  const torus = new THREE.Mesh(lineGeo2, lineMat2);
  torus.position.set(-20, 10, -15);
  torus.rotation.x = Math.PI / 3;
  scene.add(torus);

  // ---- Mouse parallax ----
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener(
    "touchmove",
    (e) => {
      if (!e.touches || !e.touches[0]) return;
      mouseX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  // ---- Resize ----
  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener("resize", onResize);

  // ---- Pause when tab hidden ----
  let isVisible = true;
  document.addEventListener("visibilitychange", () => {
    isVisible = document.visibilityState === "visible";
  });

  // ---- Animate ----
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;

    const elapsed = clock.getElapsedTime();

    targetX += (mouseX - targetX) * 0.04;
    targetY += (mouseY - targetY) * 0.04;

    if (!prefersReducedMotion) {
      particles.rotation.y = elapsed * 0.03 + targetX * 0.15;
      particles.rotation.x = elapsed * 0.015 + targetY * 0.1;
      wireMesh.rotation.y = elapsed * 0.05;
      wireMesh.rotation.x = elapsed * 0.03;
      torus.rotation.z = elapsed * 0.04;
    }

    camera.position.x += (targetX * 4 - camera.position.x) * 0.03;
    camera.position.y += (-targetY * 4 - camera.position.y) * 0.03;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  animate();
})();
