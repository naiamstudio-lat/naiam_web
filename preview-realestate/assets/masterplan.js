import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';
import { GLTFLoader } from 'three/addons/GLTFLoader.js';

/* LUMINA interactive 3D masterplan.
   Geometry + dusk lighting baked in Blender (Cycles lightmaps) and exported
   as GLB; Three.js keeps orbit, pins, views, day/dusk/night grading and
   tappable tower floors. Baked dusk is the base look: Day/Night re-grade
   sky, fog, exposure tint and emissive intensity. */
const section = document.getElementById('masterplan');
const wrap = document.getElementById('mapWrap');
const canvas = document.getElementById('mapGl');
const pinLayer = document.getElementById('mapPins');
const card = document.getElementById('mapCard');
let started = false, visible = false;

/* Blender scene coords -> Three: x same, y = height, z = -y_blender.
   Tower centre z=-34, pool (10,-8), marina z=+29. */
const AMENITIES = {
  penthouse: { label:'Penthouse', color:'#a78bfa', pos:new THREE.Vector3(0,58,-34),
    cam:[32,63,4], tgt:[0,51,-34], title:'The Lumina Penthouse',
    body:'Two storeys crowning the tower, private pool terrace and the whole coastline as your garden.',
    meta:'4 BED · 312 m² · FLOORS 13–14' },
  gym: { label:'Gym', color:'#2ee6a8', pos:new THREE.Vector3(-14,7,-15),
    cam:[-38,17,24], tgt:[-8,5,-18], title:'Wellness & Gym',
    body:'Double-height fitness studio in the podium, opening onto the residents terrace.',
    meta:'PODIUM LEVEL · SEA-FACING' },
  pool: { label:'Pool', color:'#2ee6a8', pos:new THREE.Vector3(10,4.5,-8),
    cam:[38,19,32], tgt:[10,2,-8], title:'Infinity Pool',
    body:'A 25-metre edge of water merging with the marina horizon, cabanas and a shaded deck.',
    meta:'25 M · DECK LEVEL · MARINA VIEW' },
  marina: { label:'Marina', color:'#a78bfa', pos:new THREE.Vector3(36,6,29),
    cam:[66,23,74], tgt:[34,3,28], title:'Private Marina',
    body:'Berths at your doorstep. Step off the deck and onto the water in under a minute.',
    meta:'PRIVATE BERTHS · BOARDWALK' }
};
const VIEWS = {
  aerial:  { cam:[80,50,112], tgt:[0,10,-10] },
  entrance:{ cam:[-4,3.5,42], tgt:[0,20,-34] },
  pool:    { cam:[38,19,32],  tgt:[10,2,-8] },
  sunset:  { cam:[-72,15,60], tgt:[8,22,-24] }
};
/* baked dusk base; modes re-grade tint / sky / fog / emissive */
const MODES = {
  day:   { sky:0x9fc7e8, fog:0xbcd6ea, tint:[1.22,1.20,1.16], emit:0.18, water:0x1b6f8e, pool:0x1fb6cc },
  dusk:  { sky:0x2e2450, fog:0x46355e, tint:[1,1,1],           emit:0.85,  water:0x14425e, pool:0x12a8bf },
  night: { sky:0x070d24, fog:0x0a1230, tint:[0.42,0.50,0.74], emit:1.9,  water:0x0a2a44, pool:0x0d7d99 }
};

function init(){
  if(started) return; started = true;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias:true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(MODES.dusk.sky);
  scene.fog = new THREE.Fog(MODES.dusk.fog, 105, 350);
  const camera = new THREE.PerspectiveCamera(46, 1, .1, 900);
  camera.position.set(...VIEWS.aerial.cam);

  const controls = new OrbitControls(camera, canvas);
  controls.target.set(...VIEWS.aerial.tgt);
  if(wrap.clientWidth && wrap.clientWidth < wrap.clientHeight){
    /* portrait phones: pull back so pool + marina pins stay in frame */
    camera.position.sub(controls.target).multiplyScalar(1.55).add(controls.target);
  }
  controls.enableDamping = true; controls.dampingFactor = .06;
  controls.minDistance = 18; controls.maxDistance = 210;
  controls.maxPolarAngle = Math.PI * .495;
  controls.enablePan = true; controls.panSpeed = .6;

  /* loading indicator */
  const loader = document.createElement('div');
  loader.className = 'map-loading';
  loader.innerHTML = '<span>Loading the masterplan</span><div class="bar"><i></i></div>';
  wrap.appendChild(loader);
  const barFill = loader.querySelector('i');

  /* dynamic sea (not baked) */
  const waterMat = new THREE.ShaderMaterial({
    uniforms:{ uTime:{value:0}, uColor:{value:new THREE.Color(MODES.dusk.water)},
               uGlow:{value:new THREE.Color(0x2ee6a8)} },
    vertexShader:`varying vec2 vUv; varying float vW; uniform float uTime;
      void main(){ vUv=uv; vec3 p=position;
        vW = sin(p.x*.14+uTime*1.1)*.5 + cos(p.y*.17+uTime*.8)*.5;
        p.z += vW*.30;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader:`varying vec2 vUv; varying float vW;
      uniform vec3 uColor; uniform vec3 uGlow;
      void main(){ float sparkle = smoothstep(.72,1.,vW)*.32;
        vec3 c = uColor + uGlow*sparkle;
        gl_FragColor = vec4(c, .97); }`,
    transparent:true
  });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(760,760,80,80), waterMat);
  water.rotation.x = -Math.PI/2; water.position.y = -.28;
  scene.add(water);

  /* dynamic pool surface over the baked basin */
  const poolMat = new THREE.MeshBasicMaterial({ color:MODES.dusk.pool, transparent:true, opacity:.88 });
  const poolWater = new THREE.Mesh(new THREE.BoxGeometry(37,.18,12.5), poolMat);
  poolWater.position.set(10, 1.42, -8);
  scene.add(poolWater);

  /* floor highlight */
  const highlight = new THREE.Mesh(new THREE.BoxGeometry(33.6, 3.0, 21.6),
    new THREE.MeshBasicMaterial({ color:0x2ee6a8, transparent:true, opacity:.30, depthWrite:false }));
  highlight.position.set(0,-60,-34); scene.add(highlight);

  /* baked GLB */
  const bakedMats = [], emitMats = [];
  let towerMesh = null;
  /* GLB ships in 3 parts (repo upload size limits); reassemble client-side */
  const partUrls = [1,2,3].map(i => `assets/lumina-masterplan.glb.part${i}`);
  let loadedBytes = 0;
  Promise.all(partUrls.map(u => fetch(u).then(r => {
      if(!r.ok) throw new Error(u + ' ' + r.status);
      return r.arrayBuffer().then(b => {
        loadedBytes += b.byteLength;
        barFill.style.width = `${Math.min(96, Math.round(loadedBytes/5538748*100))}%`;
        return b;
      });
    })))
    .then(parts => {
      const total = parts.reduce((s,p) => s + p.byteLength, 0);
      const buf = new Uint8Array(total); let off = 0;
      for(const p of parts){ buf.set(new Uint8Array(p), off); off += p.byteLength; }
      new GLTFLoader().parse(buf.buffer, '', onGltf, onGltfError);
    })
    .catch(onGltfError);
  function onGltfError(err){
    loader.querySelector('span').textContent = 'The 3D masterplan could not load.';
  }
  function onGltf(gltf){
      gltf.scene.traverse(o => {
        if(!o.isMesh) return;
        if(o.name === 'lumina_tower') towerMesh = o;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        o.material = mats.map(m => {
          const basic = new THREE.MeshBasicMaterial({
            map: m.map || null,
            transparent: !!m.transparent,
            opacity: m.opacity !== undefined ? m.opacity : 1,
            side: /palm leaf/.test(m.name) ? THREE.DoubleSide : THREE.FrontSide
          });
          basic.name = m.name;
          if(m.map){ m.map.anisotropy = 4; }
          (/^EMIT /.test(m.name) ? emitMats : bakedMats).push(basic);
          return basic;
        });
        if(o.material.length === 1) o.material = o.material[0];
      });
      scene.add(gltf.scene);
      setMode(currentMode);
      loader.classList.add('done');
      setTimeout(() => loader.remove(), 700);
  }

  /* pins (HTML overlay) */
  const pinEls = {};
  for(const [key,a] of Object.entries(AMENITIES)){
    const b = document.createElement('button');
    b.className = 'map-pin'; b.dataset.pin = key;
    b.style.setProperty('--pin', a.color);
    b.innerHTML = `<span class="dot"></span><span class="lbl">${a.label}</span>`;
    b.setAttribute('aria-label', `Fly to ${a.label}`);
    b.onclick = () => selectAmenity(key);
    pinLayer.appendChild(b); pinEls[key] = b;
  }

  /* camera fly-to */
  let fly = null;
  function flyTo(cam, tgt){
    fly = { t:0, fromC:camera.position.clone(), toC:new THREE.Vector3(...cam),
            fromT:controls.target.clone(), toT:new THREE.Vector3(...tgt) };
  }
  controls.addEventListener('start', () => fly = null);

  function showCard(title, body, meta){
    card.querySelector('h3').textContent = title;
    card.querySelector('p').textContent = body;
    card.querySelector('.meta').textContent = meta;
    card.classList.add('show');
  }
  function selectAmenity(key){
    const a = AMENITIES[key];
    document.querySelectorAll('.map-pin').forEach(p=>p.classList.toggle('on', p.dataset.pin===key));
    highlight.position.y = -60;
    flyTo(a.cam, a.tgt);
    showCard(a.title, a.body, a.meta);
  }
  card.querySelector('.close').onclick = () => {
    card.classList.remove('show');
    document.querySelectorAll('.map-pin').forEach(p=>p.classList.remove('on'));
    highlight.position.y = -60;
  };

  /* view + mode buttons */
  document.querySelectorAll('[data-view]').forEach(b=>{
    b.onclick = () => {
      document.querySelectorAll('[data-view]').forEach(x=>x.classList.toggle('on', x===b));
      const v = VIEWS[b.dataset.view]; flyTo(v.cam, v.tgt);
      if(b.dataset.view === 'sunset') setMode('dusk');
    };
  });
  let currentMode = 'dusk';
  function setMode(name){
    currentMode = name;
    const m = MODES[name];
    document.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('on', x.dataset.mode===name));
    scene.background.set(m.sky); scene.fog.color.set(m.fog);
    for(const mat of bakedMats) mat.color.setRGB(...m.tint);
    const e = m.emit;
    for(const mat of emitMats) mat.color.setRGB(e, e, e);
    waterMat.uniforms.uColor.value.set(m.water);
    poolMat.color.set(m.pool);
  }
  document.querySelectorAll('[data-mode]').forEach(b=> b.onclick = () => setMode(b.dataset.mode));
  setMode('dusk');

  /* floor picking on the baked tower mesh: height -> floor */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let downAt = null;
  canvas.addEventListener('pointerdown', e => downAt = [e.clientX, e.clientY]);
  canvas.addEventListener('pointerup', e => {
    if(!downAt || Math.hypot(e.clientX-downAt[0], e.clientY-downAt[1]) > 6) return;
    if(!towerMesh) return;
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX-r.left)/r.width)*2-1, -((e.clientY-r.top)/r.height)*2+1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObject(towerMesh)[0];
    if(!hit) return;
    const y = hit.point.y;
    if(y < 7.6 || y > 55.4) return;
    const f = Math.min(14, Math.max(1, Math.floor((y - 7.9) / 3.25) + 1));
    highlight.position.y = 9.5 + (f-1)*3.25;
    const info = f>=13 ? ['The Lumina Penthouse','Duplex crowning the tower with a private pool terrace.','4 BED · 312 m² · PRICE ON REQUEST']
      : f>=8 ? ['The Horizon Suite','Corner living and a master suite facing the open sea.','3 BED · 164 m² · PRICE ON REQUEST']
      : f>=4 ? ['The Marina Residence','Open living wrapped in glass, morning light over the marina.','2 BED · 118 m² · PRICE ON REQUEST']
      : ['Amenities & Lobby','Double-height lobby, residents lounge and wellness studio.','PODIUM · FLOORS 1–3'];
    document.querySelectorAll('.map-pin').forEach(p=>p.classList.remove('on'));
    showCard(`Floor ${f} · ${info[0]}`, info[1], info[2]);
  });

  /* resize + render loop (paused offscreen) */
  function resize(){
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if(!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w/h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(wrap); resize();

  const clock = new THREE.Clock();
  const v = new THREE.Vector3();
  function tick(){
    requestAnimationFrame(tick);
    if(!visible) return;
    const t = clock.getElapsedTime();
    waterMat.uniforms.uTime.value = t;
    poolWater.position.y = 1.42 + Math.sin(t*1.6)*.03;
    if(fly){
      fly.t = Math.min(1, fly.t + .011);
      const e = 1 - Math.pow(1-fly.t, 3);
      camera.position.lerpVectors(fly.fromC, fly.toC, e);
      controls.target.lerpVectors(fly.fromT, fly.toT, e);
      if(fly.t >= 1) fly = null;
    }
    controls.update();
    renderer.render(scene, camera);
    /* project pins */
    const w = wrap.clientWidth, h = wrap.clientHeight;
    for(const [key,a] of Object.entries(AMENITIES)){
      v.copy(a.pos).project(camera);
      const el = pinEls[key];
      if(v.z > 1 || v.x < -1.05 || v.x > 1.05 || v.y < -1.05 || v.y > 1.05){
        el.style.opacity = '0'; el.style.pointerEvents = 'none'; continue;
      }
      el.style.opacity = '1'; el.style.pointerEvents = 'auto';
      el.style.transform = `translate(${((v.x*.5+.5)*w)|0}px, ${((-v.y*.5+.5)*h)|0}px) translate(-50%,-100%)`;
    }
  }
  tick();
}

/* lazy init + visibility + dock handling */
const dock = document.querySelector('.dock');
const chapters = document.getElementById('chapters');
new IntersectionObserver(entries => {
  for(const e of entries){
    if(e.isIntersecting){ init(); visible = true; }
    else visible = false;
    const hide = e.isIntersecting && e.intersectionRatio > .35;
    dock.classList.toggle('dock-hide', hide);
    if(chapters) chapters.classList.toggle('dock-hide', hide);
  }
}, { threshold:[0,.35,.6], rootMargin:'240px 0px' }).observe(section);
