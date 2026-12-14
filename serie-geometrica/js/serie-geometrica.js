
var AulaExibicao = window.AulaExibicao || (() => {
  function barra(host) {
    const elemento = document.createElement('div');
    elemento.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin:8px 0;font-size:14px';
    host.before(elemento);
    return elemento;
  }
  function seletor(container, rotulo, opcoes, aplicar) {
    const label=document.createElement('label'), select=document.createElement('select');
    label.style.margin='0';
    label.append(rotulo+' ',select);
    for(const [valor,texto] of opcoes) {
      const option=document.createElement('option');
      option.value=valor;option.textContent=texto;select.append(option);
    }
    select.addEventListener('change',()=>aplicar(select.value));
    container.append(label);
    return select;
  }
  const opcoes3d=[
    ['original','Original'],['malha','Malha'],['sem-malha','Sem malha (translúcida)'],['macico','Maciço (opaco)']
  ];

  function plano(plot) {
    const controle=barra(plot.el);
    seletor(controle,'Grade do plano',[['malha','Com grade'],['sem-malha','Sem grade']],valor=>{
      plot.semGrade=valor==='sem-malha';
      plot.draw();
    });
  }

  function geogebra(host,api) {
    if(!host || !api) return;
    const controle=barra(host);
    if(typeof api.getGridVisible==='function' && typeof api.setGridVisible==='function') {
      const grade=seletor(controle,'Grade de referência',[['malha','Com grade'],['sem-malha','Sem grade']],valor=>{
        api.setGridVisible(valor==='malha');
        api.setGridVisible(3,valor==='malha');
      });
      grade.value=api.getGridVisible() || api.getGridVisible(3) ? 'malha' : 'sem-malha';
    }
    if(typeof api.getFilling!=='function'||typeof api.setFilling!=='function') return;
    const formas=/^(surface(?:cartesian)?|cartesiansurface|quadric(?:part|limited)?|sphere|cone|cylinder|polyhedron|prism|pyramid|cube|net|implicitSurface)$/i;
    const originais=new Map();
    let modo='original', pendente=false;
    const preenchimento=seletor(controle,'Preenchimento 3D',[
      ['original','Original'],['malha','Sem preenchimento'],['sem-malha','Translúcido'],['macico','Maciço (opaco)']
    ],valor=>{ modo=valor; atualizar(); });
    function atualizar() {
      const nomes=api.getAllObjectNames().filter(nome=>formas.test(api.getObjectType(nome)));
      preenchimento.parentElement.hidden=nomes.length===0;
      for(const nome of nomes) {
        if(modo==='original') {
          if(originais.has(nome)) api.setFilling(nome,originais.get(nome));
          originais.delete(nome);
          continue;
        }
        const atual=api.getFilling(nome);
        if(!Number.isFinite(atual)||atual<0) continue;
        if(!originais.has(nome)) originais.set(nome,atual);
        api.setFilling(nome,modo==='macico'?1:modo==='sem-malha'?0.48:0);
      }
    }
    function agendar() {
      if(pendente) return;
      pendente=true;
      requestAnimationFrame(()=>{pendente=false;atualizar();});
    }
    if(typeof api.registerAddListener==='function') api.registerAddListener(agendar);
    if(typeof api.registerRemoveListener==='function') api.registerRemoveListener(nome=>{originais.delete(nome);agendar();});
    atualizar();
  }

  function tres(host, aplicar) {
    return seletor(barra(host),'Exibição da superfície',opcoes3d,aplicar);
  }

  function material(mesh,modo) {
    if(!mesh) return;
    const mat=mesh.material;
    if(!mesh.userData.estiloOriginal) mesh.userData.estiloOriginal={
      map:mat.map,opacity:mat.opacity,transparent:mat.transparent,depthWrite:mat.depthWrite,wireframe:mat.wireframe
    };
    Object.assign(mat,mesh.userData.estiloOriginal);
    if(modo!=='original') {
      mat.map=null;
      mat.wireframe=modo==='malha';
      mat.opacity=modo==='sem-malha'?0.48:1;
      mat.transparent=modo==='sem-malha';
      mat.depthWrite=!mat.transparent;
    }
    mat.needsUpdate=true;
  }
  return {plano,geogebra,tres,material};
})();



var malhaSerie, modoGrafico = {value:'original'};
// STANDART GLOBAL VARIABLES
let canvas_container, scene, camera, renderer, controls;
let clock = new THREE.Clock();
let SCREEN_WIDTH = $("#canvas-container").width(), SCREEN_HEIGHT = 500;

// CUSTOM GLOBAL VARIABLES

let grownRatio = 200;
let planes = [];
let needAtt = true;

let singleGeometry;

let planeTexture = new THREE.TextureLoader().load("../imagens/square.png");
planeTexture.wrapS = planeTexture.wrapT = THREE.RepeatWrapping;
planeTexture.repeat.set(1, 1);
let planeMaterial = new THREE.MeshBasicMaterial({ map: planeTexture, color: 0xe19c24, side: THREE.DoubleSide });;

init();
animate();

function init() {

  canvas_container = document.getElementById("canvas-container");

  let VIEW_ANGLE = 45, ASPECT = SCREEN_WIDTH / SCREEN_HEIGHT, NEAR = 0.01, FAR = 2000;

  // SCENE
  scene = new THREE.Scene();

  // CAMERA
  camera = new THREE.PerspectiveCamera(VIEW_ANGLE, SCREEN_WIDTH / SCREEN_HEIGHT, NEAR, FAR);
  resetCamera();
  scene.add(camera);

  // RENDERER
  renderer = createLocalRenderer({ alpha: true });
  renderer.setSize(SCREEN_WIDTH, SCREEN_HEIGHT);
  renderer.setClearColor(0xccccff, 1);
  canvas_container.appendChild(renderer.domElement);

  // CONTROLS
  createControls();

  processPage();
}

function processPage() {
  createGraph();
  calculateArea();
  calculatePerimeter();
  $("#N").text("`n : " + parseInt($("#nIndex").val()) + "`");
  MathJax.Hub.Queue(["Typeset", MathJax.Hub, document.getElementById("N")]);
  MathJax.Hub.Queue(["Typeset", MathJax.Hub, document.getElementById("area")]);
  MathJax.Hub.Queue(["Typeset", MathJax.Hub, document.getElementById("perimeter")]);
}

function createGraph() {
  let maxRecursion = parseInt($("#nIndex").val());

  if (maxRecursion > 10) {
    maxRecursion = 10;
    if (planes.length > 88000) needAtt = false;
  }
  if (maxRecursion < 10) needAtt = true;

  if (needAtt) {
    while (scene.children.length > 0) {
      scene.remove(scene.children[0]);
    }
    planes.splice(0, planes.length);

    singleGeometry = new THREE.Geometry();

    planes[0] = new Plane(0, 0, 1, 0, "up");
    singleGeometry.mergeMesh(planes[0].getMesh());

    planes[0].createChildren(maxRecursion);

    let singleMesh = new THREE.Mesh(singleGeometry, planeMaterial);
    scene.add(singleMesh);
    malhaSerie = singleMesh;
    AulaExibicao.material(malhaSerie, modoGrafico.value);
  }
}

function Plane(x, y, sideLength, index, location) {
  this.x = x;
  this.y = y;
  this.sideLength = sideLength;
  this.index = index;
  this.location = location;

  this.getMesh = function () {
    let planeGeometry = new THREE.PlaneGeometry(this.sideLength * grownRatio, this.sideLength * grownRatio);
    let planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
    planeMesh.translateX(this.x * grownRatio);
    planeMesh.translateY(this.y * grownRatio);
    planeMesh.translateZ(0);
    return planeMesh;
  }

  this.createChildren = function (maxRecursion) {
    if (this.index == maxRecursion) return;
    if (this.location == "right") {
      planes.push(
        new Plane(this.x + this.sideLength * 2 / 3, this.y, this.sideLength / 3, this.index + 1, "right"),
        new Plane(this.x, this.y + this.sideLength * 2 / 3, this.sideLength / 3, this.index + 1, "up"),
        new Plane(this.x, this.y - this.sideLength * 2 / 3, this.sideLength / 3, this.index + 1, "down"),
      );
    } else if (this.location == "up") {
      planes.push(
        new Plane(this.x + this.sideLength * 2 / 3, this.y, this.sideLength / 3, this.index + 1, "right"),
        new Plane(this.x, this.y + this.sideLength * 2 / 3, this.sideLength / 3, this.index + 1, "up"),
        new Plane(this.x - this.sideLength * 2 / 3, this.y, this.sideLength / 3, this.index + 1, "left"),
      );
    } else if (this.location == "left") {
      planes.push(
        new Plane(this.x, this.y + this.sideLength * 2 / 3, this.sideLength / 3, this.index + 1, "up"),
        new Plane(this.x - this.sideLength * 2 / 3, this.y, this.sideLength / 3, this.index + 1, "left"),
        new Plane(this.x, this.y - this.sideLength * 2 / 3, this.sideLength / 3, this.index + 1, "down"),
      );
    } else if (this.location == "down") {
      planes.push(
        new Plane(this.x + this.sideLength * 2 / 3, this.y, this.sideLength / 3, this.index + 1, "right"),
        new Plane(this.x - this.sideLength * 2 / 3, this.y, this.sideLength / 3, this.index + 1, "left"),
        new Plane(this.x, this.y - this.sideLength * 2 / 3, this.sideLength / 3, this.index + 1, "down"),
      );
    }
    let size = planes.length;
    singleGeometry.mergeMesh(planes[size - 3].getMesh());
    singleGeometry.mergeMesh(planes[size - 2].getMesh());
    singleGeometry.mergeMesh(planes[size - 1].getMesh());
    planes[size - 3].createChildren(maxRecursion);
    planes[size - 2].createChildren(maxRecursion);
    planes[size - 1].createChildren(maxRecursion);
  }
}

function calculateArea() {
  let n = parseInt($("#nIndex").val());
  let area = 1 / 2 * Math.pow(3, -n) * (-1 + Math.pow(3, n + 1));
  $("#area").text("`A(" + n + ")=" + area.toPrecision(10) + "cm^2`");
}

function calculatePerimeter() {
  let n = parseInt($("#nIndex").val());
  let perimeter = 4 + 2 * n;
  $("#perimeter").text("`P(" + n + ")=" + perimeter.toPrecision(10) + "cm`");
}

function animate() {
  requestAnimationFrame(animate);
  render();
  update();
}

function render() {
  renderer.render(scene, camera);
}

function update() {
  controls.update();
}

function resetCamera() {
  camera.position.set(0, 0, 550);
  camera.up = new THREE.Vector3(0, 1, 0);
  camera.lookAt(new THREE.Vector3(0, 0, 0));
  camera.updateProjectionMatrix();
}

function createControls() {
  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableRotate = false;
  controls.enableKeys = false;
  controls.zoomSpeed = 2;
  setupLocalGraphControls(canvas_container, camera, controls, renderer);
  modoGrafico = AulaExibicao.tres(canvas_container, function (modo) { AulaExibicao.material(malhaSerie, modo); });
}

$(window).on("resize", function () {
  resizeLocalGraph(renderer, camera, canvas_container, SCREEN_HEIGHT);
});

$("#nIndex").on("change", function () {
  processPage();
});
