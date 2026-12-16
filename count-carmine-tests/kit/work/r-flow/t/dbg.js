window.__noCamp=0;newRun(0);setupStage(8);arrive();const o=enemies.find(e=>e.mini);arm(2);o.x=500;o.s='idle';o.tm=9;P.x=440;o.hp=1;hurtFoe(o,999,'H');
const L=[];const S=w=>L.push(w+' '+JSON.stringify({m:menuOpen,C:CAMPA&&+CAMPA.t.toFixed(2),hst:+hst.toFixed(3),SCN:!!SCN,Dtab:D.tab,hidden:$('menu').hidden,mtab}));
tapK('enter');S('after enter');F1();S('f1');press('tab');S('pressed');F1();S('frame');rel('tab');for(let i=0;i<70;i++){F1();if(i%10===0)S('anim'+i)}
press('tab');S('pressed2');F1();S('frame2');rel('tab');F1();S('f');F1();S('f');
out.data.L=L;
