const THREE=require('./three.min.js');
let a={},document={getElementById:id=>a[id]??={setAttribute(){},style:{},getContext(){return{}},pause(){}},createElement:()=>({})},matchMedia=()=>({}),requestAnimationFrame=()=>{};
eval(require('fs').readFileSync(__dirname+'/cup.js','utf8').replace('onresize=resize;resize();','')+`
muted=true;
start();hold=2;players[4].x=3;vault();step(.01);if(owner!==user||lift<=0)throw Error("vault");lift=-1;step(.01);if(owner===user)throw Error("tackle");console.log("Dodge and tackle passed");
for(let n of [60,120]){
choose(n);start();if(clock!==n)throw Error('timer');score=[8,2];freeze=.01;step(.02);if(m!=='game')throw Error('early');clock=.001;step(.01);if(m!=='end')throw Error('end');start();clock=.001;step(.01);if(!ot||m!=='game')throw Error('OT');owner=null;ball={x:499,y:0,v:700,w:0,age:1,a:1,from:user,power:1};step(.01);for(let i=0;i<170&&m==='game';i++)step(.01);if(m!=='end'||score[0]!==1)throw Error('golden goal');console.log(n,'passed')}
`)
