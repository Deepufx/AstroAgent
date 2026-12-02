import { useEffect, useRef } from "react";

// Animated space background: nebula, parallax stars, galaxy, ringed planet, shooting stars
export default function StarBackground() {
  const ref = useRef(null);
  useEffect(() => {
var c=ref.current,raf,x=c.getContext("2d"),w,h,S=[],GX=[],SH=[],mx=.5,t=0,rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
function r(){w=c.width=innerWidth;h=c.height=innerHeight;S=[];var n=Math.min(260,w*h/5500);for(var i=0;i<n;i++){var q=Math.random();S.push({x:Math.random()*w,y:Math.random()*h,z:Math.random()*1.7+.3,t:Math.random()*6,c:q<.15?"#ffd9a8":q<.35?"#a8d4ff":"#ffffff"})}
GX=[];for(var a=0;a<4;a++)for(var k=0;k<90;k++){var d=k/90;GX.push({r:d*110+Math.random()*10,a:a*Math.PI/2+d*3.2+Math.random()*.35,s:Math.random()*1.3+.4})}}
addEventListener("resize",r);var mm=function(e){mx=e.clientX/w};addEventListener("mousemove",mm);
function neb(px,py,rad,col){var g=x.createRadialGradient(px,py,0,px,py,rad);g.addColorStop(0,col);g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(px-rad,py-rad,rad*2,rad*2)}
function ring(px,py,rx,ry,a0,a1,lw){x.save();x.translate(px,py);x.rotate(-.35);x.scale(1,ry/rx);x.beginPath();x.arc(0,0,rx,a0,a1);x.lineWidth=lw;x.strokeStyle="rgba(235,205,150,.5)";x.stroke();x.restore()}
function d(){if(!rm)t++;var dark=!matchMedia("(prefers-color-scheme: light)").matches||document.documentElement.dataset.theme==="dark";
x.clearRect(0,0,w,h);var sy=scrollY,m=Math.max(w,h);
if(dark){x.globalCompositeOperation="lighter";
neb(w*.2+Math.sin(t/400)*60,h*.3+Math.cos(t/500)*40,m*.5,"rgba(110,70,220,.17)");
neb(w*.85+Math.cos(t/450)*50,h*.7+Math.sin(t/380)*50,m*.45,"rgba(40,170,230,.12)");
neb(w*.5+Math.sin(t/600)*80,h*.95,m*.4,"rgba(255,90,170,.1)");
x.globalCompositeOperation="source-over"}
for(var i=0;i<S.length;i++){var s=S[i],px=((s.x-(mx-.5)*s.z*28)%w+w)%w,py=((s.y+t*s.z*.12-sy*s.z*.08)%h+h)%h;
x.globalAlpha=.3+.7*Math.abs(Math.sin(s.t+t/50));x.fillStyle=dark?s.c:"#3a4a9a";x.beginPath();x.arc(px,py,s.z,0,7);x.fill()}
x.globalAlpha=1;
if(dark){
var gx=w*.14,gy=h*.82-sy*.03;neb(gx,gy,60,"rgba(255,230,180,.45)");
for(i=0;i<GX.length;i++){var g=GX[i],an=g.a+t/900;x.fillStyle="rgba(190,210,255,.65)";x.fillRect(gx+Math.cos(an)*g.r,gy+Math.sin(an)*g.r*.45,g.s,g.s)}
var R=Math.min(64,w*.09),ppx=w*.86,ppy=h*.2+Math.sin(t/200)*8-sy*.04;x.globalAlpha=.6;
ring(ppx,ppy,R*2.1,R*.55,Math.PI,Math.PI*2,R*.16);
var pg=x.createRadialGradient(ppx-R*.35,ppy-R*.35,R*.1,ppx,ppy,R);pg.addColorStop(0,"#f7d9a0");pg.addColorStop(.6,"#c98a4b");pg.addColorStop(1,"#3d2415");
x.fillStyle=pg;x.beginPath();x.arc(ppx,ppy,R,0,7);x.fill();
ring(ppx,ppy,R*2.1,R*.55,0,Math.PI,R*.16);
var ma=t/120;x.fillStyle="#cfd6e6";x.beginPath();x.arc(ppx+Math.cos(ma)*R*2.9,ppy+Math.sin(ma)*R*.9,R*.14,0,7);x.fill();x.globalAlpha=1;
if(!rm&&Math.random()<.008)SH.push({x:Math.random()*w,y:Math.random()*h*.5,vx:6+Math.random()*5,vy:2+Math.random()*3,l:1});
for(i=SH.length-1;i>=0;i--){var o=SH[i];o.x+=o.vx;o.y+=o.vy;o.l-=.018;if(o.l<=0){SH.splice(i,1);continue}
x.strokeStyle="rgba(255,255,255,"+o.l+")";x.lineWidth=1.6;x.beginPath();x.moveTo(o.x,o.y);x.lineTo(o.x-o.vx*9,o.y-o.vy*9);x.stroke()}}
raf=requestAnimationFrame(d)}
r();d();
return function(){cancelAnimationFrame(raf);removeEventListener("resize",r);removeEventListener("mousemove",mm)};
  }, []);
  return <canvas id="stars" ref={ref} />;
}
