/* sharp close-ups: draw the game at 4x */
DEV.q='full';SCAP=4;fit=function(){if(S!==4){S=4;cv.width=W*S;cv.height=H*S;dirty=true}};fit();
