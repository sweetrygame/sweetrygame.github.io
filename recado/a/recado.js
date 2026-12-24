/* Recado que se joga: cada doce vira uma letra do recado e uma nota da música.
   Uma página só, sem dependências. Os textos vêm em window.RECADO (monta_recado.js). */
(function(){
'use strict';
var D=window.RECADO, T=D&&D.t, A='/recado/a/';
var CORES=['#e8194b','#f27405','#d99400','#2f9e14','#0f74de','#8b22d8'];      // tinta da letra, por doce
var CLARAS=['#ff7d99','#ffb866','#ffe27a','#9cf07e','#7cc8ff','#d79bff'];
var FUNDOS={natal:['#0c4a38','#8a1431'],ano:['#0b1650','#4a1478'],niver:['#6a1bb0','#e8408c'],amor:['#7a0c3a','#f0506f'],amigo:['#0c4c8c','#149e92'],dia:['#c9406e','#f79a3e'],valeu:['#4b1d9a','#e25a72']};
var REDUZ=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- músicas (todas em domínio público): nota e duração; a = acordes; c = tamanho do acorde; p = notas antes do primeiro ---------- */
var MUS={
 natal:{u:.135,c:8,n:'E5 2 E5 2 E5 4 E5 2 E5 2 E5 4 E5 2 G5 2 C5 3 D5 1 E5 8 F5 2 F5 2 F5 3 F5 1 F5 2 E5 2 E5 2 E5 1 E5 1 E5 2 D5 2 D5 2 E5 2 D5 4 G5 4 E5 2 E5 2 E5 4 E5 2 E5 2 E5 4 E5 2 G5 2 C5 3 D5 1 E5 8 F5 2 F5 2 F5 3 F5 1 F5 2 E5 2 E5 2 E5 1 E5 1 G5 2 G5 2 F5 2 D5 2 C5 8',a:'C C C C F C D G C C C C F C G C'},
 ano:{u:.165,c:8,p:2,n:'G4 2 C5 3 C5 1 C5 2 E5 2 D5 3 C5 1 D5 2 E5 2 C5 3 C5 1 E5 2 G5 2 A5 6 A5 2 G5 3 E5 1 E5 2 C5 2 D5 3 C5 1 D5 2 E5 2 C5 3 A4 1 A4 2 G4 2 C5 6 A5 2 G5 3 E5 1 E5 2 C5 2 D5 3 C5 1 D5 2 A5 2 G5 3 E5 1 E5 2 G5 2 A5 6 C6 2 G5 3 E5 1 E5 2 C5 2 D5 3 C5 1 D5 2 E5 2 C5 3 A4 1 A4 2 G4 2 C5 8',a:'C G C F C G F C C G C F C G F C'},
 niver:{u:.19,c:6,p:2,n:'G4 1.5 G4 .5 A4 2 G4 2 C5 2 B4 4 G4 1.5 G4 .5 A4 2 G4 2 D5 2 C5 4 G4 1.5 G4 .5 G5 2 E5 2 C5 2 B4 2 A4 2 F5 1.5 F5 .5 E5 2 C5 2 D5 2 C5 6',a:'C G G C C F G C'},
 amor:{u:.13,c:8,n:'A5 2 F#5 1 G5 1 A5 2 F#5 1 G5 1 A5 1 A4 1 B4 1 C#5 1 D5 1 E5 1 F#5 1 G5 1 F#5 2 D5 1 E5 1 F#5 2 F#4 1 G4 1 A4 1 B4 1 A4 1 G4 1 A4 1 F#4 1 G4 1 A4 1 G4 2 B4 1 A4 1 G4 2 F#4 1 E4 1 F#4 1 E4 1 D4 1 E4 1 F#4 1 G4 1 A4 1 B4 1 G4 2 B4 1 A4 1 B4 2 C#5 1 D5 1 A4 1 B4 1 C#5 1 D5 1 E5 1 F#5 1 G5 1 A5 1 F#5 8 D5 8',a:'D A Bm F#m G D G A D D'},
 amigo:{u:.115,c:8,n:'C5 4 D5 1 F5 1 E5 1 D5 1 G5 2 G5 2 G5 1 A5 1 E5 1 F5 1 D5 2 D5 2 D5 1 F5 1 E5 1 D5 1 C5 1 C6 1 B5 1 A5 1 G5 1 F5 1 E5 1 D5 1 C5 4 D5 1 F5 1 E5 1 D5 1 G5 2 G5 2 G5 1 A5 1 E5 1 F5 1 D5 2 D5 2 D5 1 F5 1 E5 1 D5 1 C5 2 G5 2 C5 4',a:'C C G C C C G C'},
 dia:{u:.19,c:6,n:'G5 1 E5 1 D5 1 C5 1 D5 1 E5 1 G5 1 E5 1 D5 1 C5 1 D5 .5 E5 .5 D5 .5 E5 .5 G5 1 E5 1 G5 1 A5 1 E5 1 A5 1 G5 1 E5 1 D5 1 C5 3 G5 1 E5 1 D5 1 C5 1 D5 1 E5 1 G5 1 E5 1 D5 1 C5 1 D5 .5 E5 .5 D5 .5 E5 .5 G5 1 E5 1 G5 1 A5 1 E5 1 A5 1 G5 1 E5 1 D5 1 C5 3',a:'C C Am C C C Am C'},
 valeu:{u:.15,c:4,n:'E5 2 E5 2 F5 2 G5 2 G5 2 F5 2 E5 2 D5 2 C5 2 C5 2 D5 2 E5 2 E5 3 D5 1 D5 4 E5 2 E5 2 F5 2 G5 2 G5 2 F5 2 E5 2 D5 2 C5 2 C5 2 D5 2 E5 2 D5 3 C5 1 C5 4',a:'C C G G C C C G C C G G C C G C'}
};
function midi(n){ var m=/^([A-G])(#?)(\d)$/.exec(n); return {C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]?1:0)+12*(+m[3]+1); }
Object.keys(MUS).forEach(function(k){ var s=MUS[k],v=s.n.split(' '),i; s.notas=[]; for(i=0;i<v.length;i+=2) s.notas.push([midi(v[i]),+v[i+1]]); s.total=s.notas.reduce(function(t,x){return t+x[1];},0)*s.u; });
function hz(m){ return 440*Math.pow(2,(m-69)/12); }

/* ---------- som: tudo feito na hora, nenhum arquivo ---------- */
function Som(ac,saida){
  var mestre=ac.createGain(), comp=ac.createDynamicsCompressor(), eco=ac.createConvolver(), ecoV=ac.createGain();
  var n=Math.floor(ac.sampleRate*1.3), ir=ac.createBuffer(2,n,ac.sampleRate), sem=7;
  function acaso(){ sem=(sem*16807)%2147483647; return sem/2147483647*2-1; }
  [0,1].forEach(function(c){ var d=ir.getChannelData(c); for(var i=0;i<n;i++) d[i]=acaso()*Math.pow(1-i/n,3.2); });
  eco.buffer=ir; ecoV.gain.value=.2; mestre.gain.value=.85;
  mestre.connect(comp); mestre.connect(eco); eco.connect(ecoV); ecoV.connect(comp); comp.connect(saida||ac.destination);
  function toca(tipo,f,t,v,dur,ataque){ var o=ac.createOscillator(),g=ac.createGain(); o.type=tipo; o.frequency.value=f; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+(ataque||.004)); g.gain.exponentialRampToValueAtTime(.0001,t+dur); o.connect(g); g.connect(mestre); o.start(t); o.stop(t+dur+.03); return o; }
  var S={
    nota:function(m,t,v){ var f=hz(m); toca('sine',f,t,.3*v,1.15); toca('sine',f*2,t,.11*v,.7); toca('sine',f*3.01,t,.035*v,.4); toca('sine',f*5.4,t,.014*v,.14); },
    baixo:function(m,t,v,d){ toca('triangle',hz(m),t,.26*v,d||.9,.012); },
    pop:function(t,v){ var o=toca('sine',560,t,.16*v,.11); o.frequency.exponentialRampToValueAtTime(190,t+.08); },
    nao:function(t){ var o=toca('sine',230,t,.12,.16); o.frequency.exponentialRampToValueAtTime(150,t+.12); },
    raio:function(t){ var o=toca('triangle',300,t,.13,.4,.01); o.frequency.exponentialRampToValueAtTime(1500,t+.3); },
    fogo:function(t){ var b=ac.createBufferSource(),k=Math.floor(ac.sampleRate*.5),bf=ac.createBuffer(1,k,ac.sampleRate),d=bf.getChannelData(0),i,fl=ac.createBiquadFilter(),g=ac.createGain(); for(i=0;i<k;i++) d[i]=acaso()*Math.pow(1-i/k,2.6); b.buffer=bf; fl.type='lowpass'; fl.frequency.value=900; g.gain.value=.16; b.connect(fl); fl.connect(g); g.connect(mestre); b.start(t); },
    festa:function(mus,t){ var s=MUS[mus],x=t; s.notas.forEach(function(q,i){ S.nota(q[0],x,i===s.notas.length-1?1:.85); if(q[1]>=2) S.nota(q[0]-12,x,.28); x+=q[1]*s.u; });
      s.a.split(' ').forEach(function(a,i){ var raiz=midi(a.replace('m','')+'3'),ter=/m/.test(a)?3:4,b=t+((s.p||0)+i*s.c)*s.u,k; if(b>=t+s.total-.05) return;
        S.baixo(raiz-12,b,1,s.c*s.u); for(k=1;k<s.c/2;k++) S.nota(raiz+[0,ter,7,12][k%4],b+k*2*s.u,.2); });
      return s.total; },
    ganho:mestre.gain
  };
  return S;
}

/* ---------- letras: separa emoji composto e acento como uma letra só ---------- */
function letrasDe(s){ if(window.Intl&&Intl.Segmenter) return Array.from(new Intl.Segmenter().segment(s),function(x){return x.segment;}); return Array.from(s); }

/* ---------- formas do final: os doces do tabuleiro voam e desenham isto ---------- */
var FORMAS={
  natal:function(g){ poli(g,[[50,2],[70,31],[60,31],[80,58],[67,58],[91,86],[58,86],[58,99],[42,99],[42,86],[9,86],[33,58],[20,58],[40,31],[30,31]]); },
  amor:coracao, amigo:coracao,
  niver:function(g){ g.fillRect(45,2,10,22); g.fillRect(26,28,48,28); g.fillRect(6,60,88,38); },
  valeu:function(g){ var p=[],i,r,a; for(i=0;i<10;i++){ r=i%2?25:53; a=-Math.PI/2+i*Math.PI/5; p.push([50+Math.cos(a)*r,54+Math.sin(a)*r]); } poli(g,p); },
  dia:function(g){ g.beginPath(); g.arc(50,50,25,0,7); g.fill(); for(var i=0;i<8;i++){ var a=i*Math.PI/4; g.save(); g.translate(50,50); g.rotate(a); g.fillRect(33,-6,16,12); g.restore(); } }
};
// que doce vai em cada ponto do desenho (x e y de 0 a 1)
var TINTA={
  natal:function(x,y,i){ return y<.13?2:y>.87?1:i%7===3?0:i%7===6?2:3; }, ano:function(){ return 2; }, amor:function(){ return 0; }, amigo:function(x,y){ return Math.min(5,Math.floor(y*6.2)); },
  niver:function(x,y){ return y<.13?2:y<.27?1:y<.58?0:y<.8?5:4; }, valeu:function(){ return 2; }, dia:function(x,y){ return Math.hypot(x-.5,y-.5)<.29?2:1; }
};
function poli(g,p){ g.beginPath(); p.forEach(function(q){ g.lineTo(q[0],q[1]); }); g.closePath(); g.fill(); }
function coracao(g){ [27,73].forEach(function(x){ g.beginPath(); g.arc(x,30,25,0,7); g.fill(); }); poli(g,[[7,45],[27,26],[50,38],[73,26],[93,45],[50,99]]); }
// devolve pontos de 0 a 1 (x já na proporção da forma) espalhados dentro do desenho
function pontos(oca,quantos){
  var numero=oca==='ano', L=numero?250:100, c=document.createElement('canvas'), g=c.getContext('2d',{willReadFrequently:true}), px, p, passo, x, y;
  c.width=L; c.height=100;
  if(numero){ g.font='400 112px "Lilita One",sans-serif'; g.textAlign='center'; g.textBaseline='alphabetic'; g.fillText(D.ano,L/2,91,L-6); } else FORMAS[oca](g);
  px=g.getImageData(0,0,L,100).data;
  for(passo=22;passo>4;passo-=.2){ p=[]; for(y=passo/2;y<100;y+=passo) for(x=passo/2+(Math.round(y/passo)%2?passo/2:0);x<L;x+=passo) if(px[((y|0)*L+(x|0))*4+3]>120) p.push([x/100,y/100,TINTA[oca](x/100,y/100,p.length)]); if(p.length>=quantos) break; }
  p.prop=L/100; p.passo=passo/100; return p;
}

/* ---------- o jogo ---------- */
var IMG=null;
function Jogo(cv,o){
  var g=cv.getContext('2d'), N=6, TIPOS=[0,2,3,4,5], W=0,H=0,dpr=1,S=50,bx=0,by=0,cartao={};
  var tempo=0, fase='livre', ft=0, parado=0, m=[], troca=null, fila=null, toque=null, marcado=null;
  var letras=[], ordem=[], prox=0, chegou=0, voos=[], ultima=0, iNota=0, part=[], raios=[], dica=null, jogou=0;
  var fim=0, alvo=[], fundo=null, folha=null, glifos={}, cabF=20, cabY=0, treme=0;
  var pal=o.msg.split(' ').map(letrasDe), mus=MUS[o.oca];
  pal.forEach(function(p,i){ p.forEach(function(ch){ letras.push({ch:ch,p:i,on:false,t:0,cor:0,x:0,y:0,w:0}); }); });
  ordem=letras.map(function(_,i){return i;}); embaralha(ordem);
  var porDoce=Math.max(1,Math.ceil(letras.length/26)), porLance=Math.max(3,Math.ceil(letras.length/5)), cota=0;   // no máximo 1/5 do recado por jogada: até "Casa comigo?" tem suspense

  function embaralha(a){ for(var i=a.length-1;i>0;i--){ var j=Math.random()*(i+1)|0,t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function sorteia(){ return TIPOS[Math.random()*TIPOS.length|0]; }
  function doce(k,r,c,y){ return {k:k,x:c,y:y==null?r:y,vy:0,r:r,c:c,amassa:0,some:0,gira:Math.random()*6}; }

  function mede(w,h,d){
    var cab,pe; W=w; H=h; dpr=d||Math.min(window.devicePixelRatio||1,2); cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr);
    cab=Math.max(34,Math.min(58,H*.075)); pe=(H<600?8:Math.min(26,H*.03))+(o.pe||0); cabY=(o.topo||0)+cab/2+4; cab+=o.topo||0;   // topo e pe: margem do vídeo
    S=Math.floor(Math.min((W-20)/N,(H-cab-pe-Math.max(112,H*.24)-20)/N)); bx=(W-S*N)/2; by=H-pe-S*N;
    cartao={x:Math.max(12,(W-Math.min(W-24,S*N*1.16))/2),y:cab+4,h:by-cab-4-20}; cartao.w=W-cartao.x*2;
    glifos={}; compoe(); pintaFundo(); pintaFolha(); cabF=Math.min(24,W/16); g.font=fonte(cabF); while(g.measureText(o.cab).width>W-64&&cabF>12) g.font=fonte(--cabF); if(fim) armaFinal();
  }
  function fonte(f){ return '400 '+f+'px "Lilita One","Baloo 2","Trebuchet MS",sans-serif'; }
  function compoe(){
    var mw=cartao.w-34, mh=cartao.h-30, f, lin, x, y, i;
    for(f=Math.min(56,mh*.6);f>=11;f--){
      g.font=fonte(f); lin=[[]]; x=0; i=0;
      pal.forEach(function(p){ var ws=p.map(function(ch){ return Math.max(g.measureText(ch).width,f*.3)+f*.07; }), tot=ws.reduce(function(a,b){return a+b;},0);
        if(x&&x+f*.34+tot>mw){ lin.push([]); x=0; } else if(x) x+=f*.34;
        p.forEach(function(ch,j){ if(x+ws[j]>mw&&x){ lin.push([]); x=0; } letras[i].w=ws[j]; letras[i].x=x; lin[lin.length-1].push(letras[i]); x+=ws[j]; i++; }); });
      if(lin.length*f*1.24<=mh) break;
    }
    y=cartao.y+cartao.h/2-(lin.length-1)*f*1.24/2;
    lin.forEach(function(l,j){ if(!l.length) return; var u=l[l.length-1],dx=cartao.x+cartao.w/2-(u.x+u.w)/2; l.forEach(function(q){ q.x+=dx+q.w/2; q.y=y+j*f*1.24; }); });
    cartao.f=f;
  }
  function pintaFundo(){
    var c=document.createElement('canvas'),f,k,i,r; c.width=W*dpr; c.height=H*dpr; f=c.getContext('2d'); f.scale(dpr,dpr);
    k=f.createLinearGradient(0,0,W*.35,H); k.addColorStop(0,FUNDOS[o.oca][0]); k.addColorStop(1,FUNDOS[o.oca][1]); f.fillStyle=k; f.fillRect(0,0,W,H);
    k=f.createRadialGradient(W/2,H*.2,10,W/2,H*.2,H*.6); k.addColorStop(0,'rgba(255,255,255,.22)'); k.addColorStop(1,'rgba(255,255,255,0)'); f.fillStyle=k; f.fillRect(0,0,W,H);
    for(i=0;i<16;i++){ r=8+(i*37%40); f.globalAlpha=.05+.05*(i%3); f.fillStyle='#fff'; f.beginPath(); f.arc((i*97+31)%W,(i*173+50)%H,r,0,7); f.fill(); }
    f.globalAlpha=1; f.fillStyle='rgba(24,6,44,.5)'; caixa(f,bx-7,by-7,S*N+14,S*N+14,20); f.fill(); f.lineWidth=2.5; f.strokeStyle='rgba(255,255,255,.34)'; f.stroke();
    for(i=0;i<N*N;i++) if(((i/N|0)+i%N)%2){ f.fillStyle='rgba(255,255,255,.055)'; caixa(f,bx+i%N*S+1,by+(i/N|0)*S+1,S-2,S-2,10); f.fill(); }
    fundo=c;
  }
  function caixa(f,x,y,w,h,r){ f.beginPath(); f.moveTo(x+r,y); f.arcTo(x+w,y,x+w,y+h,r); f.arcTo(x+w,y+h,x,y+h,r); f.arcTo(x,y+h,x,y,r); f.arcTo(x,y,x+w,y,r); f.closePath(); }
  // o cartão é um biscoito com borda de glacê
  function glifo(ch,cor){ var k=ch+cor+cartao.f+'/'+dpr,c=glifos[k],f=cartao.f,x; if(!c){ c=glifos[k]=document.createElement('canvas'); g.font=fonte(f); c.width=Math.ceil((g.measureText(ch).width+f*.5)*dpr); c.height=Math.ceil(f*1.5*dpr); x=c.getContext('2d'); x.scale(dpr,dpr); x.font=fonte(f); x.textAlign='center'; x.textBaseline='middle'; x.lineJoin='round'; x.lineWidth=f*.2; x.strokeStyle='#fff'; x.strokeText(ch,c.width/dpr/2,f*.79); x.fillStyle=CORES[cor]; x.fillText(ch,c.width/dpr/2,f*.79); } return c; }
  function tampa(l){ var f=cartao.f,w=Math.max(4,l.w-f*.1),k='#'+w.toFixed(1)+f+'/'+dpr,c=glifos[k],x; if(!c){ c=glifos[k]=document.createElement('canvas'); c.width=Math.ceil(w*dpr); c.height=Math.ceil(f*.86*dpr); x=c.getContext('2d'); x.scale(dpr,dpr); x.fillStyle='rgba(176,104,36,.3)'; caixa(x,0,0,w,f*.86,Math.min(f*.2,w*.3)); x.fill(); x.fillStyle='rgba(255,255,255,.5)'; caixa(x,w*.08,f*.06,w*.84,f*.2,Math.min(f*.09,w*.2)); x.fill(); } return c; }
  function pintaFolha(){
    var c=document.createElement('canvas'),f,q=cartao,b=9,x,y,n,i; c.width=W*dpr; c.height=(q.y+q.h+24)*dpr; f=c.getContext('2d'); f.scale(dpr,dpr);
    function borda(cor,dy,r){ f.fillStyle=cor; n=Math.round((q.w-24)/19); for(i=0;i<=n;i++){ x=q.x+12+(q.w-24)*i/n; [q.y+b,q.y+q.h-b].forEach(function(yy){ f.beginPath(); f.arc(x,yy+dy,r,0,7); f.fill(); }); }
      n=Math.max(2,Math.round((q.h-24)/19)); for(i=0;i<=n;i++){ y=q.y+12+(q.h-24)*i/n; [q.x+b,q.x+q.w-b].forEach(function(xx){ f.beginPath(); f.arc(xx,y+dy,r,0,7); f.fill(); }); } caixa(f,q.x+4,q.y+4+dy,q.w-8,q.h-8,20); f.fill(); }
    borda('rgba(20,2,40,.34)',6,11.5); borda('#fff',0,11.5);
    var k=f.createLinearGradient(0,q.y,0,q.y+q.h); k.addColorStop(0,'#fff3d6'); k.addColorStop(1,'#ffdfae'); f.fillStyle=k; caixa(f,q.x+11,q.y+11,q.w-22,q.h-22,15); f.fill(); f.lineWidth=2; f.strokeStyle='rgba(190,120,50,.28)'; f.stroke();
    folha=c;
  }

  /* --- tabuleiro --- */
  function trincas(){ var o=[],r,c,k,n; function anda(h){ for(r=0;r<N;r++) for(c=0;c<N;c+=n){ k=h?m[r][c].k:m[c][r].k; n=1; while(c+n<N&&(h?m[r][c+n].k:m[c+n][r].k)===k) n++; if(n>=3){ var cel=[]; for(var i=0;i<n;i++) cel.push(h?[r,c+i]:[c+i,r]); o.push({cel:cel,k:k,n:n,h:h}); } } } anda(true); anda(false); return o; }
  function inverte(a,b){ var t=m[a[0]][a[1]]; m[a[0]][a[1]]=m[b[0]][b[1]]; m[b[0]][b[1]]=t; }
  function lances(){ var l=[],r,c; for(r=0;r<N;r++) for(c=0;c<N;c++) [[0,1],[1,0]].forEach(function(d){ var b=[r+d[0],c+d[1]],a=[r,c],t; if(b[0]>=N||b[1]>=N) return; inverte(a,b); t=trincas(); inverte(a,b); if(t.length) l.push({a:a,b:b,v:t.reduce(function(s,x){return s+x.n*(x.n>3?2:1);},0)}); }); return l.sort(function(x,y){return y.v-x.v;}); }
  function enche(){ var t=0,r,c;
    do{ m=[]; for(r=0;r<N;r++){ m.push([]); for(c=0;c<N;c++) m[r].push(doce(sorteia(),r,c,r-N-2-Math.random()*.8)); }
      if(!jogou){ var k=sorteia(),z=TIPOS[(TIPOS.indexOf(k)+1)%5]; m[3][1].k=m[3][2].k=m[3][4].k=m[2][3].k=k; m[3][3].k=z; }   // o primeiro lance já junta quatro
      t++; } while((trincas().length||lances().length<3)&&t<400);
    fase='cai'; }

  function cai(){ var r,c,n; for(c=0;c<N;c++){ n=0; for(r=N-1;r>=0;r--){ if(!m[r][c]) n++; else if(n){ m[r+n][c]=m[r][c]; m[r+n][c].r=r+n; m[r][c]=null; } } for(r=0;r<n;r++) m[r][c]=doce(sorteia(),r,c,r-n-.6); } fase='cai'; ft=0; }

  function limpa(ts){
    var s={},lista=[],pri=[],i;
    function poe(r,c){ var k=r*N+c; if(!s[k]){ s[k]=1; lista.push([r,c]); } }
    ts.forEach(function(t){ t.cel.forEach(function(x){ poe(x[0],x[1]); }); });
    pri=lista.slice();
    ts.forEach(function(t){ if(t.n>=4){ var r=t.cel[0][0],c=t.cel[0][1]; raios.push({h:t.h,i:t.h?r:c,k:t.k,t:tempo}); for(i=0;i<N;i++) t.h?poe(r,i):poe(i,c); treme=REDUZ?0:.28; o.som&&o.som.raio(0); }
      if(t.n>=5) for(i=0;i<N*N;i++) if(m[i/N|0][i%N].k===t.k) poe(i/N|0,i%N); });
    lista.forEach(function(x){ m[x[0]][x[1]].some=.001; for(i=0;i<5;i++) fagulha(bx+(x[1]+.5)*S,by+(x[0]+.5)*S,m[x[0]][x[1]].k,1); });
    solta(pri.concat(lista.slice(pri.length))); o.som&&o.som.pop(0,1); fase='limpa'; ft=0;
  }
  // os doces que estouram viram letras, que pousam no ritmo da música
  function solta(cel){
    var n=Math.min(ordem.length-prox,cel.length*porDoce,cota),i,x,d,t1; cota-=n; if(n>0) maisBaixo();
    for(i=0;i<n;i++){ x=cel[i%cel.length]; d=mus.notas[iNota%mus.notas.length]; iNota++;
      t1=Math.max(tempo+.55,ultima); ultima=t1+Math.min(d[1]*mus.u,.42)*(t1-tempo>2?.6:1);
      voos.push({sx:bx+(x[1]+.5)*S,sy:by+(x[0]+.5)*S,k:m[x[0]][x[1]].k,i:ordem[prox++],t0:tempo+.12,t1:t1,nota:d[0],cv:(Math.random()-.5)*W*.5}); }
  }
  function maisBaixo(){ var i,t=0,a=mus.a.split(' '); for(i=0;i<iNota%mus.notas.length;i++) t+=mus.notas[i][1]; var ac=a[Math.max(0,Math.floor((t-(mus.p||0))/mus.c))%a.length]; o.som&&o.som.baixo(midi(ac.replace('m','')+'3')-12,.02,.8,.8); }
  function fagulha(x,y,k,v){ if(part.length>(REDUZ?40:220)) return; var a=Math.random()*6.283,q=(40+Math.random()*190)*v; part.push({x:x,y:y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-60,k:k,t:0,d:.45+Math.random()*.5,r:1.6+Math.random()*3.4}); }

  function tenta(a,b){ if(b[0]<0||b[1]<0||b[0]>=N||b[1]>=N) return; dica=null; parado=0; marcado=null; if(fase!=='livre'){ fila=[a,b]; return; } troca={a:a,b:b,volta:false}; fase='troca'; ft=0; }

  function passo(dt){
    var i,p,r,c,d,ok,e;
    tempo+=dt; ft+=dt; treme=Math.max(0,treme-dt);
    for(i=part.length-1;i>=0;i--){ p=part[i]; p.t+=dt; if(p.t>p.d){ part.splice(i,1); continue; } p.vy+=(p.leve?26:420)*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.leve){ p.vx*=1-1.6*dt; p.vy*=1-1.2*dt; } }
    raios=raios.filter(function(x){return tempo-x.t<.4;});
    for(i=voos.length-1;i>=0;i--){ p=voos[i]; if(tempo>=p.t1){ e=letras[p.i]; e.on=true; e.t=tempo; e.cor=p.k; chegou++; voos.splice(i,1); o.som&&o.som.nota(p.nota,0,.9); for(c=0;c<4;c++) fagulha(e.x,e.y,p.k,.55); if(chegou===letras.length&&!fim) acaba(); } }
    if(fim){ final(dt); return; }
    if(fase==='troca'){ if(ft>=.15){ var t=troca; inverte(t.a,t.b); poeNoLugar(t.a); poeNoLugar(t.b); if(t.volta){ fase='livre'; troca=null; }
        else{ var ts=trincas(); if(ts.length){ if(!jogou) o.comecou&&o.comecou(); jogou++; troca=null; cota=porLance; limpa(ts); } else{ troca={a:t.a,b:t.b,volta:true}; ft=0; o.som&&o.som.nao(0); } } } }
    else if(fase==='limpa'){ for(r=0;r<N;r++) for(c=0;c<N;c++) if(m[r][c].some) m[r][c].some=Math.min(1,ft/.2); if(ft>=.2){ for(r=0;r<N;r++) for(c=0;c<N;c++) if(m[r][c].some) m[r][c]=null; cai(); } }
    else if(fase==='cai'){ ok=true; for(r=0;r<N;r++) for(c=0;c<N;c++){ d=m[r][c]; if(d.y<r){ d.vy+=46*dt; d.y+=d.vy*dt; if(d.y>=r){ d.y=r; d.vy=0; d.amassa=1; } else ok=false; } else d.y=r; }
      if(ok){ var q=trincas(); if(q.length) limpa(q); else if(!lances().length) enche(); else{ fase='livre'; parado=0; if(fila){ var f=fila; fila=null; tenta(f[0],f[1]); } } } }
    else if(!o.parado){ parado+=dt; if(!dica&&prox<ordem.length&&parado>(o.auto?.35:jogou?4.5:1.1)){ var l=lances(); dica=l[0]&&{a:l[0].a,b:l[0].b,t:tempo}; } if(o.auto&&dica&&tempo-dica.t>.62) tenta(dica.a,dica.b); if(prox<ordem.length&&parado>9&&o.demora){ o.demora(); } }
    for(r=0;r<N;r++) for(c=0;c<N;c++) if(m[r][c]&&m[r][c].amassa) m[r][c].amassa=Math.max(0,m[r][c].amassa-dt*4.5);
  }
  function poeNoLugar(a){ var d=m[a[0]][a[1]]; d.r=a[0]; d.c=a[1]; d.x=a[1]; d.y=a[0]; }

  /* --- final --- */
  function acaba(){ fim=tempo; armaFinal(); if(o.som) o.som.festa(o.oca,.35); o.fim&&o.fim(mus.total+.35); }
  function armaFinal(){
    var area={x:bx,y:by+4,w:S*N,h:Math.max(120,S*N-(o.reserva||0))}, q=pontos(o.oca,o.oca==='ano'?128:60), esc=Math.min(area.w/q.prop,area.h), t=esc*q.passo*1.22, r, c, i, todos=[];
    if(!alvo.length){ for(r=0;r<N;r++) for(c=0;c<N;c++) if(m[r]&&m[r][c]) todos.push({k:m[r][c].k,sx:bx+(c+.5)*S,sy:by+(m[r][c].y+.5)*S,s0:S}); embaralha(todos);
      while(todos.length<q.length) todos.push({k:sorteia(),sx:Math.random()*W,sy:H+S,s0:S*.7}); alvo=todos.slice(0,q.length); }
    alvo.forEach(function(a,j){ i=q[Math.min(j,q.length-1)]; a.x=area.x+(area.w-esc*q.prop)/2+i[0]*esc; a.y=area.y+(area.h-esc)/2+i[1]*esc; a.s=t; a.k2=i[2]; a.d=.1+(i[0]/q.prop)*.5+Math.random()*.2; });
  }
  function final(dt){ var t=tempo-fim,i;
    if(t<mus.total+2&&!REDUZ){ if(Math.random()<dt*2.6){ var x=W*(.12+Math.random()*.76),y=H*(.06+Math.random()*.3),k=sorteia(); for(i=0;i<30&&part.length<420;i++){ var a=i/30*6.283,v=70+Math.random()*90; part.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,k:Math.random()<.25?2:k,t:0,d:.9+Math.random()*.7,r:1.8+Math.random()*2,leve:true}); } if(Math.random()<.5&&o.som) o.som.fogo(0); }
      if(part.length<420&&Math.random()<dt*34) part.push({x:Math.random()*W,y:-8,vx:(Math.random()-.5)*50,vy:60+Math.random()*60,k:sorteia(),t:0,d:4,r:3+Math.random()*3,leve:true,papel:Math.random()*6}); } }

  /* --- desenho --- */
  function pinta(k,x,y,s,gira,ex,ey){ g.save(); g.translate(x,y); if(gira) g.rotate(gira); if(ex) g.scale(ex,ey); g.drawImage(IMG,k*128,0,128,128,-s/2,-s/2,s,s); g.restore(); }
  function suave(t){ return t<0?0:t>1?1:t*t*(3-2*t); }
  function elast(t){ return t>=1?1:1-Math.pow(2,-9*t)*Math.cos(t*13); }
  function desenha(){
    var i,p,r,c,d,x,y,s,t,e,h; if(!W) return;
    g.setTransform(dpr,0,0,dpr,0,0); g.drawImage(fundo,0,0,W,H);
    if(treme) g.translate(Math.sin(tempo*90)*treme*9,Math.cos(tempo*77)*treme*7);
    if(o.oca==='natal'&&!REDUZ){ g.fillStyle='rgba(255,255,255,.75)'; for(i=0;i<34;i++){ x=(i*83+Math.sin(tempo*.7+i)*16)%W; y=(i*131+tempo*(26+i%5*9))%(H+10)-5; g.beginPath(); g.arc(x,y,1.2+i%3*.8,0,7); g.fill(); } }
    if(o.oca==='ano'){ for(i=0;i<40;i++){ g.globalAlpha=.25+.6*Math.abs(Math.sin(tempo*1.3+i*2.1)); g.fillStyle=i%4?'#fff':'#ffd95e'; g.fillRect((i*83+17)%W,(i*149+9)%H,i%3+1,i%3+1); } g.globalAlpha=1; }
    // cabeçalho e cartão
    g.textAlign='center'; g.textBaseline='middle'; g.font=fonte(cabF);
    g.lineWidth=5; g.lineJoin='round'; g.strokeStyle='rgba(30,4,56,.55)'; g.strokeText(o.cab,W/2,cabY); g.fillStyle='#fff'; g.fillText(o.cab,W/2,cabY);
    e=fim?1+.025*Math.sin(Math.min(tempo-fim,mus.total)*4):1; g.save(); if(fim&&!REDUZ){ g.translate(W/2,cartao.y+cartao.h/2); g.scale(e,e); g.translate(-W/2,-cartao.y-cartao.h/2); }
    g.drawImage(folha,0,0,folha.width,folha.height,0,0,W,folha.height/dpr);
    letras.forEach(function(l,i){ var f=cartao.f,q,z; if(!l.on){ z=tampa(l); g.drawImage(z,l.x-z.width/dpr/2,l.y-f*.43,z.width/dpr,z.height/dpr); return; }
      q=elast(Math.min(1,(tempo-l.t)/.6)); y=l.y; if(fim) y-=Math.max(0,Math.sin((tempo-fim)*5-i*.35))*f*.09*(tempo-fim<mus.total+1?1:0); z=glifo(l.ch,l.cor); q=(.3+.7*q)/dpr; g.drawImage(z,l.x-z.width*q/2,y-z.height*q/2,z.width*q,z.height*q); });
    g.restore();
    if(!fim){
      g.save(); g.beginPath(); g.rect(bx-7,by-7,S*N+14,S*N+14); g.clip();
      for(r=0;r<N;r++) for(c=0;c<N;c++){ d=m[r]&&m[r][c]; if(!d) continue; x=c; y=d.y; s=S*.94; t=0;
        if(troca){ var u=suave(ft/.15),va=troca.a,vb=troca.b; if(r===va[0]&&c===va[1]){ x+=(vb[1]-c)*u; y+=(vb[0]-r)*u; } else if(r===vb[0]&&c===vb[1]){ x+=(va[1]-c)*u; y+=(va[0]-r)*u; } }
        if(d.some){ s*=d.some<.4?1+d.some*.6:(1.24)*(1-(d.some-.4)/.6); t=d.some*.5; }
        if(dica&&fase==='livre'&&((r===dica.a[0]&&c===dica.a[1])||(r===dica.b[0]&&c===dica.b[1]))) t=Math.sin(tempo*9)*.1;
        if(marcado&&marcado[0]===r&&marcado[1]===c) s*=1.1+.05*Math.sin(tempo*10);
        if(s>1) pinta(d.k,bx+(x+.5)*S,by+(y+.5)*S+d.amassa*S*.05,s,t,1+d.amassa*.1,1-d.amassa*.12); }
      raios.forEach(function(z){ var u=(tempo-z.t)/.4,a=1-u,l=S*(.5-u*.3); g.globalAlpha=a; g.fillStyle=CLARAS[z.k]; if(z.h) g.fillRect(bx-7,by+(z.i+.5)*S-l/2,S*N+14,l); else g.fillRect(bx+(z.i+.5)*S-l/2,by-7,l,S*N+14); g.fillStyle='#fff'; if(z.h) g.fillRect(bx-7,by+(z.i+.5)*S-l/6,S*N+14,l/3); else g.fillRect(bx+(z.i+.5)*S-l/6,by-7,l/3,S*N+14); });
      g.globalAlpha=1; g.restore();
      if(dica&&fase==='livre'){ var w=((tempo-dica.t)%1.25)/.75,q=suave(Math.min(1,w)); x=bx+(dica.a[1]+(dica.b[1]-dica.a[1])*q+.5)*S; y=by+(dica.a[0]+(dica.b[0]-dica.a[0])*q+.5)*S; dedo(x,y,w>1.35?Math.max(0,1-(w-1.35)*4):1); }
    } else alvo.forEach(function(a,i){ var u=suave((tempo-fim-a.d)/.75),b=u>=1?Math.max(0,Math.sin((tempo-fim)*6.2-a.x*.03)):0; pinta(u<.5?a.k:a.k2,a.sx+(a.x-a.sx)*u,a.sy+(a.y-a.sy)*u-Math.sin(u*3.14)*S*.8-b*a.s*.1,a.s0*.94+(a.s-a.s0*.94)*u,(1-u)*Math.sin(i)*2+b*.08,a.k===a.k2?1:Math.max(.05,Math.abs(Math.cos(u*3.1416))),1); });
    voos.forEach(function(v){ var l=letras[v.i],u=Math.max(0,(tempo-v.t0)/(v.t1-v.t0)),q=u<.0?0:u*u*(3-2*u),mx=(v.sx+l.x)/2+v.cv*(1-u),my=Math.min(v.sy,l.y)+(v.sy-l.y)*.35,a=1-q; x=a*a*v.sx+2*a*q*mx+q*q*l.x; y=a*a*v.sy+2*a*q*my+q*q*l.y; s=S*.62+(cartao.f*.95-S*.62)*q; g.globalAlpha=.35; g.fillStyle=CLARAS[v.k]; g.beginPath(); g.arc(x,y,s*.62,0,7); g.fill(); g.globalAlpha=1; pinta(v.k,x,y,s,u*7); if(!REDUZ&&Math.random()<.4&&part.length<200) part.push({x:x,y:y,vx:0,vy:20,k:v.k,t:0,d:.35,r:2.2,leve:true}); });
    for(i=0;i<part.length;i++){ p=part[i]; g.globalAlpha=Math.max(0,1-p.t/p.d); g.fillStyle=CLARAS[p.k]; if(p.papel!=null){ g.save(); g.translate(p.x,p.y); g.rotate(p.papel+tempo*3); g.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2); g.restore(); } else{ g.beginPath(); g.arc(p.x,p.y,p.r*(1-p.t/p.d*.6),0,7); g.fill(); } }
    g.globalAlpha=1;
  }
  function dedo(x,y,a){ g.save(); g.globalAlpha=a; g.translate(x+S*.12,y+S*.14); g.fillStyle='rgba(255,255,255,.4)'; g.beginPath(); g.arc(-S*.12,-S*.14,S*.3,0,7); g.fill(); g.rotate(-.35); g.fillStyle='#fff'; g.strokeStyle='#43206e'; g.lineWidth=2.5; g.lineJoin='round'; g.beginPath(); var u=S/56; [[-6,-8],[-6,-14],[6,-14],[6,-8],[6,12],[20,15],[24,22],[21,40],[-7,40],[-20,22],[-14,16],[-6,22]].forEach(function(p,i){ g[i?'lineTo':'moveTo'](p[0]*u,p[1]*u); }); g.closePath(); g.fill(); g.stroke(); g.restore(); }

  /* --- dedo e mouse --- */
  function cel(e){ var b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height,c=Math.floor((x-bx)/S),r=Math.floor((y-by)/S); return {x:x,y:y,r:r,c:c,ok:r>=0&&c>=0&&r<N&&c<N}; }
  function baixa(e){ var p=cel(e); if(fim||!p.ok) return; e.preventDefault(); try{cv.setPointerCapture(e.pointerId);}catch(x){} toque=p; parado=0; dica=null; if(marcado&&Math.abs(marcado[0]-p.r)+Math.abs(marcado[1]-p.c)===1){ tenta(marcado,[p.r,p.c]); toque=null; } }
  function move(e){ if(!toque) return; var p=cel(e),dx=p.x-toque.x,dy=p.y-toque.y,l=S*.32; if(Math.abs(dx)<l&&Math.abs(dy)<l) return; var a=[toque.r,toque.c]; toque=null; tenta(a,Math.abs(dx)>Math.abs(dy)?[a[0],a[1]+(dx>0?1:-1)]:[a[0]+(dy>0?1:-1),a[1]]); }
  function sobe(){ if(toque){ marcado=marcado&&marcado[0]===toque.r&&marcado[1]===toque.c?null:[toque.r,toque.c]; toque=null; } }
  if(!o.auto){ cv.addEventListener('pointerdown',baixa); cv.addEventListener('pointermove',move); cv.addEventListener('pointerup',sobe); cv.addEventListener('pointercancel',function(){toque=null;}); }

  function revela(){ while(prox<ordem.length) prox++; voos=[]; letras.forEach(function(l,i){ if(!l.on){ l.on=true; l.cor=TIPOS[i%5]; l.t=tempo; } }); chegou=letras.length; if(!fim) acaba(); }
  enche();
  return {acorda:function(){ parado=.6; },mede:mede,passo:passo,desenha:desenha,revela:revela,estado:function(){ return {fase:fase,jogou:jogou,chegou:chegou,letras:letras.length,fim:!!fim,lance:fase==='livre'&&!fim?lances()[0]:null,S:S,bx:bx,by:by,cartao:cartao,H:H}; }};
}

/* ---------- link: #De.Para.3 (frase pronta) ou #De.Para.x... (frase escrita). O recado não passa por servidor nenhum. ---------- */
function codifica(s){ var r=''; new TextEncoder().encode(s).forEach(function(b){ r+=String.fromCharCode(b); }); return btoa(r).replace(/=+$/,'').replace(/Z/g,'Z2').replace(/\+/g,'Z0').replace(/\//g,'Z1'); }
function decodifica(s){ s=s.replace(/Z([012])/g,function(_,d){ return '+/Z'[d]; }); return new TextDecoder().decode(Uint8Array.from(atob(s),function(c){ return c.charCodeAt(0); })); }
// recado é só texto: sem link e sem telefone, para ninguém usar isto em golpe
function apara(s,n){ s=String(s||'').replace(/[\u0000-\u001f\u007f\u200b\u200c\u200e\u200f\u2028-\u202e\u2066-\u2069]/g,' ').replace(/(https?:\/\/|www\.)\S*/gi,' ').replace(/\b[\w-]+(\.[\w-]+)+\/\S*/g,' ').replace(/\b[\w-]+(\.[\w-]+)*\.(com|net|org|app|link|site|online|shop|store|xyz)\b\S*/gi,' ').replace(/[+(]*\d[\d\s().-]{6,}\d/g,function(m){ return m.replace(/\D/g,'').length>8?' ':m; }).replace(/\s+/g,' ').trim(); return letrasDe(s).slice(0,n).join('').trim(); }
function nome(s){ return apara(s,18).replace(/[.#]/g,'').trim(); }
function lePagina(h){ try{ var p=h.replace(/^#/,'').split('.'),i,msg; if(p.length!==3) return null; i=/^\d{1,2}$/.test(p[2])?+p[2]-1:-1; msg=i>=0?D.ocas[D.oca].m[i]:p[2][0]==='x'?apara(decodifica(p[2].slice(1)),MAX):p[2]==='r'?T.resposta:null; return msg?{de:nome(decodeURIComponent(p[0])),para:nome(decodeURIComponent(p[1])),msg:msg}:null; }catch(e){ return null; } }
var MAX=90;
function escreve(oca,de,para,msg){ var i=D.ocas[oca].m.indexOf(msg),c=msg===T.resposta?'r':i>=0?String(i+1):'x'+codifica(msg); return location.origin+D.ocas[oca].p+'#'+encodeURIComponent(nome(de))+'.'+encodeURIComponent(nome(para))+'.'+c; }
function frase(base,de,para){ return T[base+(de&&para?'N':de?'De':para?'Para':'0')].replace('{de}',de).replace('{para}',para); }

/* ---------- contagem anônima: só soma quantas vezes cada passo aconteceu ---------- */
var CONTA={abriu:'open',comecou:'lv1_start',leu:'lv1_win',pulou:'lv1_lose',criou:'lv2_start',mandou:'lv2_win',respondeu:'lv3_start',loja:'lv3_win',filmou:'lv4_start',postou:'lv4_win'};
function conta(q){ try{ var e={}; e[CONTA[q]]=1; if(D.conta&&/github\.io$/.test(location.hostname)) fetch(D.conta.u+'/rest/v1/rpc/count_events',{method:'POST',keepalive:true,headers:{apikey:D.conta.k,'Content-Type':'application/json'},body:JSON.stringify({p_version:D.conta.v,p_events:e})}).catch(function(){}); }catch(x){} }

/* ---------- página ---------- */
window.Recado={Jogo:Jogo,Som:Som,MUS:MUS,codifica:codifica,decodifica:decodifica,apara:apara,lePagina:lePagina,escreve:escreve,carrega:carrega,frase:frase};
function carrega(){ return Promise.all([new Promise(function(ok,no){ if(IMG) return ok(); var i=new Image(); i.onload=function(){ IMG=i; ok(); }; i.onerror=no; i.src=A+'doces.webp'; }),document.fonts&&document.fonts.load('40px "Lilita One"','Aá').catch(function(){})]); }
if(!D||window.RECADO_SO_MOTOR) return;
var $=function(s){ return document.querySelector(s); }, raiz=document.documentElement;
var ac=null, som=null, aoVivo=null, memoria={};
try{ memoria=JSON.parse(localStorage.getItem('recado')||'{}')||{}; }catch(e){}
function lembra(){ try{ localStorage.setItem('recado',JSON.stringify(memoria)); }catch(e){} }

function ligaSom(){ try{ if(!ac){ ac=new (window.AudioContext||window.webkitAudioContext)(); som=Som(ac); } if(ac.state==='suspended') ac.resume(); }catch(e){}
  if(!som) return null; var v={}; ['nota','baixo'].forEach(function(k){ v[k]=function(x,q,a,b){ som[k](x,ac.currentTime+q,a,b); }; }); v.pop=function(q,a){ som.pop(ac.currentTime+q,a); }; ['nao','raio','fogo'].forEach(function(k){ v[k]=function(q){ som[k](ac.currentTime+q); }; }); v.festa=function(x,q){ return som.festa(x,ac.currentTime+q); }; return v; }

function roda(j){ var u=0,vivo=true; (function q(t){ if(!vivo) return; var dt=Math.min(.136,(t-u)/1000||0); u=t; for(;dt>0;dt-=.034) j.passo(Math.min(dt,.034)); j.desenha(); requestAnimationFrame(q); })(0); return function(){ vivo=false; }; }

/* ler */
function abreRecado(r,previa,repete){
  raiz.className='lendo'; var cena=$('#cena'), cv=novaTela($('#tela')), j=null, para=null;
  cena.className='abrindo'; $('#abre h2').textContent=frase('chegou',r.de,r.para); $('#ler').hidden=true; $('#fim').className=''; $('#lido').textContent='';
  $('#responder').textContent=previa?T.zap:r.de?T.responder:T.fazer; $('#sai').hidden=!previa;
  function soma(q){ if(!previa&&!repete) conta(q); }
  soma('abriu');
  var opt={msg:r.msg,oca:D.oca,cab:frase('cab',r.de,r.para),som:null,parado:true,reserva:Math.min(170,window.innerHeight*.24),
    comecou:function(){ soma('comecou'); }, demora:function(){ $('#ler').hidden=false; poeLer(); },
    fim:function(){ $('#ler').hidden=true; soma('leu'); $('#lido').textContent=r.msg; setTimeout(function(){ $('#fim').className='mostra'; },REDUZ?200:1900); }};
  function poeLer(){ var c=j.estado().cartao; $('#ler').style.top=(c.y+c.h-14)+'px'; }   // na borda do cartão, sem cobrir doce
  function mede(){ var b=cena.getBoundingClientRect(); if(b.width&&b.height){ j.mede(b.width,b.height); poeLer(); } }
  var pronto=carrega().then(function(){ j=Jogo(cv,opt); mede(); window.onresize=mede; para=roda(j); aoVivo=j; });
  function comeca(){ cena.className='jogando'; opt.som=ligaSom(); opt.parado=false; pronto.then(function(){ j.acorda(); }); }
  $('#abrir').onclick=comeca; $('#ler').onclick=function(){ if(j){ soma('pulou'); j.revela(); } };
  $('#guarda').onclick=function(){ fazVideo(r); }; $('#denovo').onclick=function(){ para&&para(); abreRecado(r,previa,true); $('#abrir').click(); };
  $('#sai').onclick=function(){ para&&para(); aoVivo=null; fechaCena(); };
  $('#responder').onclick=function(){ para&&para(); aoVivo=null; if(!previa){ conta('respondeu'); $('#de').value=r.para||memoria.de||''; $('#para').value=r.de||''; poeFrase(r.de?T.resposta:D.ocas[D.oca].m[0]); history.pushState(null,'',D.ocas[D.oca].p); } fechaCena(); $('#oficina').scrollIntoView(); if(previa) $('#zap').click(); };
}
function novaTela(v){ var n=v.cloneNode(false); v.parentNode.replaceChild(n,v); return n; }
function fechaCena(){ window.onresize=null; if(ac) ac.suspend(); raiz.className=''; criar(); }

/* vídeo: feito no próprio aparelho, só quando pedem (video.js) */
var MACA=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1), CEL=MACA||/Android/i.test(navigator.userAgent), filmeVez=0;
async function podeVideo(){   // pergunta ao aparelho antes de mostrar o botão: ninguém toca num botão que não funciona
  try{ if(!window.HTMLDialogElement||(CEL&&!(navigator.canShare&&navigator.canShare({files:[new File(['x'],'x.mp4',{type:'video/mp4'})]})))) return false;
    if(window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream&&MediaRecorder.isTypeSupported('video/mp4;codecs=avc1.42E01F,mp4a.40.2')) return true;
    return !!(window.VideoEncoder&&window.AudioEncoder)&&(await AudioEncoder.isConfigSupported({codec:'mp4a.40.2',sampleRate:44100,numberOfChannels:2,bitrate:128000})).supported&&(await VideoEncoder.isConfigSupported({codec:'avc1.42001f',width:720,height:1280,bitrate:2800000,framerate:30})).supported; }catch(e){ return false; }
}
function fazVideo(r){
  var vez=++filmeVez, c=$('#cine'), v=c.querySelector('video'), barra=c.querySelector('i'), url='', contou=false;
  function mostra(pronto){ $('#cineT').textContent=pronto?T.videoPronto:T.videoFaz; barra.parentNode.hidden=pronto; v.hidden=!pronto; $('#posta').hidden=!pronto||!CEL; $('#baixa').hidden=!pronto||CEL; }
  function postou(){ if(!contou){ contou=true; conta('postou'); } }
  mostra(false); barra.style.width='2%'; c.showModal(); conta('filmou'); ligaSom(); if(ac) ac.suspend(); demoPara&&demoPara(); demoVez++;
  c.onclose=function(){ filmeVez++; v.pause(); v.removeAttribute('src'); v.load(); if(url) URL.revokeObjectURL(url); if(raiz.className!=='lendo') demo(); };
  $('#fecha').onclick=function(){ c.close(); };
  (window.RecadoVideo?Promise.resolve():new Promise(function(ok,no){ var s=document.createElement('script'); s.src=A+'video.js?'+D.marca; s.onload=ok; s.onerror=no; document.head.appendChild(s); })).then(function(){
    return RecadoVideo(r,D.oca,{chegou:frase('chegou',r.de,r.para),cab:frase('cab',r.de,r.para),faca:T.faca,url:T.url,ac:ac},function(x){ if(vez!==filmeVez) throw new Error('parou'); barra.style.width=Math.max(2,Math.round(x*100))+'%'; });
  }).then(function(b){ if(vez!==filmeVez) return; var f=new File([b],'sweetry-recado.mp4',{type:'video/mp4'}); url=URL.createObjectURL(f); v.src=url; $('#baixa').href=url; mostra(true); var p=v.play(); p&&p.catch(function(){ v.muted=true; p=v.play(); p&&p.catch(function(){}); });
    $('#baixa').onclick=postou; $('#posta').onclick=function(){ v.pause(); navigator.share({files:[f],text:T.convite+' '+location.origin+D.ocas[D.oca].p}).then(postou,function(){}); };
  }).catch(function(e){ if(vez===filmeVez){ c.close(); aviso(T.videoErro,4200); } });
}

/* criar */
var demoPara=null, demoVez=0, pronto=false, mandou=false;
function demo(){ var cv=$('#demo'); if(!cv||raiz.className==='lendo') return; demoPara&&demoPara(); var vez=++demoVez; carrega().then(function(){ if(vez!==demoVez||raiz.className==='lendo') return; cv=novaTela(cv); var b=cv.getBoundingClientRect(), j=Jogo(cv,{msg:apara($('#txt').value,MAX)||D.ocas[D.oca].m[0],oca:D.oca,cab:frase('cab',nome($('#de').value),nome($('#para').value)),auto:true,fim:function(d){ setTimeout(function(){ if(vez===demoVez) demo(); },(d+2.2)*1000); }}); j.mede(b.width,b.height); demoPara=roda(j); }); }
function poeFrase(t){ $('#txt').value=t; conta90(); }
function conta90(){ $('#conta').textContent=letrasDe($('#txt').value).length+'/'+MAX; }
function aviso(t,ms){ var a=$('#aviso'); a.textContent=t; a.className='mostra'; clearTimeout(aviso.t); aviso.t=setTimeout(function(){ a.className=''; },ms||2600); }
// na página geral, a ocasião é a da época do ano
function epoca(){ var d=new Date(),m=d.getMonth()+1,q=d.getDate(); return m===12&&q<=25?'natal':m===12||(m===1&&q<=6)?'ano':(D.lang==='pt'?m===6&&q<=12:m===2&&q<=14)?'amor':'niver'; }
function trocaOca(k,quieto){
  var o=D.ocas[k], era=D.ocas[D.oca].m.concat(T.resposta).indexOf($('#txt').value)>=0; D.oca=k; document.body.style.setProperty('--a',FUNDOS[k][0]); document.body.style.setProperty('--b',FUNDOS[k][1]);
  document.querySelectorAll('#ocas a').forEach(function(a){ var e=a.dataset.k===k; a.className=e?'on':''; a.setAttribute('aria-current',e?'true':'false'); }); $('#h2').textContent=o.h2; $('#mus').textContent=o.mus; if(!quieto){ $('h1').textContent=o.h1; document.title=o.titulo; }
  var ul=$('#lista'); ul.textContent=''; o.m.forEach(function(f){ var li=document.createElement('li'),b=document.createElement('button'); b.type='button'; b.textContent=f; li.appendChild(b); ul.appendChild(li); });
  if(era||!$('#txt').value.trim()) poeFrase(o.m[0]); if(!quieto){ history.replaceState(null,'',o.p); demo(); }
}
function pega(){ var cru=$('#txt').value.replace(/\s+/g,' ').trim(), msg=apara(cru,MAX), de=nome($('#de').value), para=nome($('#para').value); if(!msg){ aviso(T.vazio); $('#txt').focus(); return null; } if(msg!==cru){ poeFrase(msg); aviso(T.limpa); } memoria.de=de; lembra(); return {de:de,para:para,msg:msg}; }
function criar(){
  if(!pronto){ pronto=true; if(memoria.de&&!$('#de').value) $('#de').value=memoria.de; if(!$('#txt').value) poeFrase(D.ocas[D.oca].m[0]); if(D.geral&&epoca()!==D.oca) trocaOca(epoca(),true); conta90();
    $('#ocas').addEventListener('click',function(e){ var a=e.target.closest('a'); if(a&&!e.ctrlKey&&!e.metaKey){ e.preventDefault(); trocaOca(a.dataset.k); } });
    $('#lista').addEventListener('click',function(e){ if(e.target.tagName==='BUTTON'){ poeFrase(e.target.textContent); demo(); $('#oficina').scrollIntoView({behavior:REDUZ?'auto':'smooth'}); } });
    $('#troca').onclick=function(){ var l=D.ocas[D.oca].m; poeFrase(l[(l.indexOf($('#txt').value)+1)%l.length]); demo(); };
    var adia; ['#txt','#de','#para'].forEach(function(s){ $(s).addEventListener('input',function(){ conta90(); clearTimeout(adia); adia=setTimeout(demo,900); }); });
    $('#zap').onclick=function(){ var p=pega(); if(!p) return; conta('mandou'); mandou=true; var a=document.createElement('a'); a.href='https://wa.me/?text='+encodeURIComponent(T[p.para?'zapN':'zap0'].replace('{para}',p.para)+' '+escreve(D.oca,p.de,p.para,p.msg)); a.target='_blank'; a.rel='noopener'; document.body.appendChild(a); a.click(); a.remove(); };
    $('#copia').onclick=function(){ var p=pega(); if(!p) return; var u=escreve(D.oca,p.de,p.para,p.msg); conta('mandou'); if(navigator.share&&/Android|iPhone|iPad/i.test(navigator.userAgent)) navigator.share({text:T[p.para?'zapN':'zap0'].replace('{para}',p.para)+' '+u}).catch(function(){}); else (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){ aviso(T.copiado); },function(){ window.prompt(T.copia,u); }); };
    $('#video').onclick=function(){ var p=pega(); if(p) fazVideo(p); };
    $('#ver').onclick=function(){ var p=pega(); if(p){ demoPara&&demoPara(); demoVez++; abreRecado(p,true); $('#abrir').click(); } };
    conta('criou'); }
  demo();
}
document.querySelectorAll('.loja').forEach(function(a){ if(MACA){ a.href='/play.html?src=recado'; var x=a.querySelector('span'); if(x) x.textContent=T.nav; else a.textContent=T.loja; } a.addEventListener('click',function(){ conta('loja'); }); });
document.addEventListener('visibilitychange',function(){ if(ac&&raiz.className==='lendo') document.hidden?ac.suspend():ac.resume(); if(mandou&&!document.hidden&&raiz.className===''){ mandou=false; aviso(T.mais,5200); } });
window.addEventListener('hashchange',function(){ location.reload(); });
window.addEventListener('popstate',function(){ if(location.hash.length>2) location.reload(); });
Recado.vivo=function(){ return aoVivo; };
podeVideo().then(function(sim){ if(sim) $('#video').hidden=$('#guarda').hidden=false; });
var r=lePagina(location.hash); if(r) abreRecado(r,false); else{ raiz.className=''; criar(); }
})();
