// Shared 600 × 400 canvas. A change owns its center, hit radius and two local drawings.
function circle(x,y,r,color){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>'}
function path(d,color){return '<path d="'+d+'" fill="'+color+'"/>'}
function group(x,y,s,content){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+content+'</g>'}
const star=path('M0 -32L10 -11L34 -8L17 9L21 32L0 21L-22 32L-18 9L-34 -8L-10 -11Z','#ffdc45')
const cloud=path('M-58 12Q-62 -10 -31 -11Q-7 -58 20 -17Q47 -23 46 -6Q67 -4 56 12Z','white')
const sun=circle(0,0,40,'#ffb838')+circle(0,0,30,'#ffe266')+path('M-14 -4v4M14 -4v4M-9 10Q0 18 9 10','none')
const grass=path('M0 231Q135 165 300 228T600 210V400H0Z','#97dc69')+path('M0 311Q122 245 292 300T600 280V400H0Z','#65bd63')
const flower=Array.from({length:5},(_,i)=>circle(16*Math.sin(i*1.257),16*Math.cos(i*1.257),10,'#fffdf0')).join('')+circle(0,0,10,'#ffc543')
const fruit=color=>circle(0,0,25,color)+path('M0 -23Q-5 -48 25 -39Q22 -24 0 -23','#98e041')+circle(-10,-8,5,'white')
const rabbit=group(335,182,1.48,portrait('兔'))
const wave=path('M-38 0q19 14 38 0q19 14 38 0','none')
const fish=path('M-24 0L-46 -20V20ZM-24 0Q0 -43 43 0Q0 43 -24 0','#ff8756')+circle(21,-3,4,'#233847')
const tent=path('M106 329L245 121L409 137L543 329Z','#ff9941')+path('M106 329L245 121L387 329Z','#ffdf69')+path('M169 329L245 212L318 329Z','#483a51')+path('M228 100L245 121L263 100','none')
const scenes=[
 {name:'兔兔果园',sky:'#9be7ff',
  base:group(291,76,1,cloud)+group(519,67,1,sun)+grass+
   path('M112 304L129 173H178L193 304Z','#a7653a')+path('M145 232l17 -26M152 259v18','none')+
   path('M54 198C-12 168 13 79 71 78C76 9 191 0 211 70C300 73 284 201 222 202Q139 247 54 198Z','#44b868')+
   group(89,148,.83,fruit('#ff5348'))+group(211,135,.83,fruit('#ff5348'))+
   path('M352 367Q345 262 407 261Q470 262 462 367Z','#ffa8bc')+rabbit+
   group(315,347,.82,flower)+group(59,295,.65,flower)+group(527,315,1,flower)+group(236,268,.52,flower)+
   path('M387 126Q423 173 379 188','none'),
  changes:[
   [146,92,43,fruit('#ff5348'),fruit('#ffdf35')],
   [387,106,53,path('M0 -49L42 -9L0 46L-42 -9Z','#ff786f')+path('M-42 -9H42M0 -49V46','none'),path('M0 -49L42 -9L0 46L-42 -9Z','#ae8af8')+circle(0,-5,14,'#fff3ba')],
   [161,344,46,group(0,0,1.22,flower),'']
  ]},
 {name:'海边假日',sky:'#81ddff',
  base:group(89,69,1,sun)+group(240,46,.88,cloud)+group(510,91,.93,cloud)+
   path('M0 151H600V400H0Z','#28bdda')+path('M0 263Q117 234 270 267T600 249V400H0Z','#ffe091')+
   path('M0 274Q117 245 270 278T600 260','none')+
   group(117,199,.81,wave)+group(277,233,.65,wave)+group(514,185,.91,wave)+
   path('M295 148H440L412 182H319Z','#ff6b53')+path('M362 148V31L300 137H362','#fffceb')+
   path('M131 336V181','none')+path('M22 223Q53 118 131 134Q214 119 240 223Q214 240 187 223Q130 240 76 223Q49 240 22 223Z','#ff6d5a')+
   path('M76 223Q89 152 131 134Q174 151 187 223Q130 240 76 223','#fff2ca')+
   path('M423 358L409 288H489L475 358Z','#ee6a58')+path('M412 292Q448 231 486 292','none')+
   group(535,337,.53,star)+group(63,361,.45,star),
  changes:[
   [396,99,48,path('M-27 33V-52L31 33Z','#ffcf40'),path('M-27 33V-52L31 33Z','#a16be3')],
   [514,225,48,fish,''],
   [130,180,39,circle(0,0,19,'#54bfea'),group(0,0,.72,star)],
   [284,336,47,star,circle(0,0,31,'#fff5cb')+path('M-27 -13Q0 1 25 -16L31 3Q0 26 -30 4Z','#ef6749')]
  ]},
 {name:'星空露营',sky:'#474b97',
  base:group(202,62,.45,star)+group(349,69,.59,star)+group(550,126,.36,star)+group(37,142,.35,star)+
   path('M0 248L124 105L257 255L374 136L600 264V400H0Z','#777bc1')+
   path('M69 169L124 105L181 170L131 153L107 169Z','#fffbf0')+
   path('M0 274Q195 207 372 250T600 217V400H0Z','#56aa83')+
   path('M0 335Q203 284 600 343V400H0Z','#387e71')+tent+
   group(193,229,1.05,portrait('熊'))+group(370,365,.47,flower)+group(570,313,.5,flower)+
   path('M86 308V186M42 269L86 162L130 269Z','#49c389'),
  changes:[
   [82,66,48,circle(0,0,36,'#ffef9b'),path('M15 -34A37 37 0 1 0 28 26Q-25 18 15 -34','#ffef9b')],
   [472,66,45,star,''],
   [81,222,39,group(0,0,.68,star),circle(0,0,15,'#ff8064')],
   [416,245,49,circle(0,0,30,'#a1e9ff')+path('M0 -30V30M-30 0H30','none'),path('M-30 -30H30V30H-30Z','#ffe696')+path('M0 -30V30M-30 0H30','none')],
   [142,354,42,path('M-12 25V-8H12V25Z','#ffefcf')+path('M-32 2Q-24 -55 17 -26Q30 -18 32 2Z','#ff685b')+circle(0,-15,6,'white'),'']
  ]}
]
function illustration(scene,side){
 return '<rect width="600" height="400" fill="'+scene.sky+'"/><g stroke="#253e48" stroke-linejoin="round" stroke-linecap="round" stroke-width="4">'+scene.base+
 scene.changes.map(([x,y,r,a,b])=>group(x,y,1,side?b:a)).join('')+'</g>'
}
