/* O recado vira vídeo (MP4 na vertical), feito no próprio aparelho: joga sozinho, desenha quadro a quadro e grava com a música.
   Nada sobe para servidor nenhum. Só é baixado quando a pessoa pede (recado.js).
   RecadoVideo({de,para,msg}, oca, {chegou,cab,faca,url, gancho,topo,pe}, avanco, escala) -> Promise de Blob
   gancho, topo e pe só os vídeos de divulgação usam (shorts.js): a frase da abertura e a margem dos botões do TikTok   */
(function(){
'use strict';
var FPS=30, SR=44100, L=360, A=640, ABRE=1.7, FINAL=8.8, CARTAZ=3.6;
var AVC=['avc1.42001f','avc1.42e01f','avc1.4d001f','avc1.64001f'], AAC='mp4a.40.2', TIPO_AO_VIVO='video/mp4;codecs=avc1.42E01F,mp4a.40.2';   // sem dizer qual, o Chrome grava VP9 e o WhatsApp pode recusar

function imagem(u){ return new Promise(function(ok){ var i=new Image(); i.onload=function(){ ok(i); }; i.onerror=function(){ ok(null); }; i.src=u; }); }
function suave(t){ return t<=0?0:t>=1?1:t*t*(3-2*t); }

/* ---------- a cena: o motor do recado mais a abertura, o endereço e o cartaz do final ---------- */
function Cena(r,oca,t,img,som,escala){
  var cv=document.createElement('canvas'), g=cv.getContext('2d'), agora=0, acabou=0, d=escala||2, pe=t.pe||58, base=A-pe+58;
  var o={msg:r.msg,oca:oca,cab:t.cab,auto:true,parado:true,som:som,topo:t.topo||34,pe:pe,reserva:0,fim:function(){ acabou=agora; }}, j=Recado.Jogo(cv,o); j.mede(L,A,d);
  function fonte(f){ return '400 '+f+'px "Lilita One","Baloo 2","Trebuchet MS",sans-serif'; }
  function caixa(x,y,w,h,q){ g.beginPath(); g.moveTo(x+q,y); g.arcTo(x+w,y,x+w,y+h,q); g.arcTo(x+w,y+h,x,y+h,q); g.arcTo(x,y+h,x,y,q); g.arcTo(x,y,x+w,y,q); g.closePath(); }
  function linhas(txt,f,larg){ var p=txt.split(' '),l=[''],i; g.font=fonte(f); for(i=0;i<p.length;i++){ var c=l[l.length-1]?l[l.length-1]+' '+p[i]:p[i]; if(g.measureText(c).width>larg&&l[l.length-1]) l.push(p[i]); else l[l.length-1]=c; } return l; }
  function texto(txt,y,f,larg,max,cor,borda){ var l; do l=linhas(txt,f,larg); while((l.length>max||l.some(function(x){ return g.measureText(x).width>larg; }))&&--f>12); g.textAlign='center'; g.textBaseline='middle'; g.lineJoin='round'; l.forEach(function(x,i){ var q=y+(i-(l.length-1)/2)*f*1.18; if(borda){ g.lineWidth=f*.2; g.strokeStyle=borda; g.strokeText(x,L/2,q); } g.fillStyle=cor; g.fillText(x,L/2,q); }); return l.length*f*1.18; }
  function quadro(dt){
    agora+=dt; if(o.parado&&agora>ABRE-.3){ o.parado=false; j.acorda(); }
    j.passo(dt); j.desenha(); g.setTransform(d,0,0,d,0,0);
    var e=j.estado(), meio=(e.by+e.by+e.S*6)/2, a, k;
    // endereço sempre à vista
    if(!acabou||agora-acabou<FINAL-CARTAZ){ g.font=fonte(15); k=g.measureText(t.url).width; g.fillStyle='rgba(24,6,44,.5)'; caixa(L/2-k/2-13,base-45,k+26,28,14); g.fill(); g.textAlign='center'; g.textBaseline='middle'; g.fillStyle='#fff'; g.fillText(t.url,L/2,base-30.5); }
    // abertura
    a=1-suave((agora-ABRE)/.35); if(a>0){ g.save(); g.globalAlpha=a; g.fillStyle='rgba(38,8,70,.66)'; g.fillRect(0,e.by-14,L,A-e.by+14); k=.92+.08*suave(agora/.3); g.translate(L/2,meio); g.scale(k,k); g.translate(-L/2,-meio); if(img.pandi) g.drawImage(img.pandi,L/2-74,e.by-52,148,148); texto(t.gancho||t.chegou,meio+52,40,L-36,3,'#fff','rgba(30,4,56,.9)'); g.restore(); }
    // cartaz do final
    if(acabou){ a=suave((agora-acabou-(FINAL-CARTAZ))/.45); if(a>0){ g.save(); g.translate(0,(1-a)*(A-e.by+30)); g.fillStyle='#fff6e4'; caixa(18,e.by-6,L-36,base-e.by-14,24); g.fill(); g.lineWidth=4; g.strokeStyle='#ffd95e'; g.stroke();
        if(img.pandi) g.drawImage(img.pandi,L/2-66,e.by+2,132,132); texto(t.faca,e.by+158,30,L-76,2,'#d81b60'); g.font=fonte(20); k=Math.min(1,(L-92)/g.measureText(t.url).width); g.font=fonte(20*k); k=g.measureText(t.url).width; g.fillStyle='#1fa84a'; caixa(L/2-k/2-18,e.by+206,k+36,44,22); g.fill(); g.fillStyle='#fff'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(t.url,L/2,e.by+229); if(base-e.by>350) [0,4,2,5,3].forEach(function(q,i){ var y=e.by+306-Math.abs(Math.sin((agora-acabou)*5-i*.5))*9; g.drawImage(img.doces,q*128,0,128,128,L/2-125+i*50,y-25,50,50); }); g.restore(); } }
    return acabou&&agora>=acabou+FINAL;
  }
  for(var q=0;q<30;q++) j.passo(1/30);   // o primeiro quadro já sai com os doces no lugar: é a capa do vídeo
  return {cv:cv,quadro:quadro,agora:function(){ return agora; },resta:function(){ var e=j.estado(); return acabou?.55+.45*Math.min(1,(agora-acabou)/FINAL):.55*e.chegou/e.letras; }};
}
/* anota cada som com a hora em que acontece, para tocar tudo de uma vez no fim */
function Caderno(hora){ var ev=[],s={ev:ev}; ['nota','baixo'].forEach(function(k){ s[k]=function(x,q,a,b){ ev.push([k,hora()+q,x,a,b]); }; }); s.pop=function(q,a){ ev.push(['pop',hora()+q,a]); }; ['nao','raio','fogo'].forEach(function(k){ s[k]=function(q){ ev.push([k,hora()+q]); }; }); s.festa=function(x,q){ ev.push(['festa',hora()+q,x]); }; return s; }
function toca(S,e){ if(e[0]==='nota'||e[0]==='baixo') S[e[0]](e[2],e[1],e[3],e[4]); else if(e[0]==='festa') S.festa(e[2],e[1]); else S[e[0]](e[1],e[2]); }
function some(S,t0,t1){ S.ganho.setValueAtTime(.85,t0); S.ganho.linearRampToValueAtTime(0.0001,t1); }

/* ---------- MP4: uma faixa de imagem (H.264) e uma de som (AAC), de meio em meio segundo ---------- */
function u16(n){ return [n>>>8&255,n&255]; } function u32(n){ return [n>>>24&255,n>>>16&255,n>>>8&255,n&255]; }
function junta(l){ var n=0,i,r; l=l.map(function(x){ return x instanceof Uint8Array?x:typeof x==='string'?Uint8Array.from(x,function(c){ return c.charCodeAt(0); }):Uint8Array.from(x); }); l.forEach(function(x){ n+=x.length; }); r=new Uint8Array(n); i=0; l.forEach(function(x){ r.set(x,i); i+=x.length; }); return r; }
function cx(tipo){ var c=junta([].slice.call(arguments,1)); return junta([u32(c.length+8),tipo,c]); }
function tabela(l,f){ var r=new Uint8Array(l.length*4*(f(l[0],0).length)),v=new DataView(r.buffer),i=0; l.forEach(function(x,k){ f(x,k).forEach(function(n){ v.setUint32(i,n); i+=4; }); }); return r; }
var MATRIZ=junta([u32(65536),u32(0),u32(0),u32(0),u32(65536),u32(0),u32(0),u32(0),u32(1073741824)]);
function mp4(v,s,w,h){
  var blocos=[],iv=0,is=0,t,b,ftyp=cx('ftyp','isom',u32(512),'isomiso2avc1mp41');
  while(iv<v.q.length||is<s.q.length){ t=(blocos.length+1)*.5; b={v0:iv,s0:is}; while(iv<v.q.length&&iv/FPS<t) iv++; while(is<s.q.length&&is*1024/SR<t) is++; b.v1=iv; b.s1=is; blocos.push(b); }
  function faixa(id,x,som,pos){
    var ts=som?SR:FPS*1000, passo=som?1024:1000, n=x.q.length, dur=n*passo, dm=Math.round(dur/ts*1000), lista=blocos.map(function(b){ return som?[b.s0,b.s1,b.ps]:[b.v0,b.v1,b.pv]; }), usa=[], chaves=[];
    lista.forEach(function(b){ if(b[1]>b[0]) usa.push(b); }); x.q.forEach(function(q,i){ if(q.k) chaves.push(i+1); });
    var amostra=som?cx('mp4a',[0,0,0,0,0,0],u16(1),u32(0),u32(0),u16(2),u16(16),u32(0),u32(SR*65536),esds(x.desc)):cx('avc1',[0,0,0,0,0,0],u16(1),new Uint8Array(16),u16(w),u16(h),u32(0x480000),u32(0x480000),u32(0),u16(1),new Uint8Array(32),u16(24),[255,255],cx('avcC',x.desc));
    return cx('trak',cx('tkhd',u32(3),u32(0),u32(0),u32(id),u32(0),u32(dm),u32(0),u32(0),u16(0),u16(0),u16(som?256:0),u16(0),MATRIZ,u32(som?0:w*65536),u32(som?0:h*65536)),
      cx('mdia',cx('mdhd',u32(0),u32(0),u32(0),u32(ts),u32(dur),u16(0x55c4),u16(0)),cx('hdlr',u32(0),u32(0),som?'soun':'vide',new Uint8Array(12),'Sweetry\0'),
        cx('minf',som?cx('smhd',u32(0),u32(0)):cx('vmhd',u32(1),u32(0),u32(0)),cx('dinf',cx('dref',u32(0),u32(1),cx('url ',u32(1)))),
          cx('stbl',cx('stsd',u32(0),u32(1),amostra),cx('stts',u32(0),u32(1),u32(n),u32(passo)),som?[]:cx('stss',u32(0),u32(chaves.length),tabela(chaves,function(k){ return [k]; })),
            cx('stsc',u32(0),u32(usa.length),tabela(usa,function(b,i){ return [i+1,b[1]-b[0],1]; })),cx('stsz',u32(0),u32(0),u32(n),tabela(x.q,function(q){ return [q.d.length]; })),cx('stco',u32(0),u32(usa.length),tabela(usa,function(b){ return [b[2]+pos]; }))))));
  }
  function esds(asc){ var e=junta([[4,13+2+asc.length,0x40,0x15,0,0,0],u32(128000),u32(128000),[5,asc.length],asc]); return cx('esds',u32(0),[3,3+e.length+3,0,0,0],e,[6,1,2]); }
  var n=0,dados=[]; blocos.forEach(function(b){ b.pv=n; v.q.slice(b.v0,b.v1).forEach(function(q){ dados.push(q.d); n+=q.d.length; }); b.ps=n; s.q.slice(b.s0,b.s1).forEach(function(q){ dados.push(q.d); n+=q.d.length; }); });
  function moov(pos){ var dm=Math.round(v.q.length/FPS*1000); return cx('moov',cx('mvhd',u32(0),u32(0),u32(0),u32(1000),u32(dm),u32(65536),u16(256),new Uint8Array(10),MATRIZ,new Uint8Array(24),u32(3)),faixa(1,v,false,pos),faixa(2,s,true,pos)); }
  var m=moov(0); m=moov(ftyp.length+m.length+8);
  return new Blob([ftyp,m,junta([u32(n+8),'mdat'])].concat(dados),{type:'video/mp4'});
}

/* ---------- caminho 1: codificador do aparelho, mais rápido que o tempo real ---------- */
async function codec(w,h){
  if(!window.VideoEncoder||!window.AudioEncoder||!window.AudioData||!window.OfflineAudioContext) return null;
  try{ var s={codec:AAC,sampleRate:SR,numberOfChannels:2,bitrate:128000}, r=await AudioEncoder.isConfigSupported(s), i, c; if(!r.supported) return null;
    for(i=0;i<AVC.length;i++){ c={codec:w>720?'avc1.640028':AVC[i],width:w,height:h,bitrate:w>720?7000000:2800000,framerate:FPS,avc:{format:'avc'}}; if((await VideoEncoder.isConfigSupported(c)).supported) return {v:c,s:s}; } }catch(e){} return null;
}
function respira(){ return new Promise(function(ok){ setTimeout(ok,0); }); }
async function rapido(r,oca,t,img,conf,avanco,escala){
  var hora=function(){ return cena?cena.agora():0; }, cad=Caderno(hora), cena=Cena(r,oca,t,img,cad,escala), erro=null, v={q:[],desc:null}, s={q:[],desc:null}, i, fim=false;
  var ev=new VideoEncoder({output:function(c,m){ var d=new Uint8Array(c.byteLength); c.copyTo(d); v.q.push({d:d,k:c.type==='key'}); if(m&&m.decoderConfig&&m.decoderConfig.description) v.desc=bytes(m.decoderConfig.description); },error:function(e){ erro=e; }}); ev.configure(conf.v);
  for(i=0;!fim&&i<FPS*70;i++){ if(erro) throw erro; fim=cena.quadro(1/FPS); var f=new VideoFrame(cena.cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)}); ev.encode(f,{keyFrame:i%(FPS*2)===0}); f.close(); while(ev.encodeQueueSize>6&&!erro) await respira(); if(i%4===0){ avanco&&avanco(cena.resta()*.94); await respira(); } }
  await ev.flush(); ev.close(); if(erro) throw erro; if(!v.desc||v.q.length!==i) throw new Error('imagem incompleta: '+v.q.length+' de '+i);
  var dur=i/FPS, ac=new OfflineAudioContext(2,Math.ceil(dur*SR),SR), S=Recado.Som(ac); cad.ev.forEach(function(e){ if(e[1]<dur) toca(S,e); }); some(S,dur-1.8,dur-.05);
  var b=await ac.startRendering(), E=b.getChannelData(0), D=b.getChannelData(1);
  var es=new AudioEncoder({output:function(c,m){ var d=new Uint8Array(c.byteLength); c.copyTo(d); s.q.push({d:d}); if(m&&m.decoderConfig&&m.decoderConfig.description) s.desc=bytes(m.decoderConfig.description); },error:function(e){ erro=e; }}); es.configure(conf.s);
  for(i=0;i<E.length;i+=8192){ var n=Math.min(8192,E.length-i), p=new Float32Array(n*2); p.set(E.subarray(i,i+n)); p.set(D.subarray(i,i+n),n); var a=new AudioData({format:'f32-planar',sampleRate:SR,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i*1e6/SR),data:p}); es.encode(a); a.close(); }
  await es.flush(); es.close(); if(erro) throw erro; if(!s.q.length) throw new Error('som vazio');
  avanco&&avanco(1); return mp4(v,{q:s.q,desc:s.desc||new Uint8Array([0x12,0x10])},cena.cv.width,cena.cv.height);
}
function bytes(x){ return new Uint8Array(x instanceof ArrayBuffer?x.slice(0):x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength)); }

/* ---------- caminho 2: gravador do navegador, em tempo real (iPhone mais antigo) ---------- */
function aoVivo(r,oca,t,img,avanco){ return new Promise(function(ok,no){
  var ac=t.ac||new (window.AudioContext||window.webkitAudioContext)(), sai=ac.createMediaStreamDestination(), S=Recado.Som(ac,sai), t0=ac.currentTime+.05, cena=null, som=Caderno(function(){ return cena?cena.agora():0; }), feito=0;
  cena=Cena(r,oca,t,img,som,2); cena.quadro(0); var fluxo=cena.cv.captureStream(FPS), partes=[], g; sai.stream.getAudioTracks().forEach(function(x){ fluxo.addTrack(x); });
  g=new MediaRecorder(fluxo,{mimeType:TIPO_AO_VIVO,videoBitsPerSecond:2800000}); g.ondataavailable=function(e){ if(e.data.size) partes.push(e.data); }; g.onerror=function(e){ ac.suspend(); no(e.error||e); }; g.onstop=function(){ ac.suspend(); ok(new Blob(partes,{type:'video/mp4'})); };
  ac.resume(); g.start(500);
  (function q(){ var alvo=ac.currentTime-t0, fim=false, k=0; while(!fim&&cena.agora()<alvo&&k++<4) fim=cena.quadro(Math.min(1/FPS,alvo-cena.agora())); for(;feito<som.ev.length;feito++){ var e=som.ev[feito].slice(); e[1]=Math.max(ac.currentTime,e[1]+t0); toca(S,e); } try{ avanco&&avanco(cena.resta()); }catch(x){ g.onstop=null; g.stop(); ac.suspend(); no(x); return; } if(fim){ setTimeout(function(){ g.stop(); },120); return; } requestAnimationFrame(q); })();
}); }

window.RecadoVideo=async function(r,oca,t,avanco,escala){
  var img={pandi:await imagem('/recado/a/pandi.webp'),doces:await imagem('/recado/a/doces.webp')}, c; await Recado.carrega(); c=await codec(L*(escala||2),A*(escala||2));
  if(c) try{ return await rapido(r,oca,t,img,c,avanco,escala); }catch(e){ if(e.message==='parou'||!podeAoVivo()) throw e; }
  if(podeAoVivo()) return aoVivo(r,oca,t,img,avanco); throw new Error('sem codificador');
};
function podeAoVivo(){ return !!(window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream&&MediaRecorder.isTypeSupported(TIPO_AO_VIVO)); }
})();
