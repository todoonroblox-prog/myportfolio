// SOUND (REAL FIX)
let soundOn = true;
const hover = document.getElementById("hoverSound");
const click = document.getElementById("clickSound");

document.getElementById("soundBtn").onclick = () => {
  soundOn = !soundOn;
  document.getElementById("soundBtn").textContent =
    soundOn ? "Sound: ON" : "Sound: OFF";
};

document.querySelectorAll("a, .card").forEach(el=>{
  el.addEventListener("mouseenter",()=>soundOn && hover.play());
  el.addEventListener("click",()=>soundOn && click.play());
});

// GLOW
const glow=document.getElementById("glow");
document.addEventListener("mousemove",e=>{
glow.style.left=e.clientX-200+"px";
glow.style.top=e.clientY-200+"px";
});

// TILT
document.querySelectorAll(".tilt").forEach(card=>{
card.onmousemove=e=>{
const r=card.getBoundingClientRect();
const x=e.clientX-r.left-r.width/2;
const y=e.clientY-r.top-r.height/2;
card.style.transform=`rotateY(${x/10}deg) rotateX(${-y/10}deg)`;
};
card.onmouseleave=()=>card.style.transform="none";
});

// PARTICLES
const c=document.getElementById("particles");
const ctx=c.getContext("2d");
c.width=innerWidth;c.height=innerHeight;

let p=[...Array(120)].map(()=>({
x:Math.random()*c.width,
y:Math.random()*c.height,
r:Math.random()*2+1,
s:Math.random()*.6+.3
}));

(function anim(){
ctx.clearRect(0,0,c.width,c.height);
p.forEach(a=>{
ctx.fillStyle="rgba(255,0,0,.8)";
ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.fill();
a.y+=a.s;if(a.y>c.height){a.y=-5;a.x=Math.random()*c.width;}
});
requestAnimationFrame(anim);
})();
sits;
