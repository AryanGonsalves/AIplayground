const E=0.1,T=30,N=1000;
function other(i,x){return 3-i-x;}
function run(rule){const P=[1,0,0];const fav=[1,0,0];const h=[[1,0,0],[1,0,0]];for(let t=0;t<T;t++){const a=h[h.length-1],b=h[h.length-2];const now=[0,1,2].map(function(i){let g;if(rule==='control'){const p=P[i];const punish=a[p]!==i&&b[i]===p;g=punish?other(i,p):p;}else{if(a[fav[i]]!==i){fav[i]=other(i,fav[i]);}g=fav[i];}return random()<E?-1:g;});h.push(now);}return h.slice(2);}
function bounce(h){let s=0,r=0;for(let i=0;i<3;i++){const q=h.map(function(x){return x[i];}).filter(function(v){return v>=0;});for(let t=1;t+1<q.length;t++){if(q[t]!==q[t-1]){s++;if(q[t+1]===q[t-1])r++;}}}return s?r/s:null;}
['control','choice'].forEach(function(rule){const v=[];let right=0,n=0;for(let k=0;k<N;k++){const x=bounce(run(rule));if(x===null)continue;n++;v.push(x);if((x>0.5)===(rule==='control'))right++;}report(rule+' reversal fraction',mean(v));report(rule+' named correctly',right/n);report(rule+' logs with a switch',n/N);});
