/* seeded Math.random, set before the page script so rnd=Math.random is the seeded one */
Math.random=(function(s){return function(){s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})(12345);
