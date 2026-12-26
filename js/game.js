const $=id=>document.getElementById(id),T=THREE,S=new T.Scene,C=new T.PerspectiveCamera(57,1,.05,180),R=new T.WebGLRenderer({antialias:true}),V=T.Vector3
document.body.append(R.domElement)
onresize=()=>{C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();R.setPixelRatio(Math.min(devicePixelRatio,1.6));R.setSize(innerWidth,innerHeight)};onresize()
C.position.set(0,2.25,4);C.rotation.x=-.11
let sun=new T.DirectionalLight(0xffe2b0,2),sky=new T.HemisphereLight(0xfff8e4,0x86aeab,2)
sun.position.set(-8,10,4);S.add(sun,sky);S.fog=new T.FogExp2(0xffedc9,.022)
let seed=19,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
function obj(g,c,x,y,z,p=S){let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,flatShading:true}));m.position.set(x,y,z);p.add(m);return m}
function box(x,y,z,w,h,d,c,p){return obj(new T.BoxGeometry(w,h,d),c,x,y,z,p)}
function oval(x,y,z,w,h,d,c,p){let a=obj(new T.IcosahedronGeometry(1,1),c,x,y,z,p);a.scale.set(w,h,d);return a}
function stick(a,b,r,c,p){let v=b.clone().sub(a),m=obj(new T.CylinderGeometry(r*.8,r,v.length(),8),c,0,0,0,p);m.position.lerpVectors(a,b,.5);m.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return m}
for(let i=0;i<12;i++)box(0,.42,1+i*.34,4,.18,.325,i%2?0x99643d:0xb77d4d)
for(let x of [-1.8,1.8])box(x,.42,1,.23,1.9,.23,0x714c30)
let water=obj(new T.PlaneGeometry(100,100,2,2),0x338988,0,0,-20);water.rotation.x=-Math.PI/2;water.material.roughness=.37
let pos=water.geometry.attributes.position
let rip=[];for(let i=0;i<0;i++)rip.push(box(rnd()*32-16,.04,-rnd()*23,.08+rnd()*.65,.007,.025,0x89c7b5))
let disk=oval(0,0,0,2,2,2,0xffffff);disk.material=new T.MeshBasicMaterial()
let bob=new T.Group();S.add(bob)
const scarlet=0xff2514,lemon=0xffe218
for(let i=0;i<2;i++){
let half=obj(new T.SphereGeometry(1,24,16,0,Math.PI*2,i*Math.PI/2,Math.PI/2),i?lemon:scarlet,0,0,0,bob)
half.scale.set(.043,.079,.043);half.material.flatShading=false;half.material.roughness=.28
half.material.emissive.setHex(i?0x786500:0x941000)}
for(let [y,l,c] of [[.097,.062,scarlet],[.14,.024,lemon],[-.093,.052,lemon]]){
let m=obj(new T.CylinderGeometry(.009,.009,l,12),c,0,y,0,bob);m.material.emissive.setHex(c).multiplyScalar(.34)}
const leader=new T.Line(new T.BufferGeometry().setFromPoints([new V(),new V()]),new T.LineBasicMaterial({color:0xd1e6db,transparent:true,opacity:.83}))
leader.frustumCulled=false;S.add(leader)
const terminal=new T.Group();S.add(terminal)
let lureCard=document.createElement('canvas');lureCard.width=lureCard.height=420
let lureTex=new T.CanvasTexture(lureCard);lureTex.colorSpace=T.SRGBColorSpace
let hookSprite=new T.Sprite(new T.SpriteMaterial({map:lureTex,depthWrite:false}))
hookSprite.scale.setScalar(.23);terminal.add(hookSprite)
let ring=obj(new T.RingGeometry(.96,1,48),0xffffff,0,.055,0);ring.rotation.x=-Math.PI/2
let pole=new T.Group;S.add(pole)
let line=new T.Line(new T.BufferGeometry().setFromPoints([new V(),new V()]),new T.LineBasicMaterial({color:0xfffce3}));S.add(line)
let d={cash:50,xp:0,level:0,log:{},hour:7},state='idle',held=false,t=0,age=0,dist=0,power=0,wait=0,fish,kg,stress,hp
try{Object.assign(d,JSON.parse(localStorage.joran1||'{}'))}catch{}
const baits=["Cacing tanah","Cacing merah","Cacing gila","Cengkerik","Belalang","Ulat sagu","Ulat roti","Anai-anai","Lipas","Jengkerik","Serangga kecil","Udang sungai","Ikan kecil","Anak ikan seluang","Katak","Cengkerang siput","Isi siput","Isi kerang","Hati ayam","Usus ayam","Kulit ayam","Isi ayam","Perut ayam","Bulu ayam untuk gewang","Roti putih","Roti pandan","Jagung","Dedak","Dedak ayam","Pelet","Ubi kayu","Keledek","Pisang","Buah sawit","Buah ara","Buah getah","Tempe","Doh tepung","Kelapa parut","Dedak pandan","Dedak strawberi","Dedak durian","Dedak jagung","Dedak kelapa","Pelet peram","Roti perisa pisang","Umpan santan","Umpan tapai","Umpan rahsia Tok Wan","Umpan patin premium","Umpan kelah istimewa","Soft plastic worm","Soft plastic shrimp","Soft plastic fish","Soft frog","Jump frog","Spinnerbait","Spoon","Crankbait","Minnow","Popper","Pencil lure","Buzzbait","Swimbait","Metal jig","Rubber jig","Feather lure","Diving lure","Premium realistic lure","Glow-in-the-dark lure"],db=[
['Puyu',.8,12,.05,0,'01'],['Keli Kampung',3,10,.1,0,'02'],['Baung',15,35,.3,1,'025'],['Lampam Sungai',3,15,.1,0,'014'],['Patin Siam',35,15,.5,1,'17'],['Jelawat',20,60,.5,2,'147'],['Haruan',8,25,.2,1,'035'],['Toman',25,20,.5,2,'36'],['Tapah',50,60,1,4,'256'],['Sebarau',10,40,.3,2,'56'],
['Seluang',.3,5,.02,0,'01'],['Sepat Ronggeng',.3,8,.03,0,'01'],['Keli Afrika',15,10,.3,0,'027'],
['Tilapia Merah',5,12,.2,0,'17'],['Tilapia Hitam',5,12,.2,0,'07'],['Lampam Jawa',4,15,.2,0,'17'],
['Bujuk',5,25,.2,1,'35'],['Lais',3,22,.1,1,'05'],['Krai',5,18,.2,1,'04'],
['Sikang',4,30,.2,1,'56'],['Tengas',8,35,.2,1,'04'],['Tengalan',12,45,.5,2,'47'],
['Kerandang',8,40,.3,2,'36'],['Belida',18,45,.3,2,'56'],['Kaloi',12,35,.5,2,'14'],
['Ketutu',6,100,.2,2,'25'],['Patin Buah',40,80,1,3,'147'],['Patin Muncung',35,75,1,3,'57'],
['Rohu',25,18,.5,1,'17'],['Pacu',30,22,.5,2,'147'],['Peacock Bass',8,30,.3,2,'36'],
['Kap Rumput',35,20,.5,2,'47'],['Kap Biasa',25,18,.5,1,'07'],['Temoleh',50,150,1,4,'47'],
['Kelah Merah',30,300,.5,4,'04'],['Kelah Biru',20,250,.5,4,'45'],['Empurau',35,500,.5,5,'4']]
const tiers=['Biasa','Kurang biasa','Jarang','Epik','Legenda','Mitos']
for(let [old,k] of [['Keli',1],['Lampam',3],['Patin',4]])if(d.log[old]){let n=db[k][0];d.log[n]=Math.max(d.log[n]||0,d.log[old]);delete d.log[old]}
const targets=[[0,1,2,3,6,10,11,12,14,16,18,20,32,34],[0,1,2,3,10,11,13,14,17],[1,2,6,12,16,25],[0,3,6,10,11,16,19],[0,3,6,9,18,19,20],[1,2,5,18,20,34],[0,3,10,11,13,14],[0,3,10,11,18],[1,2,6,12],[0,3,6,10,11,16,19],[0,3,10,11,18,19],[2,6,8,9,16,17,19,23,25,27,35],[2,6,7,8,9,16,22,23,25,30],[6,7,9,16,19,22,23,25,30],[6,7,16,22],[2,25,32],[1,2,12,24,25,32],[1,2,4,12,27,32],[1,2,8,12,25],[1,2,8,12],[1,2,12,27],[1,2,7,8,12,27],[1,2,8,12],[6,9,19,30],[0,3,4,5,10,11,13,15,24,26,28,29],[3,4,5,13,15,26,28],[3,5,13,14,15,28,29,31,32],[3,4,13,14,15,28,32],[3,4,12,13,14,15,28],[4,5,12,13,14,15,21,26,27,28,29,31,32,33],[5,21,24,28,31,33],[5,15,21,24,28,31,32],[3,4,5,24,26,29],[5,20,21,26,29,33,34,35],[3,5,18,20,21,24,26,29,31,33,34,35,36],[5,18,20,21,33,34],[4,13,15,26,28,32],[3,4,10,13,14,15,28,32],[3,5,15,24,28,31],[3,4,13,15,26,28],[4,13,26,28,29,32],[4,5,26,27,29],[3,13,14,15,28,31,32],[3,4,15,21,24,28,33],[4,12,26,27,28,32],[4,5,15,24,26,29],[4,13,15,26,28],[4,5,15,26,27,32],[2,5,20,21,26,33,34,35],[4,26,27],[18,20,34,35,36],[6,9,16,22,30],[2,6,9,19,23,25,30],[6,7,9,16,22,23,30],[6,7,16,22],[6,7,16,22,30],[6,7,9,22,30],[7,9,19,23,30],[6,7,9,23,30],[7,9,19,23,30],[6,7,9,22,30],[6,7,9,30],[6,7,16,22],[7,8,9,23,30],[7,8,9,23,30],[6,7,16,22,25,30],[9,19,20,30],[7,8,9,23,30],[6,7,8,9,22,23,30],[2,7,8,9,23,25]];db.forEach((row,i)=>row[5]=targets.flatMap((t,j)=>t.includes(i)?[j]:[]));const pools=targets.map(list=>list.flatMap(i=>Array([22,15,9,5,2,1][db[i][4]]).fill(i)))
function fishLog(){
return '<div id="starbar"><b>★ '+db.filter(([n])=>d.log[n]).length+'/57</b></div><div id="groups">'+['Ikan','Ikan Lagenda','Udang','Udang Lagenda'].map((v,k)=>'<button data-group="'+k+'">'+v+'</button>').join('')+'<select id="starFilter"><option value="all">Semua</option><option value="won">Sudah ditangkap</option><option value="todo">Belum ditangkap</option></select></div><div id="album">'+db.map(([n,max,price,min,rank,ids],i)=>{
let got=d.log[n]>0,group=i<37?0:i<43?1:i<51?2:3
let hint=rank===6?'Peluang 10% · '+(i<43?legends[i-37][7]:i===53?'00:00–02:59':'Sepanjang hari'):tiers[rank]+' · '+weight(min)+' – '+weight(max)
return '<details data-kind="'+group+'" class="'+(rank===6?'legend ':'')+(got?'won':'todo')+'"><summary>'+portrait(n,true)+(got?'<span class="patch" title="Sudah ditangkap">★</span>':'')+'<b>'+n+'</b><span>'+(rank===6?'◆ '+weight(max)+(i<43?' · '+db[legends[i-37][2]][0]:''):got?'Rekod '+weight(d.log[n]):'Belum ditangkap')+'</span></summary><article>'+hint+' · RM '+price+'/kg<small>LOKASI</small>'+places.filter(p=>p[2].includes(i)).map(p=>p[0]).join(', ')+'<small>UMPAN</small>'+ids.map(j=>baits[j]).join(', ')+'</article></details>'
}).join('')+'</div><p id="emptyAlbum">Tiada tangkapan dalam pilihan ini.</p>'
}
const places=[
['Sungai Kampung',1,[0,11,1,6,3,10],0x375445,1],
['Parit Sawah',3,[0,6,11,1,16,10],0x6a6c37,.56],
['Lombong Tinggal',5,[13,14,30,28,29,31,32,12,15],0x1a6570,.5],
['Sungai Hutan',8,[9,20,18,19,2],0x164539,1.35],
['Sungai Pahang',12,[26,27,2,5,33,4,17],0x92613b,1.12],
['Tasik Kenyir',15,[7,9,2,23,24],0x1a5666,.52],
['Sungai Perak',20,[33,21,2,8,26,27,3],0x526746,1.22],
['Paya Misteri',25,[22,16,6,7,25],0x2c2618,.32],
['Hulu Sungai',30,[34,35,20,9,19],0x227471,1.58],
['Sungai Borneo',40,[36,8,2,26,27,34,17],0x634936,1.08]]
const legends=[
['Raja Tapah',50,8,9,12,0,3,'00:00–02:59'],
['Sang Temoleh',50,33,6,29,5,9,'05:00–08:59'],
['Naga Kenyir',25,7,5,60,0,24,'Sepanjang hari'],
['Raja Merah',30,34,8,50,0,24,'Sepanjang hari'],
['Patin Emas',40,26,4,49,0,24,'Sepanjang hari'],
['Empurau Mahkota',35,36,9,34,0,24,'Sepanjang hari']]
tiers.push('Lagenda')
legends.forEach(([n,w,base,loc,bait],k)=>{
const old=n.toUpperCase()
if(d.log[old]){d.log[n]=Math.max(d.log[n]||0,d.log[old]);delete d.log[old]}
db.push([n,w,db[base][2]*2,w,6,[bait]])
places[loc][2].push(37+k)
targets[bait].push(37+k)
})

const shrimp=()=>d.set[0]>=12
const weight=w=>w<1?Math.round(w*1000)+' g':w.toFixed(2)+' kg'
places.push(['Lubuk Jenggo · Teluk Intan',10,[0,1,3,6,11],0x716044,.74])
baits.push('Jantung ayam','Isi ikan','Perumpun','Umpun-umpun nipah','Anak udang','Udang beras')
while(targets.length<baits.length){targets.push([]);pools.push([])}
const jenggo=[
 ['Raja Jenggo',1500,6,72],['Sepit Emas',1200,4,70],['Sang Maharaja',2000,9,73],
 ['Puteri Kristal',900,8,17],['Panglima Merah',1300,5,18],['Jenggo Bayangan',1800,7,71]]
const prawns=[
 ['Udang Beras',5,20,0,[1,16,75]],['Udang Sungai',10,50,0,[1,5,17,74]],
 ['Udang Sawah',10,40,0,[5,16,75]],['Udang Batu',20,100,1,[17,71,72]],
 ['Udang Galah',50,300,1,[1,18,70,71,72,73,74,75]],['Udang Galah Sepit Biru',200,500,2,[17,72,73]],
 ['Udang Galah Sepit Oren',150,400,2,[18,70,74]],['Udang Galah Gergasi',400,800,3,[71,72,73]]]
prawns.forEach(([n,min,max,t,food],k)=>{
 const ids=[0,...food]
 db.push([n,max/1000,[120,160,260,420][t],min/1000,t,ids])
 for(const b of ids){targets[b].push(43+k);pools[b].push(...Array([22,12,4,1][t]).fill(43+k))}
})
;[[0,1,2,4],[0,1,2],[1,3,4],[1,3,4],[1,4,6,7],[3,4,6],[1,4,5,7],[0,2,4,7],[1,3,5],[3,4,5,7],[0,1,2,3,4,5,6,7]].forEach((list,i)=>places[i][2].push(...list.map(k=>43+k)))
jenggo.forEach(([n,g,loc,b],k)=>{
 db.push([n,g/1000,950,g/1000,6,[b]])
 targets[b].push(51+k);places[loc][2].push(51+k)
})
function strikeFish(pool){
if(shrimp()){
 let k=jenggo.findIndex(([,g,l,b],i)=>place===l&&+d.bait===b&&(i!==2||d.hour<3))
 if(k>=0&&Math.random()<.1)return db[51+k]
 return db[pool[Math.floor(Math.random()*pool.length)]]
}
let special=legends.findIndex(([n,w,base,loc,bait,from,to])=>place===loc&&+d.bait===bait&&d.hour>=from&&d.hour<to)
if(special>=0&&Math.random()<.1)return db[37+special]
return db[pool[Math.floor(Math.random()*pool.length)]]
}

let career=d,freeMode=false,freeData=null,place=d.place||0
if(place===10&&career.xp<900)place=d.place=0
const localFish=(list)=>list.filter(id=>(id>=43)===shrimp()&&places[place][2].includes(id))
function openPlaces(){
if(state!=='idle'||$('pop').open)return
let mode=freeMode
modal('<section id="places"><div class="bagtop"><strong>Lokasi memancing</strong><button id="closeMap">Tutup</button></div><div id="modes"></div><div id="destinations"></div></section>')
$('closeMap').onclick=()=>$('pop').close()
function list(){
let lv=1+Math.floor(career.xp/100)
$('modes').innerHTML=['Kerjaya · Tahap '+lv,'Bebas · Semua lokasi'].map((n,i)=>'<button class="'+(mode===!!i?'gold':'')+'" data-mode="'+i+'">'+n+'</button>').join('')+'<p>'+(mode?'Wang, XP dan rekod berasingan untuk sesi ini.':'Naik tahap untuk membuka lokasi atau pilih Bebas untuk mencuba semua lokasi.')+'</p>'
$('destinations').innerHTML=[...places.keys()].sort((a,b)=>places[a][1]-places[b][1]).map(i=>{let [n,l,ids]=places[i];return '<button data-place="'+i+'" '+(!mode&&lv<l?'disabled':'')+'><span class="vista place'+i+'"></span><b>'+n+'</b><em>'+(i===place&&mode===freeMode?'Di sini':mode?'Pilih lokasi':'Tahap '+l)+'</em><span>'+ids.map(j=>db[j][0]).join(' · ')+'</span></button>'}).join('')
}
$('modes').onclick=e=>{if(e.target.dataset.mode!=null){mode=!!+e.target.dataset.mode;list()}}
$('destinations').onclick=e=>{
let btn=e.target.closest('[data-place]');if(!btn||btn.disabled)return
let i=+btn.dataset.place
if(mode&&!freeData)freeData=JSON.parse(JSON.stringify(career))
freeMode=mode;d=mode?freeData:career;d.place=place=i
$('pop').close();syncSet();applyPlace()
}
list()}
$('place').onclick=openPlaces
addEventListener('keydown',e=>{if(e.code==='KeyM'&&!e.repeat&&!e.metaKey&&!e.ctrlKey)openPlaces()})

let gear=()=>d.set[1],save=()=>{if(freeMode)return;try{localStorage.joran1=JSON.stringify(d)}catch{$('stats').title='Simpanan tidak tersedia'}}
function refresh(){
$('money').textContent='RM '+d.cash.toFixed(2)+'  ·  TAHAP '+(1+Math.floor(d.xp/100))+'  ·  '+d.xp+' XP'
$('stats').innerHTML='<small>REKOD PERIBADI</small>'+weight(Math.max(0,...Object.values(d.log)))+'　 ·　'+Object.keys(d.log).length+' / 57 tangkapan unik'
save()}
const rods=['Buluh Kampung','Buluh Terpilih','Joran Fibreglass','Joran Teleskopik','Spinning Basic','Spinning Pro','Baitcasting Rod','Carbon Fibre Rod','Heavy Duty Rod','Extreme Carbon Rod','Joran Raja Sungai','Joran Lagenda Nusantara']
const reels=['Tiada Kekili','Kekili Plastik','Kekili Asas','Spinning 1000','Spinning 2500','Spinning 4000','Baitcaster Basic','Baitcaster Pro','Spinning Heavy Duty','Monster Reel','Raja Sungai Reel']
const kitNames=[rods,reels],prices=[[0,30,100,200,350,700,1200,2000,4000,7500,15000,30000],[0,25,80,150,300,600,900,1800,3000,6000,12000]]
const powerKg=[2,4,6,8,10,15,18,25,35,45,50,60],dragKg=[0,2,4,5,8,12,15,20,25,35,45]
const shaftColors=[0xb38a46,0xe3a040,0xef3722,0xb6c2c7,0x125a9e,0xffefce,0xb11818,0x56575e,0x74834b,0x156eef,0x138a67,0x982d41],reelColors=[0,0xdd2818,0x222934,0x3373ac,0xcf942f,0xcb3023,0x313139,0xde1e2a,0x787943,0xfe731a,0x008956]
rods.push('Joran Udang Buluh','Joran Udang Fibreglass','Joran Udang Ultra Light','Joran Jenggo Carbon','Joran Sepit Biru Pro','Joran Maharaja Jenggo')
prices[0].push(20,60,150,350,800,2500)
powerKg.push(.5,.8,1,1.5,2,3)
shaftColors.push(0xc38941,0xef6421,0xeeeecc,0x175783,0x2849aa,0xb89245)
function matches(r,k){return r===12||r<2?k===0:k>0&&(r>=7||(r===6)===(k===6||k===7))}
if(!d.inventory){
let old=d.level>=1
d.inventory=[[0],[0]]
if(old){d.inventory[0].push(4);d.inventory[1].push(3)}
if(d.level>=2)d.inventory[0].push(7)
d.set=[d.inventory[0].at(-1),d.inventory[1].at(-1)]
}
const rating=()=>powerKg[d.set[0]],drag=()=>dragKg[d.set[1]]
function kitPhoto(i,isRod){if(isRod&&i>=12)i+=12
let k=Math.floor(i/6),row=Math.floor(i%6/2),cut=k===3?[0,468,991,1536]:[0,512,1024,1536],h=cut[row+1]-cut[row]
return '<span class="photo kit'+k+'" style="background-size:200% '+(153600/h)+'%;background-position:'+i%2*100+'% '+(100*cut[row]/(1536-h))+'%"></span>'}
function syncSet(){
floatLabel()
if(!localFish(targets[d.bait]||[]).length)equip(targets.findIndex(row=>localFish(row).length))
$('rod').innerHTML=kitPhoto(d.set[0],true)+'<span>'+rods[d.set[0]]+'<br>'+reels[d.set[1]]+'</span>'
build();refresh()
reel.traverse(m=>{if(m.isMesh&&m.material.metalness>.7){if(!m.userData.base)m.userData.base=m.material.color.clone();m.material.color.copy(m.userData.base);if(m.userData.base.r>m.userData.base.b*1.2)m.material.color.setHex(reelColors[d.set[1]])}})
}
function tackle(initialTab=0){
if(state!=='idle'||$('pop').open)return
let pick=d.set.slice(),tab=initialTab,prawnTab=shrimp()
modal('<section id="kit"><div class="bagtop"><strong>Kedai Pak Mat</strong><b>RM '+d.cash.toFixed(2)+'</b><button id="quitKit">Tutup</button></div><div id="ktabs"></div><div id="stock"></div><div id="checkout"></div></section>')
$('quitKit').onclick=()=>$('pop').close()
function draw(){
const activeTab=tab===0&&prawnTab?3:tab
$('ktabs').innerHTML=[[0,'Joran Ikan · 12'],[3,'Joran Udang · 6'],[1,'Kekili · 11'],[2,'Catalog Si Pemancing']].map(([i,s])=>'<button data-t="'+i+'" class="'+(activeTab===i?'gold':'')+'">'+s+'</button>').join('')
$('stock').innerHTML=tab===2?fishLog():kitNames[tab].map((s,i)=>tab===0&&(i>=12)!==prawnTab?'':'<button data-g="'+i+'" aria-pressed="'+(pick[tab]===i)+'">'+kitPhoto(tab*12+i,!tab)+s+'<em>'+(tab?(i?'Drag '+dragKg[i]+' kg':'Tali tetap'):'Kuasa '+powerKg[i]+' kg')+'</em><b>'+(d.set[tab]===i?'Dipasang':d.inventory[tab].includes(i)?'Dimiliki':'RM '+prices[tab][i])+'</b></button>').join('')
$('stock').className=tab===2?'':'cards'
let cost=pick.reduce((a,id,t)=>a+(d.inventory[t].includes(id)?0:prices[t][id]),0),valid=matches(...pick)
$('checkout').innerHTML=tab===2?'':('<div>'+rods[pick[0]]+' · '+reels[pick[1]]+'<br><b>'+(valid?(cost>d.cash?'Baki tidak cukup · ':'')+'Jumlah RM '+cost:(pick[0]<2?'Buluh menggunakan tali tetap.':pick[0]===6?'Pilih Baitcaster Basic atau Pro.':!pick[1]?'Pilih kekili untuk joran ini.':'Gunakan Baitcasting Rod atau joran karbon ke atas.'))+'</b></div><button id="install" class="gold" '+(!valid||cost>d.cash?'disabled':'')+'>'+(cost?'Beli & pasang':'Pasang')+'</button>')
if(tab===2){
 let group=shrimp()?2:0
 function filter(){
 let value=$('starFilter').value
 for(let el of $('groups').children)el.classList.toggle('gold',+el.dataset.group===group)
 for(let item of $('album').children)item.hidden=+item.dataset.kind!==group||value!=='all'&&!item.classList.contains(value)
 $('stock').scrollTop=0}
 $('groups').onclick=e=>{if(e.target.dataset.group){group=+e.target.dataset.group;filter()}}
 $('starFilter').onchange=filter;filter()
}
if(tab!==2)$('install').onclick=()=>{
if(!valid||cost>d.cash)return
d.cash=+(d.cash-cost).toFixed(2)
pick.forEach((id,t)=>{if(!d.inventory[t].includes(id))d.inventory[t].push(id)})
d[shrimp()?'lastPrawn':'lastFish']=d.set.slice()
d.set=pick.slice();syncSet();idle(shrimp()?'Tunggu tarikan kedua · Klik kiri perlahan':'Tahan klik kanan untuk baling');$('pop').close()}
}
$('ktabs').onclick=e=>{if(e.target.dataset.t){const id=+e.target.dataset.t
tab=id===3?0:id
if(tab===0){
 prawnTab=id===3
 if(prawnTab!==(pick[0]>=12))pick=(prawnTab===shrimp()?d.set:prawnTab?(d.lastPrawn||[12,0]):(d.lastFish||[0,0])).slice()
}
draw();$('stock').scrollTop=0}}
$('stock').onclick=e=>{let b=e.target.closest('[data-g]');if(!b)return
pick[tab]=+b.dataset.g
if(!matches(...pick)){
let other=1-tab,can=id=>tab?matches(id,pick[1]):matches(pick[0],id)
pick[other]=[...d.inventory[other]].reverse().find(can)??kitNames[other].findIndex((_,i)=>can(i))
}
let top=$('stock').scrollTop;draw();$('stock').scrollTop=top}
draw()}
$('rod').onclick=$('shop').onclick=()=>tackle()

const categories=['Semula jadi','Unggas','Tradisional','Bancuhan','Gewang moden']
function category(i){if(i>=70)return i===70?1:0;return [18,24,39,51,70].findIndex(n=>i<n)}
function icon(i){
if(i>=74)i=11
if(i>=70)return '<span class="photo atlas6" style="background-size:200% 200%;background-position:'+i%2*100+'% '+(i>=72?100:0)+'%"></span>'
let k=Math.floor(i/12),cols=k===5?2:3,rows=k===5?5:4
return '<span class="photo atlas'+k+'" style="background-size:'+cols*100+'% '+rows*100+'%;background-position:'+((i%cols)*100/(cols-1))+'% '+(Math.floor((i%12)/cols)*100/(rows-1))+'%"></span>'}
function equip(i){
$('bait').value=i;d.bait=i;save()
$('bait').innerHTML=icon(i)+'<span><small>UMPAN · B</small>'+baits[i]+'</span>'}
equip(baits[d.bait]?d.bait:0)
function openBaits(){
if(state!=='idle'||$('pop').open)return
let chosen=+d.bait
modal('<div id="bag"><div class="bagtop"><strong>Bekas umpan</strong><button id="done">Tutup</button></div><div class="filters"><input id="findBait" placeholder="Cari umpan atau tangkapan…" aria-label="Cari umpan atau tangkapan"><select id="kind" aria-label="Kategori"><option value="-1">Semua kategori</option>'+categories.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></div><div id="count"></div><div id="tiles"></div><div id="detail"></div></div>')
$('done').onclick=()=>$('pop').close()
function draw(){
let q=$('findBait').value.toLowerCase().trim(),k=+$('kind').value
let ids=baits.map((_,i)=>i).filter(i=>localFish(targets[i]).length&&(k<0||category(i)===k)&&[baits[i],...localFish(targets[i]).map(j=>db[j][0])].some(s=>s.toLowerCase().includes(q)))
$('count').textContent=ids.length+ ' pilihan · '+places[place][0]
$('tiles').innerHTML=ids.map(i=>'<button data-id="'+i+'">'+icon(i)+baits[i]+'</button>').join('')||'Tiada padanan. Cuba nama lain.'
show(ids.includes(chosen)?chosen:ids[0])
$('tiles').scrollTop=0
}
function show(i){
chosen=i
for(let el of $('tiles').children)el.setAttribute('aria-pressed',el.dataset.id==i)
$('detail').innerHTML=i===undefined?'':icon(i)+'<div><b>'+baits[i]+'</b><small>SASARAN</small>'+localFish(targets[i]).map(j=>db[j][0]).join(', ')+'</div><button class="gold" id="useBait">Pasang</button>'
if(i!==undefined)$('useBait').onclick=()=>{equip(i);$('pop').close()}
}
$('tiles').onclick=e=>{let el=e.target.closest('button');if(el)show(+el.dataset.id)}
$('findBait').oninput=$('kind').onchange=draw;draw()
}
$('bait').onclick=openBaits
addEventListener('keydown',e=>{if(e.code==='KeyB'&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!$('pop').open){e.preventDefault();openBaits()}})

let start=new V(),end=new V(),segments=[]
function build(){
pole.traverse(m=>{if(m!==pole&&m.parent!==pole){m.geometry.dispose();m.material.dispose()}});pole.children.forEach(m=>{m.geometry.dispose();m.material.dispose()});pole.clear();segments=[]
for(let i=0;i<10;i++){
let r=gear()?.021-i*.00186:.031-i*.0025
let m=obj(new T.CylinderGeometry(r*.92,r,1,24),gear()?(gear()===2?0x113d51:0x20252e):0xc48840,0,0,0,pole)
finish(m,gear()?.51:0,gear()?.27:.63,gear()?rubber:null);m.material.color.setHex(shaftColors[d.set[0]]);segments.push(m)
for(let j of [0,1]){let b=obj(new T.CylinderGeometry(r*1.06,r*1.06,j?.012:.044,20),gear()?(j?brass:0x502518):0x69491a,0,.41+j*.038,0,m);finish(b,.55,.27)}
}
}

function modal(html){if(document.pointerLockElement)document.exitPointerLock();$('pop').innerHTML=html+'<p><button onclick="this.parentNode.parentNode.close()">Tutup</button></p>';$('pop').showModal()}
$('song').volume=.36;$('sound').onclick=async()=>{let a=$('song');if(a.paused)await a.play();else a.pause();$('sound').textContent=a.paused?'♫ Muzik':'Ⅱ Senyap'}
$('time').onclick=()=>{d.hour=(d.hour+6)%24;save()}
function change(s,m,b){state=s;age=0;held=false;$('msg').textContent=m;$('act').textContent=b;$('bars').innerHTML='';for(let id of ['floatToggle','shop','bait','rod'])$(id).disabled=s!='idle'||(id==='floatToggle'&&shrimp())}
function idle(m='Tahan klik kanan, lepas untuk baling'){change('idle',m,'Baling umpan')}
idle()
let remaining=0,landing=0,revs=0,hookAt=0,started=false,reachHand=0,follow=0,wind=0
function stopDistance(){
let x=-Math.sin(castYaw),z=-Math.cos(castYaw)
let edge=Math.min(Math.abs(x)<.001?Infinity:((x>0?2:-2)-origin.x)/x,Math.abs(z)<.001?Infinity:((z>0?4.91:.84)-origin.z)/z)
return Math.min(dist-.25,Math.max(2.65,edge+.65))
}
function retrieve(dt,fighting){
let active=held&&(!fighting||age>.32)
wind=active?Math.min(1,wind+dt*5):0
if(!active)return
let force=1+rating()*.025+drag()*.041
let rate=gear()?1.12+drag()*.011:.83
let turns=dt*wind*rate*(fighting?.83:1)
revs+=turns
if(!gear())pullCycle=(pullCycle+turns)%1
let gain=turns*(gear()?.73+drag()*.008:.82)
if(fighting){
 started=true
 hp=Math.max(0,hp-dt*wind*26*force/(1+kg*.16))
 if(shrimp())gain*=.64
 gain/=1+kg*.039/force
}
const beforePull=remaining
remaining=Math.max(fighting?landing+(hookAt-landing)*hp/100:landing,remaining-gain)
if(!gear())slackLength+=beforePull-remaining
}
function meter(){
if(shrimp()&&state==='wait'&&!held){
 $('msg').textContent=age<1.35?'Batu ladung tenggelam…':'Umpan di dasar · Perhatikan hujung joran'
 return
}
let label=gear()?'Karau':'Tarik tali'
$('msg').textContent=remaining.toFixed(1)+' m · '+(held?label+'…':'Tahan klik kiri untuk '+label.toLowerCase())
}

function press(){
if($('pop').open)return
if(state==='idle'){if(zoomGoal>1)setZoom(1);change('charge','Lepaskan untuk baling','Lepaskan');power=0;held=true}
else if(state==='wait')held=true
else if(state==='bite'&&shrimp()&&age<1)idle('Terlalu awal! Tunggu tarikan kedua.')
else if(state==='bite'){change('fight','Tahan klik kiri, lepas bila merah',gear()?'Karau':'Tarik tali');hp=100;stress=35;hookAt=remaining;started=false;wind=0;held=true}
else if(state==='fight')held=true}
function release(){
held=false;wind=0
if(state==='charge'){
castYaw=yaw;resetSlack();dist=range(power);origin.set(C.position.x,0,C.position.z);remaining=dist;landing=stopDistance();wind=0;wait=2+Math.random()*4;change('cast','Umpan melayang…','Balingan')
}}
let yaw=0,pitch=-.105,castYaw=0,touchLook=null,mouseHeld=null
const surface=R.domElement,clamp=T.MathUtils.clamp,upAxis=new V(0,1,0)
surface.style.touchAction='none';surface.style.cursor='crosshair'
function turn(dx,dy){if(!dx&&!dy)return;freeLook();dx/=zoomNow;dy/=zoomNow;
 yaw=(yaw-dx*.0048)%(2*Math.PI)
 pitch=clamp(pitch-dy*.0036,-1.15,.76)
}

$('lock').onclick=async()=>{try{await surface.requestPointerLock()}catch{$('lock').textContent='Guna Q / E'}}
document.addEventListener('pointerlockchange',()=>{$('lock').textContent=document.pointerLockElement?'Esc · Lepaskan':'Kunci tetikus'})
document.addEventListener('mousemove',e=>{if(document.pointerLockElement===surface&&!e.shiftKey)turn(e.movementX,e.movementY)})
surface.onpointermove=e=>{
 if(document.pointerLockElement)return
 if($('pop').open||e.shiftKey)return
 if(e.pointerType==='mouse'){turn(e.movementX,e.movementY);return}
 if(touchLook?.id===e.pointerId){
 turn(e.clientX-touchLook.x,e.clientY-touchLook.y)
 touchLook.x=e.clientX;touchLook.y=e.clientY
 }}
function control(e){
 if($('pop').open)return
 if(e.pointerType!=='mouse'){
 e.currentTarget.setPointerCapture(e.pointerId)
 if(e.currentTarget===surface)touchLook={id:e.pointerId,x:e.clientX,y:e.clientY}
 else press()
 return
 }
 if(state==='idle'?e.button!==2:e.button!==0||!['wait','bite','fight'].includes(state))return
  if(!document.pointerLockElement)e.currentTarget.setPointerCapture(e.pointerId)
 mouseHeld=e.button;press();if(state==='fight')held=true
}
for(let el of [surface,$('act')]){
 el.oncontextmenu=e=>e.preventDefault()
 el.onpointerdown=control
 el.onlostpointercapture=e=>{
 if(e.pointerType==='mouse'&&mouseHeld!==null){mouseHeld=null;release()}
 else if(e.pointerType!=='mouse'&&el===$('act'))release()
 if(touchLook?.id===e.pointerId)touchLook=null
 }}
addEventListener('mouseup',e=>{if(e.button===mouseHeld){mouseHeld=null;release()}})
onblur=()=>{mouseHeld=null;touchLook=null;release()}
onkeydown=e=>{if(e.code==='Space'&&!$('pop').open){e.preventDefault();if(!e.repeat)press()}}
onkeyup=e=>{if(e.code==='Space')release()}
const quietMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
let tipFocus=0
let tracking=true,closeLook=false,zoomGoal=.5,zoomNow=.5,viewY=0,viewX=-.105,manualUntil=0,oldPhase='idle'
const wetPhase=()=>['wait','bite','fight'].includes(state)
function sidePull(){return state==='fight'&&started?Math.min(.52,(hookAt-remaining)*.32,(remaining-landing)*.4)*Math.sin(age*2.25):0}
function freeLook(){
 if(wetPhase()||state==='cast'){
 if(t>=manualUntil){yaw=viewY;pitch=viewX}
 manualUntil=t+2.2
 }
}
function setZoom(z){
 zoomGoal=clamp(z,.5,8)
 if(zoomGoal<=1)closeLook=false
}
function focusTarget(){tracking=true;manualUntil=0}
$('camMode').onclick=()=>cameraKey('KeyZ')
function cameraKey(code){
 if(code==="KeyK"||code==="KeyC")tackle(code==="KeyC"?2:0)
 if(code==='KeyH')document.body.classList.toggle('clean')
 if(code==='KeyZ'){
 const next=zoomGoal>=4?.5:Math.floor(zoomGoal)+1
 focusTarget();closeLook=next>1;setZoom(next)
 }
 if(code==='KeyF'){
 if(t<manualUntil||!tracking)focusTarget()
 else {tracking=false;yaw=viewY;pitch=viewX;closeLook=false;setZoom(1)}
 }
 if(code==='KeyR'){
 yaw=wetPhase()||state==='cast'?castYaw:0;pitch=-.105;setZoom(1);focusTarget()
 }
}
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||$('pop').open)return
 cameraKey(e.code)
})
surface.addEventListener('wheel',e=>{
 if($('pop').open||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 setZoom(zoomGoal*Math.exp(-clamp(e.deltaY*(e.deltaMode?20:1),-120,120)*.0058))
 if(wetPhase()){closeLook=zoomGoal>1.01;if(closeLook)focusTarget()}
},{passive:false})
function cameraMotion(dt,p){
const wet=wetPhase(),fight=state==='fight',fly=state==='cast'
if(state!==oldPhase){
 if(fly){manualUntil=0;if(zoomGoal>1)setZoom(1)}
 if(state==='idle'){if(t>=manualUntil&&tracking){yaw=castYaw;pitch=-.105}manualUntil=0;if(zoomGoal>1)setZoom(1)}
 oldPhase=state
}
const auto=tracking&&t>=manualUntil,near=Math.max(remaining,1),offsetX=sidePull()
const watchBite=auto&&state==='bite'&&!closeLook&&zoomGoal<=1
const watchFloat=watchBite&&!shrimp()&&d.floatOn!==false
let goalY=yaw,goalX=pitch,shake=0,roll=0
if(auto&&fly){
 let k=Math.min(1,age/.65)
 goalY=castYaw
 goalX=pitch*(1-k)+(-Math.atan2(2.19,near)+.06)*k+(quietMotion?0:.115*Math.sin(k*Math.PI))
}
if(auto&&wet){
 goalY=castYaw-Math.atan2(offsetX,near)
 goalX=-Math.atan2(p.y-(fight?0:.04),Math.hypot(near,offsetX))+(closeLook||watchFloat?0:fight?.085:.06)
 if(!quietMotion){
 if(state==='bite'&&!shrimp()&&!watchFloat)shake=-.016*Math.sin(age*26)*Math.exp(-age*4)
 if(fight){
 let tug=Math.min(1,.15+kg/52)*Math.min(1,stress/70)
 shake=(shrimp()?.015:.072)*Math.sin(Math.PI*Math.min(1,age/.32))+tug*.007*Math.sin(age*18)
 roll=tug*.005*Math.cos(age*12)
 }}
}
if(!wet&&!fly&&!quietMotion)goalX+=.0017*Math.sin(t*1.8)
let ease=1-Math.exp(-dt*(auto&&(wet||fly)?(closeLook?14:8):28))
let delta=goalY-viewY
viewY+=Math.atan2(Math.sin(delta),Math.cos(delta))*ease
viewX+=(goalX-viewX)*ease
// Aim above the normal sightline without following each twitch of the tip.
const watchTip=watchBite&&shrimp()
tipFocus+=((watchTip?1:0)-tipFocus)*(1-Math.exp(-dt*9))
if(tipFocus<.001)tipFocus=0
if(tipFocus>.999)tipFocus=1
const targetZoom=zoomGoal+(watchFloat?1:tipFocus)*((quietMotion?1.2:1.8)-Math.min(1,zoomGoal))
zoomNow+=(targetZoom-zoomNow)*(1-Math.exp(-dt*(tipFocus?16:10)))
if(Math.abs(targetZoom-zoomNow)<.001)zoomNow=targetZoom
let base=2*Math.atan(Math.tan(40*Math.PI/180)/C.aspect)*180/Math.PI
let fov=clamp(base,46,69)
if(C.zoom!==zoomNow||C.fov!==fov){C.fov=fov;C.zoom=zoomNow;C.updateProjectionMatrix();lastMirror=-1}
const viewPitch=clamp(viewX+shake/zoomNow,-1.16,.78)
if(Math.abs(C.rotation.y-viewY)+Math.abs(C.rotation.x-viewPitch)>.0006)lastMirror=-1
const aim=tipFocus*(quietMotion?.35:1)
C.rotation.set(viewPitch+.17*aim,viewY-.045*aim,roll,'YXZ')
// Compensate manual lens zoom in camera space, including the line attachment.
rodView.position.copy(p)
rodView.rotation.set(viewPitch,viewY,0,'YXZ')
const framing=Math.min(2,(1+(watchFloat?1:tipFocus)*(quietMotion?.2:.8))/zoomNow)
rodView.scale.set(framing,framing,1)
hands.visible=true
let status=Number(zoomNow.toFixed(1))+'×'
if($('camMode').textContent!==status)$('camMode').textContent=status
}

function range(p){
 if(shrimp())return 4+4*p
 let bank=Math.min(20,8+rating()*.64+drag()*.32)
 return Math.min(bank,clamp((10+12*p)*(1+pitch*1.65),5,18))
}
const sheets=["assets/fish/ikan-01.jpg","assets/fish/ikan-02.jpg","assets/fish/ikan-03.jpg","assets/fish/ikan-04.jpg","assets/fish/ikan-05.jpg","assets/fish/ikan-06.jpg","assets/fish/ikan-07.jpg","assets/fish/ikan-08.jpg","assets/fish/ikan-09.jpg","assets/fish/ikan-10.jpg","assets/fish/ikan-11.jpg","assets/fish/lagenda-01.jpg","assets/fish/lagenda-02.jpg"]
const bounds=[[0,355,694,1027,1396,1774],[0,355,710,1064,1419,1774],[0,356,819,1254],[0,418,836,1254],[0,418,836,1254],[0,389,790,1254],[0,383,730,1254],[0,415,838,1254],[0,408,830,1254],[0,392,823,1254],[0,416,836,1254]
,[0,415,837,1254],[0,409,816,1254]]
const firstPrawn=sheets.length
sheets.push(...['kecil','galah','raja','puteri'].map(n=>'assets/udang/'+n+'.jpg'))
bounds.push([0,360,724,1086,1448],[0,361,720,1084,1448],[0,419,817,1254],[0,416,830,1254])
function portrait(name,card=false){
let i=db.findIndex(item=>item[0]===name),sheet=i<10?Math.floor(i/5):2+Math.floor((i-10)/3),row=i<10?i%5:(i-10)%3
if(i>=43){sheet=firstPrawn+(i<51?Math.floor((i-43)/4):2+Math.floor((i-51)/3));row=i<51?(i-43)%4:(i-51)%3}
let cuts=bounds[sheet],total=cuts.at(-1),y=cuts[row]+1,h=cuts[row+1]-y-1
if(card){
let root=document.documentElement.style,key='--catch'+sheet
if(!root.getPropertyValue(key))root.setProperty(key,'url('+sheets[sheet]+')')
return '<span class="portrait" style="aspect-ratio:'+(i<10?887:i>=43&&i<51?1086:total)+'/'+h+';background-image:var('+key+');background-size:100% '+(100*total/h)+'%;background-position:center '+(100*y/(total-h))+'%"></span>'
}
return '<div class="fishPic" style="aspect-ratio:'+(i<10?887:i>=43&&i<51?1086:total)+'/'+h+'"><img alt="'+name+'" src="'+sheets[sheet]+'" style="transform:translateY(-'+(100*y/total)+'%)"></div>'
}
function land(){
let [name,,rate]=fish,value=+(kg*rate).toFixed(2),xp=Math.ceil(10+kg*3)+(fish[4]===6?500:0)
let firstCatch=!d.log[name];d.log[name]=Math.max(d.log[name]||0,kg);d.xp+=xp;refresh();idle()
let art=portrait(name)+(fish[4]===6?'<small>◆ '+(shrimp()?'UDANG':'IKAN')+' LAGENDA ◆</small>':'')+(firstCatch?'<small>★ BINTANG BAHARU</small>':'')
modal(art+'<small>'+tiers[fish[4]].toUpperCase()+' · TANGKAPAN BERJAYA　+'+xp+' XP</small><h1>'+name+' · '+weight(kg)+'</h1><button class=gold id=sell>Jual RM '+value.toFixed(2)+'</button><button id=free>Lepaskan +10 XP</button>')
$('sell').onclick=()=>{d.cash+=value;refresh();$('pop').close()}
$('free').onclick=()=>{d.xp+=10;refresh();$('pop').close()}}
function bar(x,c){return '<progress max=100 value="'+x+'" style="accent-color:'+c+'"></progress>'}
function update(dt){
age+=dt
if(state==='charge'){power=Math.abs(Math.sin(age*1.75));$('bars').innerHTML=bar(power*100,'orange')}
else if(state==='cast'&&age>.65)change('wait',shrimp()?'Batu ladung tenggelam…':d.floatOn===false?'Perhatikan tali…':'Perhatikan pelampung…',gear()?'Karau':'Tarik tali')
else if(state==='wait'){
retrieve(dt,false);meter()
if(remaining<=landing+.00001){idle('Umpan kembali ke jeti');return}
if(age<=wait)return
let pool=localFish(pools[$('bait').value]);fish=strikeFish(pool)
kg=+(fish[3]+(fish[1]-fish[3])*Math.random()**2.4).toFixed(shrimp()?3:2)
wind=0
if(shrimp()){change('bite','Getuan pertama… tunggu','Tunggu');return}
change('bite',fish[4]===6?'★ LAGENDA · Klik kiri untuk sentap!':'Klik kiri untuk sentap!','SENTAP SEKARANG')}
else if(state==='bite'&&shrimp()){
 if(age>3.5)idle('Udang terlepas!')
 else if(age>=1){$('msg').textContent=(fish[4]===6?'★ Lagenda · ':'')+'Tarikan kedua! Klik kiri untuk angkat';$('act').textContent='Angkat perlahan'}
}
else if(state==='bite'&&age>3)idle('Ikan terlepas! Cuba lagi.')
else if(state==='fight'){
retrieve(dt,true)
if(shrimp()&&started){
 let rush=age%3.5>2.9
 if(rush)remaining=Math.min(hookAt,remaining+dt*.85)
 stress+=dt*((held?9+kg*5-rating()*2:-25)+(rush?22:0))
}else if(started)stress+=dt*(held?(12+kg*1.24)/(1+rating()*.029+drag()*.047):-22)+dt*8*Math.sin(age*4)
if(!started&&age>3)stress-=dt*10
if(age<.32)$('msg').textContent='Tersangkut! · '+remaining.toFixed(1)+' m'
else if(shrimp()&&stress>72)$('msg').textContent='Lepas klik kiri · Kurangkan tegangan'
else meter()
$('bars').innerHTML=(shrimp()?'Stamina udang':'Stamina ikan')+bar(hp,'#67ddad')+'Tegangan tali'+bar(stress,stress>75||stress<15?'tomato':'orange')
if(stress>=100||stress<=0)idle(stress>=100?'Tali putus! Lepaskan lebih awal.':'Tali kendur! Karau lebih awal.')
else if(hp<=0&&remaining<=landing+.00001)land()
}}
function group(p,x=0,y=0,z=0){let g=new T.Group;p.add(g);g.position.set(x,y,z);return g}
function soft(p,c,x,y,z,a,b,d,rot=0){
let m=obj(new T.SphereGeometry(1,24,16),c,x,y,z,p);m.scale.set(a,b,d);m.rotation.z=rot; m.material.flatShading=false;return m}
function tube(p,c,a,b,r,r2=r){
let v=b.clone().sub(a),m=obj(new T.CylinderGeometry(r2,r,v.length(),28),c,0,0,0,p)
m.material.flatShading=false;m.position.lerpVectors(a,b,.5);m.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return m}
const atlas=new T.TextureLoader().load('assets/textures/peralatan.png')
atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=8
const pores=1,weave=2,rubber=3,alloy=4
function finish(m,metal=.1,rough=.42,tex=null){
let a=m.material;a.flatShading=false;a.metalness=metal;a.roughness=rough;a.envMapIntensity=metal>.5?1.45:.43
m.castShadow=m.receiveShadow=true
if(metal>.5&&!tex)tex=alloy
if(tex){
let uv=m.geometry.attributes.uv,x=(tex===weave||tex===alloy)?.51:.01,y=tex<3?.51:.01
let w=.48,h=.48
if(tex===pores&&m.geometry.type!=='CylinderGeometry'){w=.27;h=.23}
if(tex===weave&&m.geometry.type==='TubeGeometry'){w=.32;h=.23}
for(let i=0;i<uv.count;i++)uv.setXY(i,x+w*uv.getX(i),y+h*uv.getY(i))
a.map=atlas;a.bumpMap=atlas;a.bumpScale=tex===pores?.00008:tex===weave?.0009:.00018
if(tex===pores)a.color.setRGB(.97,.84,.76)
if(tex===weave)a.color.setRGB(1.14,1.2,1.16)
if(tex===rubber)a.color.setRGB(.78,.83,.87)
if(tex===alloy){a.color.multiplyScalar(1.42);a.roughnessMap=atlas}
}
a.needsUpdate=true;return m}
let studio=document.createElement('canvas');studio.width=512;studio.height=256
let light=studio.getContext('2d'),grad=light.createLinearGradient(0,0,0,256)
for(let [i,c] of [[0,'#c1dcff'],[.41,'#fff1ce'],[.48,'#293628'],[.56,'#0a1918'],[.7,'#698778'],[1,'#211812']])grad.addColorStop(i,c)
light.fillStyle=grad;light.fillRect(0,0,512,256);light.fillStyle='white'
for(let x of [29,118,234,358,440])light.fillRect(x,40,14,129)
const env=new T.CanvasTexture(studio);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;S.environment=env
let rig=group(S),reel=group(rig,-.042,-.167,-.182),crank=group(reel,-.074),rotor=group(reel,0,0,-.065)
const dark=0x202930,brass=0xebb057,steel=0xc6d3d7,skin=0xb87150,cloth=0x24454a
function shaft(p,z,l,r,c){return tube(p,c,new V(0,0,z),new V(0,0,z+l),r)}
function band(p,z,r,c,l=.004){return finish(shaft(p,z,l,r,c),.91,.19)}
function cable(p,points,r,c){let curve=new T.CatmullRomCurve3(points.map(a=>new V(...a)));return obj(new T.TubeGeometry(curve,24,r,10,false),c,0,0,0,p)}
const seat=group(rig)
finish(shaft(seat,-.235,.45,.033,0x13161b),.1,.8,rubber)
finish(shaft(seat,.108,.146,.036,0x242326),.05,.8,rubber)
for(let z of [-.239,-.219,-.115,.108,.117,.247])band(seat,z,.037,brass)
for(let j=0;j<11;j++)band(seat,-.208+.007*j,.036,j%2?dark:0x566163,.005)
band(seat,.255,.037,dark,.009);band(seat,.264,.029,brass,.002);band(seat,.267,.027,dark,.003)
finish(cable(reel,[[.042,.16,0],[.012,.105,.03],[0,.056,.03],[0,0,0]],.016,steel),.93,.17)
finish(soft(reel,dark,0,0,.012,.07,.064,.097),.8,.21)
finish(soft(reel,steel,0,-.009,.065,.053,.045,.055),.94,.17)
for(let i=0;i<6;i++)band(reel,.07+i*.005,.046-i*.002,i===2?brass:dark)
let spool=group(reel)
band(spool,-.201,.056,0x414952,.115)
for(let i=0;i<26;i++)finish(shaft(spool,-.194+i*.00325,.0034,.059,i%2?0xaebc83:0x738656),.14,.48)
for(let z of [-.205,-.111]){band(spool,z,.067,brass,.009);band(spool,z+.009,.065,steel)}
band(rotor,-.031,.076,dark,.032)
for(let j=0;j<18;j++){let a=j*Math.PI/9
let m=box(.069*Math.cos(a),.069*Math.sin(a),-.018,.017,.009,.021,0x070d12,rotor);m.rotation.z=a;finish(m,.6,.25)}
band(rotor,-.033,.077,brass);band(rotor,-.005,.077,steel)
for(let s of [-1,1]){
finish(cable(rotor,[[s*.061,0,-.003],[s*.079,0,-.05],[s*.083,0,-.132]],.011,steel),.92,.19)
finish(soft(rotor,brass,s*.082,0,-.134,.017,.017,.016),.9,.2)}
let bail=obj(new T.TorusGeometry(.083,.003,12,48,Math.PI),steel,0,0,-.134,rotor);bail.rotation.x=-1.17;finish(bail,.9,.14)
for(let [x,r,c] of [[.023,.038,steel],[.009,.035,dark],[-.005,.029,brass],[-.018,.022,steel]])finish(tube(crank,c,new V(x,0,0),new V(x-.014,0,0),r),.88,.19)
finish(cable(crank,[[-.025,0,0],[-.041,.035,0],[-.057,.092,0],[-.077,.107,0]],.012,brass),.9,.17)
finish(tube(crank,dark,new V(-.074,.107,0),new V(-.193,.107,0),.018,.022),.1,.6,rubber)
finish(soft(crank,brass,-.194,.107,0,.006,.021,.021),.88,.22)
function hand(p,s){
let g=group(p);g.scale.x=s
let pad=(x,y,z,a,b,d,c=dark,rot=0)=>finish(soft(g,c,x,y,z,a,b,d,rot),.04,.72,weave)
pad(.064,-.001,.009,.064,.073,.114)
pad(.073,.012,.046,.056,.067,.088,0x151b1f)
pad(.056,.033,-.045,.048,.049,.068,0x313d3f)
for(let j=0;j<4;j++){
let z=[-.069,-.021,.024,.066][j],r=[.024,.024,.022,.019][j],u=j===3?.009:0
let bend=[.016,.026,.021,.011][j]
let pts=[[.07,-.021,z],[.028,-.053,z],[-.014,-.055+u,z],[-.045,-.032+u,z+.002],[-.05,.001,z+.003],[-.039,bend,z+.003]]
finish(cable(g,pts.slice(0,4),r+.002,0x212729),.04,.7,weave)
finish(cable(g,pts.slice(2),r,skin),0,.56,pores)
let tip=pts[5];finish(soft(g,skin,...tip,r*.98,r,r*.94),0,.55,pores)
finish(soft(g,0xbc795e,tip[0]-r*.91,tip[1]+.007,tip[2],.004,.013,.012,-.43),0,.43)
for(let k=0;k<2;k++)finish(cable(g,[[-.065+u,-.013+k*.004,z-.01],[-.071+u,-.011+k*.004,z],[-.065+u,-.012+k*.004,z+.011]],.00064,0x884735),0,.78)
}
let thumb=finish(cable(g,[[.072,.034,.018],[.035,.062,-.003],[-.012,.062,-.037],[-.047,.046,-.061]],.027,skin),0,.54,pores)
finish(soft(g,skin,-.047,.046,-.061,.027,.027,.026),0,.5,pores)
let nail=finish(soft(g,0xc6886e,-.061,.064,-.065,.018,.005,.015,.59),0,.42);nail.rotation.y=-.48
finish(cable(g,[[.108,.032,.046],[.082,.059,.022],[.044,.061,.003]],.033,0x222b32),.08,.68,weave)
finish(cable(g,[[.03,.079,.009],[.048,.09,.013],[.076,.084,.027],[.101,.061,.05]],.0016,0xd3ab65),.12,.55)
for(let k=0;k<12;k++){
let a=k*.13
let pt=v=>[.048+.056*Math.sin(v),.081-.033*(1-Math.cos(v)),.02+.039*Math.sin(v)]
let stitch=finish(tube(g,0xe7c896,new V(...pt(a)),new V(...pt(a+.075)),.0011),.05,.6)
}
return g}
hand(rig,1).scale.setScalar(.89)
function sleeve(p,a,b){
let at=k=>a.clone().lerp(b,k)
finish(tube(p,skin,a,at(.53),.066,.083),0,.62,pores)
finish(tube(p,cloth,at(.36),b,.093,.138),.04,.78,weave)
for(let [k,c,r,l] of [[.14,dark,.076,.16],[.18,0x434a46,.078,.012],[.26,0x454749,.08,.012],[.29,0x151920,.09,.08],[.4,brass,.099,.009],[.42,0x102b32,.101,.042],[.47,0x548078,.104,.012],[.54,cloth,.11,.034],[.65,0x193739,.118,.025]])finish(tube(p,c,at(k),at(k+l),r,r+.002),c===brass?.72:.05,.58,c===brass?null:weave)}
sleeve(rig,new V(.077,-.017,.043),new V(.59,-.33,.55))
let left=group(reel),grip=group(left);grip.rotation.y=Math.PI/2
const glove=hand(grip,-1)
glove.scale.set(-.83,.84,.87)
const knobCenter=new V(-.135,.107,0)
let visualTurns=0,pullCycle=0
const handLine=new T.Line(new T.BufferGeometry().setFromPoints(Array.from({length:17},()=>new V())),new T.LineBasicMaterial({color:0xe0efe1,transparent:true,opacity:.84}))
handLine.frustumCulled=false
rig.add(handLine)
// Keep deposited loops fixed to the deck, independent of camera zoom and rotation.
let slackLength=0,laidLength=0,fallTime=0
const loopPoints=Array.from({length:801},(_,i)=>{
 const a=i*.14,r=.155+.028*Math.sin(a*.77)+.013*Math.sin(a*2.1)
 return new V(r*Math.cos(a)+.098*Math.sin(a*.19),.519+.003*Math.sin(a*1.35),r*.84*Math.sin(a)+.071*Math.cos(a*.34))
})
const coilPath=new T.CatmullRomCurve3(loopPoints)
coilPath.arcLengthDivisions=2400
const coilLength=coilPath.getLength()
const coil=new T.Mesh(new T.TubeGeometry(coilPath,1200,.0036,6,false),new T.MeshBasicMaterial({color:0xd3ded0}))
const coilShade=coil.clone()
coilShade.material=new T.MeshBasicMaterial({color:0x302113,transparent:true,opacity:.55})
coil.visible=coilShade.visible=false
S.add(coil,coilShade)
function resetSlack(){
 slackLength=laidLength=fallTime=0
 coil.visible=coilShade.visible=false
 const center=new V(-.68,0,-2.46).applyAxisAngle(upAxis,castYaw).add(C.position)
 coil.position.set(clamp(center.x,-1.55,1.55),0,clamp(center.z,1.25,4.53))
 coil.rotation.y=castYaw
 coilShade.position.copy(coil.position).add(new V(.006,-.005,.005))
 coilShade.rotation.y=castYaw
}
function laySlack(dt){
 if(slackLength>0)fallTime+=dt
 if(fallTime>.42)laidLength+=(slackLength-laidLength)*(1-Math.exp(-dt*7))
 const count=Math.min(1200,Math.floor(1200*laidLength/coilLength))
 coil.geometry.setDrawRange(0,count*36)
 coil.visible=coilShade.visible=!gear()&&count>0
 return coil.localToWorld(coilPath.getPointAt(count/1200))
}
const forearm=group(reel),wrist=new V(-.041,-.01,.072),elbow=new V(-.52,-.37,.49),axis=elbow.clone().sub(wrist).normalize()
sleeve(forearm,new V(),elbow.clone().sub(wrist))

syncSet()
for(let i=0;i<8;i++){
let q=i*Math.PI/4
finish(soft(reel,brass,.049*Math.cos(q),.041*Math.sin(q)-.009,.088,.003,.003,.004),.89,.2)}
let guides=[]
for(let i=1;i<10;i+=2)guides.push(obj(new T.TorusGeometry(.034-i*.002,.003,6,18),brass,0,0,0,S))
let mirror=C.clone(),target=new T.WebGLRenderTarget(1440,900),uni={waterTint:{value:new T.Color()},speed:{value:1},ref:{value:target.texture},tick:{value:0},lightness:{value:1}}
water.material=new T.ShaderMaterial({uniforms:uni,vertexShader:`varying vec4 clip;varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;clip=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position=clip;}`,
fragmentShader:`uniform sampler2D ref;uniform float tick,lightness,speed;uniform vec3 waterTint;varying vec4 clip;varying vec3 wp;
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y)-.5;}
void main(){
vec2 uv=clip.xy/clip.w*.5+.5;
vec2 p=wp.xz;float t=tick*speed;
float d=length(cameraPosition-wp);
float a=noise(p*vec2(1.4,4.)-t*vec2(.46,.26));
float b=noise(p*vec2(4.,14.)+vec2(-t,1.8*a+t*.43));
float c=noise(p*vec2(9.,32.)+vec2(-t*2.,b*1.6));
float w=a*.8+b*.8+c*.41;
float fade=smoothstep(0.,5.,24.-length(p-vec2(0.,3.)));
vec2 delta=vec2((a-b)*.009,w*.045)*fade;
vec2 st=clamp(vec2(uv.x,1.-uv.y+.004)+delta,.002,.998);
vec3 refl=texture2D(ref,st).rgb;
float fres=pow(1.-clamp(cameraPosition.y/d+.065*w,0.,1.),3.);
vec3 base=mix(vec3(.03,.068,.05),vec3(.088,.145,.098),.5+a*.5)*lightness;
base=mix(base,waterTint*lightness,.74);vec3 col=mix(base,refl,.17+.64*fres)+lightness*(.014*w+vec3(.88,.79,.56)*smoothstep(.62,.97,w)*.32);
gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`})
rip.forEach(m=>S.remove(m))
let tex=document.createElement('canvas');tex.width=tex.height=512
let ctx=tex.getContext('2d');ctx.fillStyle='#dedede';ctx.fillRect(0,0,512,512)
for(let i=0;i<43000;i++){ctx.fillStyle=i%2?'rgba(255,255,255,.31)':'rgba(22,35,20,.18)';let n=1+rnd()**6*10;ctx.fillRect(rnd()*512,rnd()*512,n,n*.65)}
let map=new T.CanvasTexture(tex);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(3,3)
for(let m of S.children)if(m.isMesh&&m.material.isMeshStandardMaterial&&m!==disk&&m!==bob&&m!==ring&&!guides.includes(m)){
m.material.map=map;m.material.flatShading=false;m.material.needsUpdate=true}
const rodView=group(S),hands=group(rodView),marker=obj(new T.RingGeometry(.24,.29,56),0xffc844,0,.06,0)
hands.rotation.x=.11
marker.material=new T.MeshBasicMaterial({color:0xffcf51,side:T.DoubleSide})
marker.rotation.x=-Math.PI/2
hands.add(rig,pole,...guides)
// Clip a luminous capsule just above the line guide.
const tipLight=group(hands)
function lampPart(geometry,color,y){
 const m=new T.Mesh(geometry,new T.MeshBasicMaterial({color,fog:false,toneMapped:false}))
 m.position.y=y;tipLight.add(m)
}
lampPart(new T.CylinderGeometry(.016,.019,.036,16),0x182426,.009)
lampPart(new T.CylinderGeometry(.012,.012,.102,16),0xbaff46,.078)
lampPart(new T.SphereGeometry(.012,16,10),0xe4ffac,.129)
const glowMap=document.createElement('canvas')
glowMap.width=glowMap.height=128
const glowCtx=glowMap.getContext('2d'),halo=glowCtx.createRadialGradient(64,64,0,64,64,64)
halo.addColorStop(0,'rgba(187,255,80,.84)')
halo.addColorStop(.32,'rgba(118,255,34,.35)')
halo.addColorStop(1,'rgba(65,255,16,0)')
glowCtx.fillStyle=halo;glowCtx.fillRect(0,0,128,128)
const glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(glowMap),blending:T.AdditiveBlending,depthWrite:false,fog:false}))
glow.scale.set(.18,.24,1);glow.position.y=.08;tipLight.add(glow)
const floatParts=bob.children.slice()
const floatMap=document.createElement('canvas')
floatMap.width=floatMap.height=128
const fc=floatMap.getContext('2d'),aura=fc.createRadialGradient(64,64,0,64,64,64)
aura.addColorStop(0,'#fffbc9')
aura.addColorStop(.12,'#ffdf42ef')
aura.addColorStop(.34,'#ff73188a')
aura.addColorStop(1,'#ff340000')
fc.fillStyle=aura;fc.fillRect(0,0,128,128)
const floatLight=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(floatMap),blending:T.AdditiveBlending,depthWrite:false,depthTest:false,fog:false}))
bob.add(floatLight)
function lightFloat(enabled){
 const night=enabled&&(d.hour>=18||d.hour<6)
 const biting=state==='bite'
 floatLight.visible=night
 for(const part of floatParts)part.material.emissiveIntensity=night?(biting?4:2.5):1
 if(!night)return
 // Keep a diffuse glow visible through the surface as the float dips.
 const pulse=biting&&!quietMotion?.5+.5*Math.sin(age*8):0
 const size=clamp(C.position.distanceTo(bob.position)*.042/C.zoom,.22,.78)
 floatLight.position.y=.095
 floatLight.scale.setScalar(size*(biting?1.3+.26*pulse:1))
 floatLight.material.opacity=biting?.78+.22*pulse:.58
}
function updateTipLight(hour){
 tipLight.visible=shrimp()&&(hour>=18||hour<6)
 if(!tipLight.visible)return
 tipLight.position.copy(end)
 tipLight.rotation.x=-.15-flex*.65
}
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
Object.assign(sun.shadow.camera,{left:-.72,right:.72,top:.72,bottom:-.72,near:.1,far:30})
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.bias=-.000013;sun.shadow.normalBias=.0011
S.add(sun.target)

let shore=new T.TextureLoader().load('assets/locations/sungai-kampung-hadapan.png',()=>lastMirror=-1)
shore.colorSpace=T.SRGBColorSpace;shore.anisotropy=4
let tint={value:new T.Color(1,1,1)}
let rear=new T.TextureLoader().load('assets/locations/sungai-kampung-belakang.png',()=>lastMirror=-1)
rear.colorSpace=T.SRGBColorSpace;rear.anisotropy=4
let shoreMat=new T.ShaderMaterial({side:T.BackSide,uniforms:{mapping:{value:new T.Vector2()},paired:{value:0},photo:{value:shore},otherBank:{value:rear},tint},vertexShader:`
varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
uniform sampler2D photo,otherBank;uniform vec2 mapping;uniform float paired;uniform vec3 tint;varying vec3 p;
void main(){
float az=atan(p.x,-p.z);
float edge=smoothstep(.92,1.15,abs(az));
float u=.49+az/2.38;
float r=.5+atan(-p.x,p.z)/4.48;
float v=.045+(p.y+65.)/18.7;
float rv=.018+(p.y+65.)/23.;
if(paired>.5){
edge=smoothstep(1.44,1.69,abs(az));
u=.5+az/3.43;r=.5+atan(-p.x,p.z)/3.43;
v=mapping.x+(p.y+65.)/25.;rv=mapping.y+(p.y+65.)/25.;
}
float skyV=mix(v,rv,edge);
if(paired>.5){v=.5+.5*clamp(v,.006,.992);rv=.5*clamp(rv,.006,.992);}
vec3 c=mix(texture2D(photo,clamp(vec2(u,v),.001,.999)).rgb,texture2D(otherBank,clamp(vec2(r,rv),.001,.999)).rgb,edge);
v=skyV;
c=mix(c,vec3(.34,.61,.91),smoothstep(.90,1.085,v));
gl_FragColor=vec4(c*tint,1.);
#include <colorspace_fragment>
}`})
let bank=new T.Mesh(new T.CylinderGeometry(24,24,132,192,1,true),shoreMat)
bank.position.set(0,65,3);S.add(bank)
let wood=document.createElement('canvas');wood.width=1024;wood.height=128
let pen=wood.getContext('2d');pen.fillStyle='#eee0cf';pen.fillRect(0,0,1024,128)
for(let j=0;j<3500;j++){pen.fillStyle=j%2?'#42250c20':'#fff4d935';pen.fillRect(rnd()*1024,rnd()*128,2+rnd()*170,.4+rnd())}
let grain=new T.CanvasTexture(wood);grain.anisotropy=4
for(let m of S.children)if(m.geometry?.parameters?.width===4&&m.position.y===.42)m.material.map=grain

let lastMirror=-1
const panoramas=Array.from({length:places.length},(_,i)=>{let el=document.createElement('div');el.className='place'+i;document.body.append(el);let url=getComputedStyle(el).backgroundImage.slice(5,-2);el.remove();return url})
const cuts=[[0,0],[0.03,0.03],[0.072,0.055],[0.04,0.04],[0.276,0.342],[0.05,0.115],[0.276,0.207],[0.026,0.025],[0.055,0.04],[0.065,0.04],[.035,.045]]

let activeScene=null
function applyPlace(){
let [name,,ids,color,speed]=places[place]
$('place').textContent=name+' · '+(freeMode?'Bebas':'Lokasi')+' (M)'
yaw=0;pitch=-.105;C.position.set(0,2.25,4)
let fallback=!localFish(targets[d.bait]).length
equip(fallback?targets.findIndex(row=>localFish(row).length):d.bait)
idle(fallback?'Umpan ditukar kepada '+baits[d.bait]:'Tahan klik kanan, lepas untuk baling')
let source=place?new T.TextureLoader().load(panoramas[place],()=>lastMirror=-1):shore
source.colorSpace=T.SRGBColorSpace;source.anisotropy=4
let uniS=shoreMat.uniforms
uniS.photo.value=source;uniS.otherBank.value=place?source:rear
uniS.mapping.value.set(...cuts[place])
uniS.paired.value=place?1:0
if(activeScene)activeScene.dispose()
activeScene=place?source:null
uni.waterTint.value.setHex(color);uni.speed.value=speed
lastMirror=-1;save()
}
applyPlace()

function renderRiver(f,dawn){
tint.value.setRGB(.065+.935*Math.min(1,f*3.4)+dawn*.36,.092+.908*Math.min(1,f*3.4)+dawn*.17,.16+.84*Math.min(1,f*3.4)+dawn*.05);uni.tick.value=t;uni.lightness.value=.18+f*.82+.34*dawn
if(t-lastMirror>.15){
lastMirror=t;mirror.copy(C);mirror.position.y*=-1;mirror.rotation.x=-C.rotation.x
let hidden=[water,marker,hands,bob,sinker,leader,terminal,line,ring].filter(m=>m.visible)
hidden.forEach(m=>m.visible=false);R.setRenderTarget(target);R.render(S,mirror);R.setRenderTarget(null);hidden.forEach(m=>m.visible=true)}
}

let clock=new T.Clock()
const keys=new Set(),moves={KeyQ:'q',KeyE:'e',KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d'}
let stride=0,sway=0,origin=new V(),offset=new V()
addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey||$('pop').open||!moves[e.code])return
 if(e.target.tagName==='SELECT'&&e.code.startsWith('Arrow'))return
 e.preventDefault();keys.add(e.code)
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',()=>keys.clear())
for(let b of document.querySelectorAll('#directions button')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.dir)}
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>keys.delete(b.dataset.dir)
}
function walk(dt){if(keys.has('KeyQ')||keys.has('KeyE'))freeLook()
 if(!$('pop').open)yaw=(yaw+dt*1.8*(Number(keys.has('KeyQ'))-Number(keys.has('KeyE'))))%(2*Math.PI)
 let down=k=>Number([...keys].some(code=>(moves[code]||code)===k))
 let dx=down('d')-down('a'),dz=down('s')-down('w'),speed=dt*1.65/Math.max(1,Math.hypot(dx,dz))
 let p=C.position,x=p.x,z=p.z
 if($('pop').open)keys.clear()
 else if(state==='idle'||state==='charge'){
 p.x=T.MathUtils.clamp(x+(dx*Math.cos(yaw)+dz*Math.sin(yaw))*speed,-1.48,1.48)
 p.z=T.MathUtils.clamp(z+(dz*Math.cos(yaw)-dx*Math.sin(yaw))*speed,1.38,4.56)
 }
 let travel=Math.hypot(x-p.x,z-p.z)
 stride+=travel*6
 sway+=((travel>0?1:0)-sway)*(1-Math.exp(-dt*10))
 p.y=2.25+.033*sway*Math.sin(stride)
 cameraMotion(dt,p)
 marker.visible=!document.body.classList.contains('clean')&&(state==='idle'||state==='charge')
 let reach=range(state==='idle'?.5:power)
 marker.position.set(p.x-Math.sin(yaw)*reach,.055,p.z-Math.cos(yaw)*reach)
 offset.set(0,-2.25,-4)
 if(state==='idle'||state==='charge')origin.set(p.x,0,p.z-4)
 if(travel||sway>.01)lastMirror=-1
 $('directions').hidden=state!=='idle'&&state!=='charge'
}

function floatLabel(){
let on=!shrimp()&&d.floatOn!==false,btn=$('floatToggle')
btn.disabled=shrimp()
btn.title=shrimp()?'Batu ladung · Dasar':'Tukar pelampung sebelum baling (P)'
if(shrimp()){btn.removeAttribute('aria-pressed');btn.textContent='Batu ladung · Dasar';return}
btn.setAttribute('aria-pressed',String(on));btn.textContent=on?'✓ Pelampung · P':'Tanpa pelampung · P'
}
$('floatToggle').onclick=()=>{
if(state!=='idle'||$('pop').open)return
d.floatOn=d.floatOn===false;floatLabel();save()
}
addEventListener('keydown',e=>{if(e.code==='KeyP'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!$('pop').open)$('floatToggle').click()})
floatLabel()
const lens=$('zoom'),ctxL=lens.getContext('2d'),tileCache=[],cards=new Map()
let fitted=-1,focusRig=false
$('rigSwitch').onclick=()=>{focusRig=!focusRig;$('lens').classList.toggle('wide',focusRig)}
function loadBait(i){
let original=i
if(i>=74)i=11
let n=i>=70?6:Math.floor(i/12)
if(!tileCache[n]){
let pic=new Image(),el=document.createElement('div');el.className='atlas'+n;document.body.append(el)
pic.src=getComputedStyle(el).backgroundImage.slice(5,-2);el.remove()
tileCache[n]=pic}
let pic=tileCache[n]
if(!pic.naturalWidth)return false
let card=cards.get(i)
if(!card){
card=document.createElement('canvas');card.width=card.height=420
let g=card.getContext('2d'),cols=n>=5?2:3,w=pic.width/cols,h=pic.height/(n===6?2:n===5?5:4)
let artificial=i>=51&&i<70||i===23,ownHook=i>=55&&i<70||i===23
let side=artificial?358:251
let tmp=document.createElement('canvas');tmp.width=tmp.height=side
let c=tmp.getContext('2d')
c.drawImage(pic,i%cols*w+2,Math.floor((n===6?i-70:i%12)/cols)*h+2,w-4,h-4,0,0,side,side)
let pixels=c.getImageData(0,0,side,side),data=pixels.data
for(let k=0;k<data.length;k+=4){
let r=data[k],green=data[k+1],b=data[k+2],teal=Math.min(green-r,b-r)
if(teal>5&&Math.abs(green-b)<27&&green<145)data[k+3]=Math.max(0,255-(teal-5)*20)
if(green<28&&r<19&&b<30)data[k+3]*=.4
}
c.putImageData(pixels,0,0)
let x=(420-side)/2,y=ownHook?43:artificial?52:127
let metal=g.createLinearGradient(0,0,0,385)
;['#464d51','#fff','#718085','#eef2eb','#293939','#dbe1db'].forEach((v,j)=>metal.addColorStop(j/5,v))
function wire(width){g.lineCap='round';g.lineJoin='round';g.strokeStyle='#122326';g.lineWidth=width+4;g.stroke();g.strokeStyle=metal;g.lineWidth=width;g.stroke()}
g.beginPath();g.arc(210,17,11,0,Math.PI*2);wire(6)
g.beginPath();g.moveTo(210,29)
if(ownHook){
let closest=999,bx=210,by=147
for(let u=4;u<side-4;u+=2)for(let v=4;v<side-4;v+=2){
let score=v+Math.abs(u-side/2)*.8
if(score<closest&&data[(v*side+u)*4+3]>200){closest=score;bx=x+u;by=y+v+5}}
if(i===64){bx=378;by=202}else if([59,60,61,63,68,69].includes(i)){bx=57;by=193}g.lineTo(bx,by);wire(5)
}else{
g.bezierCurveTo(211,85,149,123,149,224);g.lineTo(149,286);g.bezierCurveTo(150,415,324,405,320,278);wire(12)
}
if(i===2){
 g.save()
 g.filter='brightness(1.48) saturate(1.55)'
 g.drawImage(tmp,x-25,y-12,side+50,side+50)
 g.restore()
}else g.drawImage(tmp,x,y)
if(!ownHook){
g.beginPath();g.moveTo(293,352);g.quadraticCurveTo(325,323,320,278);g.lineTo(309,237);g.lineTo(301,278);wire(9)
g.beginPath();g.moveTo(309,236);g.lineTo(311,209);g.lineTo(316,254);g.fillStyle='#d6dadb';g.fill()
}
cards.set(i,card)
}
let c=lureCard.getContext('2d');c.clearRect(0,0,420,420);c.drawImage(card,0,0);lureTex.needsUpdate=true
fitted=original;$('baitTitle').textContent=baits[original];return true
}
const sinker=group(S)
finish(soft(sinker,0x808789,0,-.047,0,.032,.052,.032),.74,.37)
finish(obj(new T.TorusGeometry(.011,.003,8,20),0xadb4b8,0,.008,0,sinker),.8,.28)
const settle=()=>state==='wait'?T.MathUtils.smoothstep(age,0,1.35):wetPhase()?1:0
function bottomRig(g,k,wet){
 const y=115+267*k, x=131-55*k, ax=165+63*k+4*Math.sin(t*3), ay=204+24*k
 if(wet){
  g.fillStyle='#67543e';g.fillRect(0,415,340,71)
  for(let j=0;j<95;j++){
   g.fillStyle=['#937c5f','#42392f','#705f47','#534833'][j%4]
   g.beginPath();g.ellipse((j*97)%345,418+(j*37)%70,5+j%13,4+j%6,j*.07,0,Math.PI*2);g.fill()
  }
 }
 g.strokeStyle='#d7e7d9';g.lineWidth=2;g.beginPath();g.moveTo(113,0);g.lineTo(x,y)
 g.quadraticCurveTo(ax-37,y+33,ax,ay+4);g.stroke()
 let metal=g.createLinearGradient(x-20,y,x+20,y)
 ;['#252d31','#919d9f','#e0e6df','#697377','#202829'].forEach((c,i)=>metal.addColorStop(i/4,c))
 g.strokeStyle=metal;g.lineWidth=5;g.beginPath();g.arc(x,y,6,0,Math.PI*2);g.stroke()
 g.fillStyle=metal;g.beginPath();g.ellipse(x,y+23,19,25,0,0,Math.PI*2);g.fill()
 g.drawImage(lureCard,ax-106,ay,212,212)
}
let flex=0
function prawnLoad(){
 if(state==='bite'){
  const a=age%1, pulse=Math.sin(Math.PI*Math.min(1,a/.88))**2
  return .055+(age>=1?.14:.01)+pulse*(.098+.087*Math.sin(age*23))
 }
 if(state==='fight')return .12+stress*.003+Math.min(kg,2)*.046+wind*(.105+.025*Math.sin(revs*6.28))+.045*Math.sin(age*11)
 return state==='wait'?settle()*(.04+.15*wind):0
}
function drawRig(tip,active,casting,fight){
let bottom=shrimp(),hasFloat=!bottom&&d.floatOn!==false
sinker.visible=bottom
if(!bottom&&$('floatToggle').getAttribute('aria-pressed')!==String(hasFloat))floatLabel()
lightFloat(hasFloat);bob.visible=hasFloat;leader.visible=hasFloat||bottom;terminal.visible=line.visible=true
let i=Number(d.bait)
if(fitted!==i&&!loadBait(i))return
let wet=active&&!casting,move=wet&&held&&state!=='bite',tilt=move?.44:0
if(!active)bob.position.copy(tip).add(new V(.065*Math.sin(t*2),-1.13,.05))

bob.rotation.set(0,active?castYaw:yaw,.045*Math.sin(t*3)+(move?.19:0),'YXZ')
let point=bob.localToWorld(new V(0,-.116,0))
let swing=tilt+.055*Math.sin(t*(move?6:2))
terminal.position.set(Math.sin(swing)*.55,-.55*Math.cos(swing),-(move?.19:0)).applyAxisAngle(upAxis,active?castYaw:yaw).add(point)
if(bottom){
 let k=settle(),depth=1.15+.19*remaining
 point.copy(bob.position)
 if(wet)point.y=-(depth-.1)*k
 sinker.position.copy(point)
 terminal.position.set(.04*Math.sin(t*3),-.55+.66*k,-.53*k).applyAxisAngle(upAxis,active?castYaw:yaw).add(point)
 swing*=1-k
}
// Keep the hanging worm readable at wide angles without enlarging the cast.
let hookSize=.23
if(i===2&&!active){
 const depth=terminal.position.clone().sub(C.position).dot(C.getWorldDirection(new V()))
 const viewportHeight=2*depth*Math.tan(C.fov*Math.PI/360)/C.zoom
 hookSize=clamp(viewportHeight*.09,.23,.85)
}
hookSprite.scale.setScalar(hookSize)
hookSprite.center.set(.5,.97);hookSprite.material.rotation=swing
let attr=leader.geometry.attributes.position
attr.setXYZ(0,point.x,point.y,point.z);attr.setXYZ(1,...terminal.position.toArray());attr.needsUpdate=true
let g=ctxL,w=340,h=486
g.clearRect(0,0,w,h)
let rise=state==='bite'?50+Math.sin(t*15)*15:fight?25:Math.sin(t*3)*4
let x=170-tilt*60,y=94+rise,ax=170+tilt*100+Math.sin(t*2)*7,ay=227+rise*.6
let grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#456d69');grad.addColorStop(.27,'#1e5256');grad.addColorStop(1,'#041e27');g.fillStyle=grad;g.fillRect(0,0,w,h)
if(bottom)return bottomRig(g,settle(),wet)
g.lineWidth=2;g.strokeStyle='#dceaddcb';g.beginPath();g.moveTo(115,0);if(hasFloat)g.lineTo(x,y);g.lineTo(ax,ay+4);g.stroke()
if(hasFloat){g.save();g.translate(x,y);g.rotate(tilt*.65+.05*Math.sin(t*3))
if(floatLight.visible){
 g.shadowColor='#ffbc22';g.shadowBlur=state==='bite'?34:19
 g.fillStyle='#ffd339';g.beginPath();g.ellipse(0,0,23,41,0,0,Math.PI*2);g.fill()
}
g.fillStyle='#ffe432';g.fillRect(-4,-81,8,139);g.fillStyle='#ff2710';g.fillRect(-4,-70,8,38)
g.beginPath();g.ellipse(0,0,23,41,0,0,Math.PI*2);g.clip()
g.fillStyle='#ff3518';g.fillRect(-25,-42,50,42);g.fillStyle='#ffdf08';g.fillRect(-25,0,50,42)
let shine=g.createLinearGradient(-23,0,23,0);shine.addColorStop(0,'#0005');shine.addColorStop(.3,'#fff5');shine.addColorStop(.52,'#fff0');shine.addColorStop(1,'#0008');g.fillStyle=shine;g.fillRect(-24,-42,48,84);g.restore()}
if(wet){
g.strokeStyle='#afffffb0';g.beginPath();for(let j=0;j<=340;j+=3)g.lineTo(j,120+3*Math.sin(j*.08+t*3));g.stroke()
g.fillStyle='#0c63753d';g.fillRect(0,122,340,h-122)}
g.save();g.translate(ax,ay);g.rotate(-swing*.55);g.drawImage(lureCard,-113,0,226,226);g.restore()
}

function frame(){
let dt=Math.min(.1,clock.getDelta());walk(dt);t+=dt;if(!$('pop').open){update(dt);d.hour=(d.hour+dt/120)%24}
let h=d.hour,u=(h-6)*Math.PI/12,f=Math.max(0,Math.sin(u)),dawn=Math.max(0,1-Math.abs(Math.sin(u))*3)
$('time').textContent=(f?'☀ ':'☾ ')+[Math.floor(h),Math.floor(h*60)%60].map(x=>('0'+x).slice(-2)).join(':')
S.background=new T.Color(0x152842).lerp(new T.Color(0x80d5ed),Math.min(1,f*3.4)).lerp(new T.Color(0xffbf84),dawn)
S.fog.color.copy(S.background).lerp(new T.Color(0xfff2d3),.38*f);sun.intensity=f*2.1;sky.intensity=.56+f*1.48+dawn;sun.intensity+=1.18*dawn;sun.position.set(-8,7,5)
disk.visible=false;disk.position.set(-11,7+Math.abs(Math.sin(u))*9,-42);disk.material.color.set(f?0xffefac:0xeefaff)
let fight=state==='fight',casting=state==='cast',active=fight||casting||state==='wait'||state==='bite',a=casting?age/.65:1
bob.visible=line.visible=active;ring.visible=active&&!casting&&(!shrimp()||state==='wait'&&age<.65)
let lateral=sidePull()
bob.position.set(lateral,casting?1.6*(1-a)+3*Math.sin(a*Math.PI):.043+.013*Math.sin(t*4)+(state==='bite'?-.22+.14*Math.sin(t*15):0),casting?-1-(dist-1)*a:-remaining).applyAxisAngle(upAxis,castYaw)
bob.position.add(origin);bob.visible=active&&!fight; if(fight)bob.position.y=.015
ring.position.set(bob.position.x,.06,bob.position.z);ring.scale.setScalar(fight?.22+(age*1.25)%.86:.12+(t*.5)%.8)
flex+=((shrimp()?prawnLoad():0)-flex)*(1-Math.exp(-dt*(state==='bite'?38:13)))
let w=Math.min(1.48,C.aspect),bend=shrimp()?0:fight?stress*.0055/(1+rating()*.012)+.12*Math.sin(Math.PI*Math.min(1,age/.32)):0,raise=state==='charge'?power:casting?(1-a)*Math.cos(a*5):0
start.set(w*.369,1.99+.08*raise+.02*Math.sin(t*2)+bend*.18,2.84)
end.set(.19*w,2.69+(!shrimp()&&state==='bite'&&d.floatOn===false?-.17+.12*Math.sin(age*24):0)+(fight?(shrimp()?.15:.66)*Math.sin(Math.PI*Math.min(1,age/.32)):0)+.03*Math.sin(t*2)+bend+raise*1.46,-.2+raise*.64)
if(shrimp()){end.y-=flex;end.z+=flex*flex*.25}
start.add(offset);end.add(offset);start.x+=.02*sway*Math.sin(stride*.5);start.y-=.18*sway;end.y-=.68*sway;let dir=end.clone().sub(start);dir.y+=shrimp()?flex:bend*1.8
rig.position.copy(start);rig.quaternion.setFromUnitVectors(new V(0,0,-1),dir.normalize())
seat.visible=reel.visible=!!gear()
const manual=!gear()
const pulling=active&&!casting&&(!manual||wind>0)
if(manual&&state==='cast')pullCycle=0
reachHand=clamp(reachHand+(pulling?1:-1)*dt*3.6,0,1)
const parent=manual?rig:reel
if(left.parent!==parent)parent.add(left,forearm)
const reach=reachHand*reachHand*(3-2*reachHand)
left.visible=reach>0
// Smooth the start and stop without changing the amount of line retrieved.
visualTurns+=(revs-visualTurns)*(1-Math.exp(-dt*18))
const phase=visualTurns*Math.PI*2
const ca=-phase+.052*Math.sin(phase*2)
crank.rotation.x=ca
rotor.rotation.z=-ca*4.8
spool.position.z=-.012*Math.sin(ca*.425)
// Follow the knob in reel space. Only roll the palm around its axle.
const contact=laySlack(dt)
handLine.visible=manual&&left.visible
if(manual){
 // Draw the running line back, then slide the relaxed hand forward.
 const smooth=T.MathUtils.smoothstep
 const stroke=smooth(pullCycle,.08,.61)-smooth(pullCycle,.66,1)
 const open=Math.sin(Math.PI*clamp((pullCycle-.61)/.39,0,1))
 left.position.set(-.28-.32*stroke-.09*open,-.16-.12*stroke+.065*open,-.48+.42*stroke)
 left.rotation.set(.17+.38*stroke,-.42+.24*stroke,.14-.31*stroke)
 grip.rotation.y=.32+.26*open
 glove.scale.set(-.77-.21*open,.76+.24*open,.87)
 // The line runs from the bamboo tip through the palm and hangs below it.
 const guide=end.clone().sub(start).applyQuaternion(rig.quaternion.clone().invert())
 const pinch=left.position.clone().addScaledVector(new V(-.34,-.48,.2),1-reach).add(new V(.012+.034*open,.016,0))
 const palm=rig.localToWorld(pinch.clone())
const drop=Math.min(1,fallTime/.42)**2
const points=handLine.geometry.attributes.position
 for(let i=0;i<=16;i++){
  const q=i/10
  const a=i<=10?guide.clone().lerp(pinch,q):pinch.clone()
  if(i<=10)a.y-=(.04+.11*open)*4*q*(1-q)
  else {
   const u=(i-10)/6*drop
   a.copy(palm).lerp(contact,u*u)
   a.y=T.MathUtils.lerp(palm.y,contact.y,1-(1-u)**2)
   a.x+=.05*Math.sin(phase+u)*Math.sin(Math.PI*u)
   rig.worldToLocal(a)
  }
  points.setXYZ(i,a.x,a.y,a.z)
 }
 points.needsUpdate=true
 handLine.material.opacity=.85*reach
}else{
grip.rotation.y=Math.PI/2
glove.scale.set(-.83,.84,.87)
left.position.copy(knobCenter).applyQuaternion(crank.quaternion).add(crank.position)
left.rotation.set(.08+.19*Math.cos(ca)-.09*Math.sin(ca),0,0)
}
left.position.x-=(1-reach)*.34
left.position.y-=(1-reach)*.48
left.position.z+=(1-reach)*.2
left.scale.setScalar(.81)
forearm.visible=left.visible
forearm.position.copy(wrist).multiplyScalar(.81).applyQuaternion(left.quaternion).add(left.position)
const armDirection=(manual?new V(-1.02,-.62,.45):elbow.clone()).sub(forearm.position)
armDirection.y+=.036*Math.cos(ca-.45)
armDirection.z+=.045*Math.sin(ca-.45)
forearm.quaternion.setFromUnitVectors(axis,armDirection.normalize())
forearm.scale.setScalar(manual?1.02:.81)
let prev=start
segments.forEach((m,i)=>{let k=(i+1)/10,v=start.clone().lerp(end,k);v.y+=bend*2*k*(1-k)
if(shrimp()){v.y+=flex*(k-k**3);v.z-=flex*flex*.25*(k-k**4)}
m.position.lerpVectors(prev,v,.5);m.scale.y=v.distanceTo(prev)*1.015;m.quaternion.setFromUnitVectors(new V(0,1,0),v.clone().sub(prev).normalize());prev=v
if(i%2){let g=guides[(i-1)/2];g.visible=!!gear();g.position.copy(v);g.position.y-=.032-i*.0016}})
updateTipLight(h)
let tip=hands.localToWorld(end.clone())
if(casting){let a0=tip.clone().add(new V(0,-1.13,0));bob.position.lerp(a0,(1-a)**3)}
drawRig(tip,active,casting,fight)
if(!line.userData.curve){
line.userData.curve=true;line.geometry.dispose();line.geometry=new T.BufferGeometry()
line.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(17*3),3))
line.material.transparent=true;line.material.opacity=.8}
let lineEye=shrimp()?sinker.position:d.floatOn===false?terminal.position:bob.localToWorld(new V(0,.15,0));let cord=line.geometry.attributes.position
for(let j=0;j<=16;j++){
let q=j/16,v=tip.clone().lerp(lineEye,q)
v.y-=(active?Math.min(.37,remaining*.024):.009)*(fight?.08:held?.25:1)*4*q*(1-q)
cord.setXYZ(j,v.x,v.y,v.z)}
cord.needsUpdate=true;line.frustumCulled=false
sun.target.position.copy(hands.localToWorld(rig.position.clone()))
sun.position.set(-4,7,2).add(sun.target.position)
if(document.body.classList.contains('clean')&&!active)sinker.visible=bob.visible=line.visible=terminal.visible=leader.visible=hands.visible=false
renderRiver(f,dawn)
R.render(S,C);requestAnimationFrame(frame)}
frame()
