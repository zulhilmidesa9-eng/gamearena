// BIO-ARENA 3D WORLD MAP


let scene = new THREE.Scene();


let camera = new THREE.PerspectiveCamera(

45,
window.innerWidth/window.innerHeight,
0.1,
1000

);



let renderer = new THREE.WebGLRenderer({

antialias:true

});


renderer.setSize(
window.innerWidth,
window.innerHeight
);


document.getElementById("world")
.appendChild(renderer.domElement);




// LIGHT

let light = new THREE.PointLight(
0x00ff99,
3,
100
);

light.position.set(5,5,5);

scene.add(light);





// PLANET

let planetGeometry =
new THREE.SphereGeometry(
3,
64,
64
);


let planetMaterial =
new THREE.MeshStandardMaterial({

color:0x063970,
wireframe:true

});


let planet =
new THREE.Mesh(
planetGeometry,
planetMaterial
);


scene.add(planet);





// BIOLOGY ZONES


let zones=[


{
name:"🌲 Forest Genome Zone",
desc:"Explore plant genetics, evolution and biodiversity."
},


{
name:"🌊 Ocean Biodiversity Zone",
desc:"Discover marine organisms and ecosystem balance."
},


{
name:"🧫 Microbiology Lab",
desc:"Investigate bacteria, viruses and microscopic life."
},


{
name:"🏙 Human Cell City",
desc:"Explore the human body as a biological civilisation."
}


];




let colors=[
0x00ff99,
0x0099ff,
0xff0099,
0xffff00
];



zones.forEach((z,i)=>{


let geometry =
new THREE.SphereGeometry(
0.35,
32,
32
);


let material =
new THREE.MeshBasicMaterial({

color:colors[i]

});


let marker =
new THREE.Mesh(
geometry,
material
);



let angle=i*Math.PI/2;


marker.position.set(

Math.cos(angle)*3.5,

0,

Math.sin(angle)*3.5

);



marker.userData=z;


scene.add(marker);



});





camera.position.z=8;




// ROTATION


function animate(){


requestAnimationFrame(animate);


planet.rotation.y+=0.002;


scene.rotation.y+=0.001;


renderer.render(
scene,
camera
);


}


animate();





// CLICK EVENT


window.addEventListener(
"click",
function(event){


let raycaster =
new THREE.Raycaster();


let mouse =
new THREE.Vector2();


mouse.x =
(event.clientX/window.innerWidth)*2-1;


mouse.y =
-(event.clientY/window.innerHeight)*2+1;



raycaster.setFromCamera(
mouse,
camera
);



let objects =
raycaster.intersectObjects(
scene.children
);



if(objects.length>0){


let data =
objects[0].object.userData;



if(data.name){


document.getElementById(
"zone"
).innerHTML=data.name;


document.getElementById(
"description"
).innerHTML=data.desc;


}

}


});
