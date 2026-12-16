castle(1,1,250,600);out.data.PL=PL.map(p=>[p.x,p.y,p.w]);out.data.spd=P.spd;out.data.mh=P.mh;out.data.dsp=P.dsp;out.data.dcost=P.dcost;out.data.ms=P.ms;
let x0=P.x;for(let i=0;i<120;i++){act(['d'],[]);step(DT)}out.data.walk1s=R2(P.x-x0);
castle(1,1,250,600);x0=P.x;act(['d'],['c']);step(DT);for(let i=0;i<60;i++){act(['d'],[]);step(DT)}out.data.dash05=R2(P.x-x0);
castle(1,1,250,600);act([],['w']);let t=0;step(DT);t+=DT;while(!P.on&&t<3){act([],[]);step(DT);t+=DT}out.data.jumpT=R2(t);out.data.landHit=String(land);
rec('probe',true);
