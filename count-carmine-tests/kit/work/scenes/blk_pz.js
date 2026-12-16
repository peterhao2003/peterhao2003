/* PZ: a pose a scene gives the hero (scenes). PZ=null: the hero is drawn exactly as always. drawP also uses P.scKO, the pose an execution leaves the
   hero lying in under the "Defeated" panel. While PZ is set the swing, skill, dash, bat form, block and blink poses are off. Every field is optional:
   x,y    shift of the whole hero in world units (y<0 lifts them; the ground shadow follows x only). Scenes keep P.x,P.y still and move the hero with these
   f      facing, 1 right or -1 left (default P.f)
   rot    turn of the whole body in radians about a point piv units above the feet (default 30, the waist). In the facing direction: + tips forward,
          PI/2 lies face down, -PI/2 lies on the back (then y about 20 puts the body on the floor). Spins: keep adding to it
   lean   lean of the upper body, + forward (replaces the usual lean)
   sx,sy  squash and stretch about the feet (1 = none)
   a      opacity 0..1
   air    1: drawn as in a jump (no landing crouch, head bobs with the fall)
   legs   [front thigh, front knee, back thigh, back knee] in radians: a thigh at 0 hangs straight down, - swings it forward, + back;
          a knee at 0 is straight, + bends it (the shin folds back). Standing: [0,0,0,0]; a stride: [-.6,.3,.5,.6]; a kneel: [-1.2,1.5,.5,2.2]
   limp   0..1: legs go slack, the free arm hangs and, with no hand given, the weapon arm hangs too (for a climb, give legs and hands instead)
   ang    the weapon's angle: 0 points forward, - up, + down (rest is -0.3, an overhead swing goes from about -2.5 to 1.2). The weapon hand follows it
   off    push of the weapon along its angle (a thrust), or how far a bow is drawn
   hand   [x,y] the weapon hand, in body units: x forward, y up from the feet negative (the front shoulder is at 3.9,-38.6)
   back   [x,y] the free hand, body units (the back shoulder is at -3.9,-38.9); a climb uses hand and back on the holds
   nw     1: no weapon in the hand (dropped, thrown or put away)
   pal    0..1 pallor: the skin drains to a grey white (blood drained)
   shut   1: eyes closed
   nb     1: no blinking while hurt (scenes nearly always want it) */
function scPZ(pz){
 g.translate((pz.x||0)*(pz.f||P.f),pz.y||0);
 if(pz.rot){const v=-(pz.piv===undefined?30:pz.piv);g.translate(0,v);g.rotate(pz.rot);g.translate(0,-v)}
 if(pz.sx||pz.sy)g.scale(pz.sx||1,pz.sy||1);
 if(pz.a!==undefined)g.globalAlpha*=clamp(pz.a,0,1)}
