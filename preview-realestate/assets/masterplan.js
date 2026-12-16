import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';

/* LUMINA interactive 3D masterplan — original geometry, lazy-initialised. */
const section = document.getElementById('masterplan');
const wrap = document.getElementById('mapWrap');
const canvas = document.getElementById('mapGl');
const pinLayer = document.getElementById('mapPins');
const card = document.getElementById('mapCard');
let started = false, visible = false;

const AMENITIES = {
  penthouse: { label:'Penthouse', color:'#a78bfa', pos:new THREE.Vector3(0,46,-8),
    cam:[26,52,26], tgt:[0,42,-8], title:'The Lumina Penthouse',
    body:'Two storeys crowning the tower, private pool terrace and the whole coastline as your garden.',
    meta:'4 BED · 312 m² · FLOORS 13–14' },
  gym: { label:'Gym', color:'#2ee6a8', pos:new THREE.Vector3(-13,10,2),
    cam:[-34,20,30], tgt:[-10,8,0], title:'Wellness & Gym',
    body:'Double-height fitness studio in the podium, opening onto the residents terrace.',
    meta:'PODIUM LEVEL · SEA-FACING' },
  pool: { label:'Pool', color:'#2ee6a8', pos:new THREE.Vector3(15,6,12),
    cam:[34,18,44], tgt:[13,4,10], title:'Infinity Pool',
    body:'A 25-metre edge of water merging with the marina horizon, cabanas and a shaded deck.',
    meta:'25 M · DECK LEVEL · MARINA VIEW' },
  marina: { label:'Marina', color:'#a78bfa', pos:new THREE.Vector3(38,5,30),
    cam:[62,24,66], tgt:[34,3,26], title:'Private Marina',
    body:'Berths at your doorstep. Step off the deck and onto the water in under a minute.',
    meta:'PRIVATE BERTHS · BOARDWALK' }
};
const VIEWS = {
  aerial:  { cam:[76,54,96],  tgt:[4,12,0] },
  entrance:{ cam:[-6,4,58],   tgt:[0,16,-8] },
  pool:    { cam:[34,18,44],  tgt:[13,4,10] },
  sunset:  { cam:[-64,16,52], tgt:[6,20,-6] }
};
const MODES = {
  day:   { sky:0x9fc7e8, fog:0xbcd6ea, sun:0xfff2dd, sunI:2.6, sunPos:[60,80,30],  hemi:0.95, win:0.12, water:0x1b6f8e },
  dusk:  { sky:0x2a2a52, fog:0x4a3a5e, sun:0xffa25e, sunI:2.0, sunPos:[-70,22,18], hemi:0.5,  win:0.55, water:0x14425e },
  night: { sky:0x070d24, fog:0x0a1230, sun:0x8fb4ff, sunI:0.55,sunPos:[-40,60,-30],hemi:0.28, win:1.7,  water:0x0a2a44 }
};

function facadeTexture(warm){
  const c = document.createElement('canvas'); c.width = 512; c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#141a24'; x.fillRect(0,0,512,64);
  for(let col=0;col<10;col++){
    const lit = Math.random() > 0.62;
    x.fillStyle = warm && lit ? `rgba(255,${190+Math.random()*40|0},125,.95)` : 'rgba(105,145,180,.6)';
    x.fillRect(10+col*51, 12, 36, 40);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function init(){
  if(started) return; started = true;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias:true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(MODES.dusk.sky);
  scene.fog = new THREE.Fog(MODES.dusk.fog, 130, 360);
  const camera = new THREE.PerspectiveCamera(46, 1, .1, 900);
  camera.position.set(...VIEWS.aerial.cam);

  const controls = new OrbitControls(camera, canvas);
  controls.target.set(...VIEWS.aerial.tgt);
  controls.enableDamping = true; controls.dampingFactor = .06;
  controls.minDistance = 22; controls.maxDistance = 190;
  controls.maxPolarAngle = Math.PI * .495;
  controls.enablePan = true; controls.panSpeed = .6;

  const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x2a2018, .5);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffa25e, 2);
  sun.position.set(-70,22,18); sun.castShadow = true;
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.camera.left=-90; sun.shadow.camera.right=90;
  sun.shadow.camera.top=90; sun.shadow.camera.bottom=-90;
  scene.add(sun);

  const mat = (color, opts={}) => new THREE.MeshStandardMaterial({ color, roughness:.85, metalness:.05, ...opts });
  const box = (w,h,d,m,x=0,y=0,z=0,parent=scene) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), m);
    mesh.position.set(x,y,z); mesh.castShadow = true; mesh.receiveShadow = true;
    parent.add(mesh); return mesh;
  };

  /* water */
  const waterMat = new THREE.ShaderMaterial({
    uniforms:{ uTime:{value:0}, uColor:{value:new THREE.Color(MODES.dusk.water)},
               uGlow:{value:new THREE.Color(0x2ee6a8)} },
    vertexShader:`varying vec2 vUv; varying float vW; uniform float uTime;
      void main(){ vUv=uv; vec3 p=position;
        vW = sin(p.x*.14+uTime*1.1)*.5 + cos(p.y*.17+uTime*.8)*.5;
        p.z += vW*.35;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader:`varying vec2 vUv; varying float vW;
      uniform vec3 uColor; uniform vec3 uGlow;
      void main(){ float sparkle = smoothstep(.72,1.,vW)*.35;
        vec3 c = uColor + uGlow*sparkle;
        gl_FragColor = vec4(c, .96); }`,
    transparent:true
  });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(700,700,90,90), waterMat);
  water.rotation.x = -Math.PI/2; water.position.y = -.6;
  scene.add(water);

  /* island / grounds */
  const ground = box(118, 2.4, 92, mat(0x27331f,{roughness:1}), 2, 0, 2);
  ground.receiveShadow = true;
  box(112, .5, 86, mat(0x3a3f3a,{roughness:1}), 2, 1.35, 2);           // paving
  box(46, .55, 30, mat(0x2e4a2a,{roughness:1}), -28, 1.45, 18);        // gardens
  box(30, .55, 22, mat(0x2e4a2a,{roughness:1}), 30, 1.45, -24);
  const deckMat = mat(0x8a6742,{roughness:.9});
  box(52, .7, 16, deckMat, 16, 1.6, 22);                               // pool deck
  box(10, .7, 66, deckMat, 52, 1.6, 12);                               // boardwalk

  /* podium + gym glass */
  const glassTex = facadeTexture(true);
  const glassMat = new THREE.MeshStandardMaterial({ map:glassTex, emissive:0xffc27a,
    emissiveMap:glassTex, emissiveIntensity:1.1, roughness:.35, metalness:.25 });
  box(44, 7, 34, mat(0x4a4238), -2, 5, -6);
  box(20, 6.4, 30, glassMat, -13, 5.2, -4);                            // gym wing

  /* tower: 14 floors, each clickable */
  const tower = new THREE.Group(); scene.add(tower);
  const slabMat = mat(0xd8cfc0,{roughness:.6});
  const bronzeMat = mat(0xc99a5b,{roughness:.4, metalness:.55});
  const floorMeshes = [];
  const FH = 3.1, baseY = 8.5;
  for(let i=0;i<14;i++){
    const y = baseY + i*FH + FH/2;
    const shrink = i>11 ? (i-11)*1.1 : 0;
    const body = box(19-shrink, FH-.28, 16-shrink*.7, glassMat, 0, y, -8, tower);
    body.userData.floor = i+1; floorMeshes.push(body);
    box(21.4-shrink, .34, 18.4-shrink*.7, i%2 ? slabMat : bronzeMat, 0, y+FH/2-.17, -8, tower);
  }
  box(15, 1.6, 12, bronzeMat, 0, baseY+14*FH+.8, -8, tower);           // crown
  const highlight = new THREE.Mesh(new THREE.BoxGeometry(20.2, FH-.1, 17.2),
    new THREE.MeshBasicMaterial({ color:0x2ee6a8, transparent:true, opacity:.32, depthWrite:false }));
  highlight.position.set(0,-50,-8); scene.add(highlight);

  /* infinity pool */
  const poolWater = new THREE.Mesh(new THREE.BoxGeometry(30,.5,11),
    new THREE.MeshStandardMaterial({ color:0x18b8c9, emissive:0x0a7d92, emissiveIntensity:.8,
      roughness:.15, metalness:.1, transparent:true, opacity:.92 }));
  poolWater.position.set(15, 2.6, 13); scene.add(poolWater);
  box(32, 1.7, 13, mat(0xe6ded0,{roughness:.5}), 15, 1.7, 13);
  for(let i=0;i<6;i++){ // cabanas
    box(2.6,.18,2.6, mat(0xf2ead9), 2+i*5.2, 4.6, 20.5);
    box(.18,2.4,.18, bronzeMat, 2+i*5.2, 3.4, 20.5);
  }

  /* palms (instanced-ish groups, low poly) */
  const trunkMat = mat(0x6b4e33,{roughness:1}), frondMat = mat(0x2f7a44,{roughness:1});
  const palmSpots = [];
  for(let i=0;i<46;i++){
    const side = i%3;
    palmSpots.push(side===0 ? [-48+Math.random()*14, -30+Math.random()*64]
      : side===1 ? [-40+Math.random()*80, 34+Math.random()*6]
      : [44+Math.random()*8, -34+Math.random()*70]);
  }
  for(const [px,pz] of palmSpots){
    const g = new THREE.Group(); g.position.set(px,1.6,pz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.22,.34,6.5,6), trunkMat);
    trunk.position.y = 3.25; trunk.rotation.z = (Math.random()-.5)*.16; trunk.castShadow = true; g.add(trunk);
    for(let f=0;f<6;f++){
      const frond = new THREE.Mesh(new THREE.ConeGeometry(.5,4.6,4), frondMat);
      const a = f/6*Math.PI*2;
      frond.position.set(Math.cos(a)*1.7, 7, Math.sin(a)*1.7);
      frond.rotation.set(Math.sin(a)*1.15, 0, -Math.cos(a)*1.15);
      frond.scale.y = 1; frond.castShadow = true; g.add(frond);
    }
    scene.add(g);
  }

  /* context buildings */
  const ctxTex = facadeTexture(true); ctxTex.wrapS = ctxTex.wrapT = THREE.RepeatWrapping; ctxTex.repeat.set(1.6,7);
  const ctxMat = new THREE.MeshStandardMaterial({ map:ctxTex, emissive:0xffbe78,
    emissiveMap:ctxTex, emissiveIntensity:.85, roughness:.7 });
  for(let i=0;i<26;i++){
    const a = (i/26)*Math.PI*2, r = 120+Math.random()*70;
    const x = Math.cos(a)*r, z = Math.sin(a)*r*.8 - 30;
    if(z > 55 && Math.abs(x) < 90) continue; // keep marina open
    const h = 16+Math.random()*46;
    box(13+Math.random()*10, h, 13+Math.random()*10, ctxMat, x, h/2-1, z);
  }

  /* marina yachts */
  const hullMat = mat(0xf4f1ea,{roughness:.35, metalness:.15});
  function yacht(x,z,rot,s=1){
    const g = new THREE.Group(); g.position.set(x,.4,z); g.rotation.y = rot; g.scale.setScalar(s);
    const hull = new THREE.Mesh(new THREE.CylinderGeometry(1.6,2.4,11,8), hullMat);
    hull.rotation.z = Math.PI/2; hull.scale.set(1,1,.55); hull.castShadow = true; g.add(hull);
    box(4.6,1.5,2.4, hullMat, -.6,1.5,0,g);
    box(3.2,1.1,2, mat(0x1c2a3a,{roughness:.25,metalness:.3}), -.9,2.7,0,g);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,9,5), bronzeMat);
    mast.position.set(2.6,5,0); g.add(mast);
    scene.add(g); return g;
  }
  const yachts = [yacht(40,34,.4), yacht(52,24,-.3,1.15), yacht(34,46,.9,.9),
                  yacht(62,40,.2,1.25), yacht(70,18,-.6), yacht(-58,52,.7,1.1)];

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
    highlight.position.y = -50;
    flyTo(a.cam, a.tgt);
    showCard(a.title, a.body, a.meta);
  }
  card.querySelector('.close').onclick = () => {
    card.classList.remove('show');
    document.querySelectorAll('.map-pin').forEach(p=>p.classList.remove('on'));
    highlight.position.y = -50;
  };

  /* view + mode buttons */
  document.querySelectorAll('[data-view]').forEach(b=>{
    b.onclick = () => {
      document.querySelectorAll('[data-view]').forEach(x=>x.classList.toggle('on', x===b));
      const v = VIEWS[b.dataset.view]; flyTo(v.cam, v.tgt);
      if(b.dataset.view === 'sunset') setMode('dusk');
    };
  });
  function setMode(name){
    const m = MODES[name];
    document.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('on', x.dataset.mode===name));
    scene.background.set(m.sky); scene.fog.color.set(m.fog);
    sun.color.set(m.sun); sun.intensity = m.sunI; sun.position.set(...m.sunPos);
    hemi.intensity = m.hemi;
    glassMat.emissiveIntensity = m.win; ctxMat.emissiveIntensity = m.win*.75;
    waterMat.uniforms.uColor.value.set(m.water);
    poolWater.material.emissiveIntensity = name==='day' ? .25 : .9;
  }
  document.querySelectorAll('[data-mode]').forEach(b=> b.onclick = () => setMode(b.dataset.mode));
  setMode('dusk');

  /* floor picking */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let downAt = null;
  canvas.addEventListener('pointerdown', e => downAt = [e.clientX, e.clientY]);
  canvas.addEventListener('pointerup', e => {
    if(!downAt || Math.hypot(e.clientX-downAt[0], e.clientY-downAt[1]) > 6) return;
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX-r.left)/r.width)*2-1, -((e.clientY-r.top)/r.height)*2+1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects(floorMeshes)[0];
    if(!hit) return;
    const f = hit.object.userData.floor;
    highlight.position.y = baseY + (f-1)*FH + FH/2;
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
    poolWater.position.y = 2.6 + Math.sin(t*1.6)*.05;
    yachts.forEach((y,i)=>{ y.position.y = .4 + Math.sin(t*.9+i*1.7)*.14; y.rotation.z = Math.sin(t*.7+i)*.02; });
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
