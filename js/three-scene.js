/* ============================================================
   THREE.JS SCENES
   1) Ambient background — starfield, particles, fog, mouse parallax
   2) Showcase — orbiting project markers, camera follows mouse
   ============================================================ */
(function () {
  if (typeof THREE === "undefined") {
    console.warn("Three.js failed to load — skipping 3D scenes.");
    return;
  }

  const isLight = () => document.documentElement.getAttribute("data-theme") === "light";

  /* ---------------- Ambient background ---------------- */
  const bgCanvas = document.getElementById("bg-canvas");
  if (bgCanvas) {
    const renderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;

    scene.fog = new THREE.FogExp2(0x05070d, 0.035);

    // starfield
    const starCount = 900;
    const starGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40 - 5;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0x7df9ff, size: 0.045, transparent: true, opacity: 0.75 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // floating glowing lines (thin torus knots as ambient sci-fi ornaments)
    const ornaments = [];
    const ornamentGeo = new THREE.TorusGeometry(2.4, 0.008, 8, 100);
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0x00c8ff, transparent: true, opacity: 0.18 });
      const mesh = new THREE.Mesh(ornamentGeo, mat);
      mesh.position.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4, -4 - i * 2);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      mesh.scale.setScalar(1 + i * 0.6);
      scene.add(mesh);
      ornaments.push(mesh);
    }

    let mouseX = 0, mouseY = 0;
    window.addEventListener("mousemove", (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function updateColors() {
      const light = isLight();
      starMat.color.set(light ? 0x0090cc : 0x7df9ff);
      starMat.opacity = light ? 0.45 : 0.75;
      scene.fog.color.set(light ? 0xdce5ee : 0x05070d);
      ornaments.forEach((o) => o.material.color.set(light ? 0x0090cc : 0x00c8ff));
    }
    updateColors();
    window.addEventListener("themechange", updateColors);

    function animate() {
      requestAnimationFrame(animate);
      stars.rotation.y += 0.0006;
      stars.rotation.x += 0.0002;
      ornaments.forEach((o, i) => {
        o.rotation.z += 0.0009 * (i + 1);
        o.rotation.x += 0.0005;
      });
      camera.position.x += (mouseX * 1.2 - camera.position.x) * 0.03;
      camera.position.y += (-mouseY * 0.8 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, -5);
      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  /* ---------------- Project showcase orbit ---------------- */
  const showcaseCanvas = document.getElementById("showcase-canvas");
  if (showcaseCanvas) {
    const cfg = window.PORTFOLIO_CONFIG;
    const projects = (cfg && cfg.projects) || [];

    const renderer2 = new THREE.WebGLRenderer({ canvas: showcaseCanvas, alpha: true, antialias: true });
    renderer2.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene2 = new THREE.Scene();
    const camera2 = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera2.position.set(0, 0.6, 7);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene2.add(ambient);
    const point1 = new THREE.PointLight(0x00c8ff, 2.2, 20);
    point1.position.set(3, 3, 4);
    scene2.add(point1);
    const point2 = new THREE.PointLight(0x7df9ff, 1.4, 20);
    point2.position.set(-3, -2, 3);
    scene2.add(point2);

    const group = new THREE.Group();
    scene2.add(group);

    const count = Math.max(projects.length, 6);
    const nodes = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.6;
      const geo = new THREE.IcosahedronGeometry(0.34, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x0d1b2a,
        metalness: 0.85,
        roughness: 0.25,
        emissive: 0x00495e,
        emissiveIntensity: 0.4,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(Math.cos(angle) * radius, Math.sin(angle * 1.3) * 0.6, Math.sin(angle) * radius);
      group.add(mesh);
      nodes.push({ mesh, angle, radius, speed: 0.15 + Math.random() * 0.08 });
    }

    // central core
    const coreGeo = new THREE.TorusKnotGeometry(0.55, 0.07, 120, 16);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x00c8ff, metalness: 0.9, roughness: 0.15, emissive: 0x00c8ff, emissiveIntensity: 0.25,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene2.add(core);

    function updateColors2() {
      const light = isLight();
      coreMat.emissiveIntensity = light ? 0.15 : 0.25;
      point1.intensity = light ? 1.4 : 2.2;
    }
    updateColors2();
    window.addEventListener("themechange", updateColors2);

    let mx = 0, my = 0;
    showcaseCanvas.addEventListener("mousemove", (e) => {
      const rect = showcaseCanvas.getBoundingClientRect();
      mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      my = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    function resize2() {
      const rect = showcaseCanvas.parentElement.getBoundingClientRect();
      renderer2.setSize(rect.width, rect.height);
      camera2.aspect = rect.width / rect.height;
      camera2.updateProjectionMatrix();
    }
    resize2();
    window.addEventListener("resize", resize2);

    const clock = new THREE.Clock();
    function animate2() {
      requestAnimationFrame(animate2);
      const t = clock.getElapsedTime();
      nodes.forEach((n) => {
        const a = n.angle + t * n.speed;
        n.mesh.position.x = Math.cos(a) * n.radius;
        n.mesh.position.z = Math.sin(a) * n.radius;
        n.mesh.position.y = Math.sin(a * 1.3) * 0.6;
        n.mesh.rotation.x += 0.01;
        n.mesh.rotation.y += 0.008;
      });
      core.rotation.y += 0.004;
      core.rotation.x += 0.002;
      camera2.position.x += (mx * 1.6 - camera2.position.x) * 0.04;
      camera2.position.y += (0.6 - my * 1.0 - camera2.position.y) * 0.04;
      camera2.lookAt(0, 0, 0);
      renderer2.render(scene2, camera2);
    }
    animate2();
  }
})();
