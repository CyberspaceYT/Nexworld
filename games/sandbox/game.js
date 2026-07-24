const scene = new THREE.Scene();

scene.background = new THREE.Color(0x87ceeb);



const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);



const renderer = new THREE.WebGLRenderer();

renderer.setSize(
window.innerWidth,
window.innerHeight
);

document.body.appendChild(renderer.domElement);





// LIGHT

const light = new THREE.DirectionalLight(
0xffffff,
1
);

light.position.set(5,10,5);

scene.add(light);



scene.add(
new THREE.AmbientLight(
0xffffff,
0.4
)
);





// BLOCKS

const blocks=[];


function createBlock(x,y,z,color=0x55aa33){

let geo =
new THREE.BoxGeometry(
1,1,1
);


let mat =
new THREE.MeshLambertMaterial(
{
color:color
}
);


let block =
new THREE.Mesh(
geo,
mat
);


block.position.set(
x,y,z
);


scene.add(block);

blocks.push(block);

return block;

}





// WORLD

for(let x=-10;x<10;x++){

for(let z=-10;z<10;z++){

createBlock(
x,
-1,
z
);

}

}





// PLAYER

const player =
new THREE.Object3D();


scene.add(player);


player.position.y=2;



camera.position.set(
0,
2,
5
);


player.add(camera);





// CONTROLS

let keys={};


document.addEventListener(
"keydown",
e=>{
keys[e.key.toLowerCase()]=true;
}
);


document.addEventListener(
"keyup",
e=>{
keys[e.key.toLowerCase()]=false;
}
);





function movement(){

let speed=.1;


if(keys.w)
player.translateZ(-speed);

if(keys.s)
player.translateZ(speed);

if(keys.a)
player.translateX(-speed);

if(keys.d)
player.translateX(speed);


}





// CAMERA

document.body.onclick=()=>{

document.body.requestPointerLock();

};


document.addEventListener(
"mousemove",
e=>{

if(document.pointerLockElement){

player.rotation.y -=
e.movementX*0.002;

}

});





// BLOCK PLACEMENT

window.addEventListener(
"contextmenu",
e=>e.preventDefault()
);


window.addEventListener(
"mousedown",
e=>{


let block =
createBlock(
Math.floor(
player.position.x
),
0,
Math.floor(
player.position.z
)
);


}
);






// LOOP

function animate(){

requestAnimationFrame(
animate
);


movement();


renderer.render(
scene,
camera
);

}


animate();
