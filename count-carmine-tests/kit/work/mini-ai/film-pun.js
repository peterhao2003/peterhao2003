/* film: each mini boss's punisher against a hero who keeps hopping, two pictures in the warning and two as it lands; then the tall slam */
window.__noCamp=1;
const ISLE={warlord:4,archmage:8,golem:12,necro:15,duelist:18,champion:21};
const isle=t=>{localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;for(const k in D)D[k]=0;for(const k in K)K[k]=0;
 setupStage(ISLE[t],routeOpts(ISLE[t])[0]);cut=null;fade=0;zones=[];eshots=[];P.x=430;P.y=G;P.on=true;P.hp=P.mh;const m=enemies.find(e=>e.mini);m.x=640;m.s='idle';m.tm=99;m.ph=2;return m};
const force=(m,id)=>{const mv=MV[id];m.last=id;m.mv=mv;m.s='wind';m.tm=mv.wt*.82;m.tel=mv.tel;if(mv.pre)mv.pre(m)};
const hop=()=>{P.hp=P.mh;if(P.on){press('w')}else rel('w')};
for(const t of ['warlord','archmage','golem','necro','duelist','champion']){const m=isle(t);FILM.play(.3,hop);maSee(m,1/60);force(m,MAP[t]);
 FILM.play(.25,hop);FILM.grab(t+' '+MAP[t]+' warn');FILM.play(.3,hop);FILM.grab('warn later');FILM.play(.3,hop);FILM.grab('strike');FILM.play(.2,hop);FILM.grab('after');rel('w')}
{const m=isle('warlord');m.ph=1;m.x=560;P.x=520;force(m,'slam');FILM.play(.4);FILM.grab('warlord slam: tall red warning');FILM.play(.45);FILM.grab('slam lands')}
{const m=isle('golem');m.ph=1;m.x=300;P.x=520;force(m,'pillars');FILM.play(1.2);FILM.grab('golem pillars: tall warning');FILM.play(.4);FILM.grab('pillar')}
FILM.done(4);
