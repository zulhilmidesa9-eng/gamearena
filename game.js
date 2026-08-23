let score = 0;
let level = 1;
let energy = 100;


function playGame(type){


let message="";


if(type=="dna"){

message="🧬 DNA decoded! You discovered a genetic secret.";
score +=100;

}


if(type=="eco"){

message="🌱 Ecosystem restored! Biodiversity increased.";
score +=150;

}



if(type=="lab"){

message="🔬 Experiment successful! New discovery unlocked.";
score +=200;

}



energy -=10;



if(score>=300){

level++;

score=0;

}


document.getElementById("score").innerHTML=score;

document.getElementById("level").innerHTML=level;

document.getElementById("energy").innerHTML=energy;


document.getElementById("result").innerHTML=message;


}
