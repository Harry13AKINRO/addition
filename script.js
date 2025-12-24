var nb1=document.querySelector('.nb1');
var op=document.querySelector('.op');
var nb2=document.querySelector('.nb2');
var message=document.querySelector('.message');
var score=document.querySelector('.score');
var link=document.querySelector('.link');
var section=document.querySelector('section');
var compteur=0;
var tracknumber=11;

random1=Math.random()*tracknumber<<0;
random2=Math.random()*tracknumber<<0;
nb1.innerHTML=random1;
nb2.innerHTML=random2;

function vérifier(){
    var res=document.querySelector(".res").value;
    if(random1+random2==res){
        message.style.background="green";
        message.innerHTML="Correct !";
        random1=Math.random()*tracknumber<<0;
        random2=Math.random()*tracknumber<<0;
        nb1.innerHTML=random1;
        nb2.innerHTML=random2;
        compteur++;
        tracknumber=tracknumber+2;
    }else{
        message.style.background="red";
        message.innerHTML="Mauvaise réponse !";
        section.innerHTML=" ";
        score.innerHTML=`<span>${compteur}</span></br> Score`;
        link.style.display="block";
    }
}