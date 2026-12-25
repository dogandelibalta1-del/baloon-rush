/* BALLOON RUSH daytime parallax, cosmetic only. */
(()=>{
  const load=name=>{const im=new Image();im.src=window.BR_ART?.[name]||'assets/'+name;return im;};
  const sky=load('sky.webp'), clouds=load('clouds.webp'), islands=load('islands.webp'), ocean=load('ocean.webp');
  const images=[sky,clouds,islands,ocean];
  const cf=[[4,4,310,216],[322,4,536,204],[4,228,545,341],[557,228,404,132],[4,577,396,255],[408,577,630,251]];
  const inf=[[4,4,522,158],[534,4,886,167],[4,179,621,200],[633,179,831,117]];
  const cp=[[0,98,106,80],[1,200,134,220],[2,125,162,390],[3,320,105,540],[4,252,113,705],[5,414,170,850]];
  const ip=[[0,172,0],[1,250,230],[2,210,540],[3,246,820]];
  const mod=(x,m)=>((x%m)+m)%m;
  function sprite(ctx,img,rect,x,y,w,bottom=false){const h=w*rect[3]/rect[2];ctx.drawImage(img,...rect,x,bottom?y-h:y,w,h);}
  window.BR_SCENERY={draw(ctx,W,H,offset){
    if(!images.every(im=>im.complete&&im.naturalWidth>0))return false;
    ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    const scale=Math.max(W/sky.naturalWidth,H/sky.naturalHeight),sw=sky.naturalWidth*scale,sh=sky.naturalHeight*scale;
    ctx.drawImage(sky,(W-sw)/2,(H-sh)/2,sw,sh);
    ctx.globalAlpha=.88;
    for(const [f,y,w,x0] of cp){const x=mod(x0-offset*.15,1080)-190;if(x<W&&x+w>0)sprite(ctx,clouds,cf[f],x,y,w);}
    ctx.globalAlpha=.92;
    for(const [f,w,x0] of ip){const x=mod(x0-offset*.35,1110)-265;if(x<W&&x+w>0)sprite(ctx,islands,inf[f],x,H-65,w,true);}
    ctx.globalAlpha=1;
    const h=86,w=ocean.naturalWidth/ocean.naturalHeight*h,x=-mod(offset*.70,w);
    ctx.fillStyle='#02a8ca';ctx.fillRect(0,H-43,W,43);
    for(let px=x;px<W;px+=w)ctx.drawImage(ocean,px,H-h+3,w+.5,h);
    ctx.restore();return true;
  }};
})();
