/* the card in several situations, cropped at full size */
localStorage.clear();readSave(1);cleanSave();save();window.__noCamp=1;startPlay();cut=null;window.__noCamp=0;FILM.size(560);
const shots=[['bridge',{s:11,kind:'normal',goal:'clear',th:'snow',name:'Frostbite Fields',haz:'ice',chest:false,forge:false}],
 ['forest',{s:11,kind:'elite',goal:'clear',th:'meadow',name:'Sunlit Meadow',haz:'',chest:false,forge:false}],
 ['bridge',{s:11,kind:'mini',goal:'mini',mini:'necro',th:'grave',name:MNM.necro,haz:''}],
 ['forest',{s:11,kind:'normal',goal:'clear',th:'night',name:'Moon Crypt',haz:'',chest:false,forge:false}],
 ['bridge',{s:11,kind:'normal',goal:'clear',th:'highsky',name:'Gale Terrace',haz:'wind',chest:false,forge:false}],
 ['castle',null]];
for(const [k,d] of shots){fresh0();const from=CUR;if(d)setupStage(11,d);else setupStage(NS,routeOpts(NS)[0]);jnBegin(from,k);
 FILM.play(.62);FILM.crop(k+' t=.62 (card sliding in)',150,0,500,100);FILM.play(1.2);FILM.crop(k+' '+(d?d.th:'castle'),150,0,500,100)}
function fresh0(){window.__noCamp=1;startPlay();cut=null;window.__noCamp=0}
FILM.done(2);
