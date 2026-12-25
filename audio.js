/* Original synthesized arcade sound effects. No external audio downloads. */
(()=>{
 let ac=null,master=null,noise=null,enabled=true,lastFlap=-1,lastStorm=-1;
 try{enabled=localStorage.getItem('balloonRushSound')!=='off'}catch{}
 function unlock(){
  if(!enabled)return;
  try{
   if(!ac){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ac=new AC();master=ac.createGain();master.gain.value=.24;master.connect(ac.destination);noise=ac.createBuffer(1,Math.ceil(ac.sampleRate*.5),ac.sampleRate);const a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;}
   if(ac.state==='suspended'||ac.state==='interrupted')ac.resume().catch(()=>{});
  }catch{}
 }
 function tone(t,f0,f1,d,amp=.25,type='sine'){
  const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(35,f1),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.onended=()=>{o.disconnect();g.disconnect()};o.start(t);o.stop(t+d+.01);
 }
 function fizz(t,d,amp,filter,f0,f1){
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;f.type=filter;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(master);s.onended=()=>{s.disconnect();f.disconnect();g.disconnect()};s.start(t);s.stop(t+d+.005);
 }
 function play(name){
  if(!enabled||!ac||ac.state!=='running')return;
  try{const t=ac.currentTime;switch(name){
   case 'flap':if(t-lastFlap<.07)return;lastFlap=t;tone(t,330,690,.085,.12,'sine');break;
   case 'pop':fizz(t,.105,.4,'bandpass',2400,500);tone(t,290,75,.10,.22,'triangle');break;
   case 'pickup':tone(t,660,880,.09,.19);tone(t+.08,990,1320,.12,.16);break;
   case 'splash':fizz(t,.32,.28,'bandpass',1600,400);tone(t,220,90,.16,.13);tone(t+.075,490,260,.10,.07);break;
   case 'storm':if(t-lastStorm<.45)return;lastStorm=t;fizz(t,.22,.24,'lowpass',1300,180);tone(t,95,42,.22,.13,'triangle');break;
   case 'record':tone(t,523,523,.12,.20);tone(t+.11,659,659,.12,.20);tone(t+.22,784,1046,.23,.19);break;
   case 'click':tone(t,560,390,.075,.16,'triangle');break;
   case 'end':tone(t,330,165,.23,.16,'triangle');break;
  }}catch{}
 }
 function toggle(){enabled=!enabled;try{localStorage.setItem('balloonRushSound',enabled?'on':'off')}catch{}if(master&&ac){master.gain.cancelScheduledValues(ac.currentTime);master.gain.setTargetAtTime(enabled?.24:0,ac.currentTime,.012)}if(enabled){unlock();play('click')}return enabled;}
 window.BR_SOUND={unlock,play,toggle,get enabled(){return enabled}};
 addEventListener('pointerdown',unlock,{capture:true,passive:true});addEventListener('keydown',unlock,{capture:true});
})();
