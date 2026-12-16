// Additional scenes use the same 600 × 400 coordinates as scenes.js.
{
const C=circle,P=path,G=group
const red='#ff6858',yellow='#ffdf59',blue='#60cef4',green='#83d966',pink='#ff9fce',purple='#ac91f6',cream='#fff5da',ink='#253e48'
const rect=(x,y,w,h,c,r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const row=(n,dx,x,y,art)=>Array.from({length:n},(_,i)=>G(x+i*dx,y,1,art)).join('')
const icon=(x,y,s,name)=>G(x-s/2,y-s/2,s/100,portrait(name))
const heart=P('M0 23C-53 -8 -17 -38 0 -16C17 -38 53 -8 0 23Z',red)
const mini=G(0,0,.69,star),bloom=G(0,0,.85,flower)
const flag=c=>P('M-19 32V-30L27 -14L-19 2',c)
const bow=P('M0 0Q-36 -36 -31 0Q-36 36 0 0Q36 36 31 0Q36 -36 0 0',pink)+C(0,0,9,red)
const wheel=C(0,0,39,ink)+C(0,0,28,cream)+C(0,0,11,red)
const tree=P('M-7 0V46H7V0Z','#b67846')+P('M0 -68L-35 -10H-22L-46 24H46L22 -10H35Z',green)
const pane=rect(-26,-25,52,50,blue)+P('M-26 0H26M0 -25V25','none')
const tri=P('M0 -25L27 21H-27Z',yellow)
const dots=(c,n=3)=>row(n,17,-(n-1)*8.5,0,C(0,0,6,c))
const balloon=c=>P('M0 22Q-10 33 0 38M-6 26H6L0 17Z',c)+C(0,-4,25,c)+C(-9,-12,5,cream)
const change=(x,y,a,b='',r=39)=>[x,y,r,a,b]
const sky=G(67,64,.9,sun)+G(222,65,.9,cloud)+G(490,57,1.1,cloud)
scenes.push({
 name:'动物列车',sky:'#a8e8ff',
 base:sky+grass+G(555,184,1.3,tree)+row(14,47,-5,349,rect(0,0,29,30,'#c28a5e',3))+rect(-4,335,608,17,'#65788c',1)+
 rect(31,153,239,152,yellow)+rect(19,135,263,24,red)+rect(51,171,200,82,cream)+icon(102,209,82,'猪')+icon(203,209,82,'猫')+
 rect(267,274,51,16,ink)+rect(308,122,137,175,red)+rect(296,109,161,22,blue)+rect(327,146,99,82,cream)+icon(376,187,85,'熊猫')+
 rect(479,131,47,94,ink)+rect(463,121,79,21,red)+rect(430,204,131,93,blue,20)+rect(295,281,284,24,yellow)+
 row(2,136,82,301,wheel)+G(370,296,1.16,wheel)+G(505,302,.88,wheel),
 changes:[change(347,67,flag(red),flag(yellow),42),change(150,100,bow),change(145,278,heart,mini),change(503,246,C(0,0,24,yellow),tri),change(369,296,C(0,0,17,blue),C(0,0,17,red))]
},{
 name:'海底探险',sky:'#72dcf3',
 base:P('M0 33Q90 0 180 33T360 33T540 33T720 33V0H0Z','#d4f9ff')+
 P('M0 315Q120 267 280 321T600 294V400H0Z','#ffda8a')+
 P('M52 337Q-9 163 60 262Q68 119 88 262Q152 164 88 340Z','#49c38e')+
 P('M513 331V286Q461 285 471 223Q489 206 491 248L513 258V199Q528 177 536 209V268Q559 267 555 228Q577 209 579 256Q578 295 537 298V331Z','#ff8488')+
 G(128,132,.9,fish)+G(444,92,.7,fish)+G(395,194,1.1,fish)+
 P('M162 202Q157 100 270 110Q355 121 331 213Q366 286 314 270Q285 299 264 267Q231 299 206 267Q146 289 162 202Z',pink)+
 C(215,184,9,ink)+C(282,184,9,ink)+P('M236 205Q250 221 265 205','none')+
 C(79,69,11,cream)+C(372,70,14,cream)+C(537,116,10,cream)+G(466,342,.66,star)+G(149,355,.51,star),
 changes:[change(247,105,bow,mini),change(101,209,C(0,0,17,'#d6ffff')),change(396,194,dots(cream),dots(ink,2)),change(267,351,mini,heart),change(516,167,G(0,0,.73,fish),'',41)]
},{
 name:'甜甜面包房',sky:'#ffe8b7',
 base:row(10,60,0,0,rect(0,0,60,71,cream,16))+row(5,120,0,0,rect(0,0,60,71,red,16))+
 rect(26,91,176,153,'#bd7954')+rect(39,104,150,127,'#96e8ff')+P('M114 104V231M39 167H189','none')+
 rect(419,95,150,129,'#70bdac')+rect(434,110,120,98,cream)+G(494,183,.65,bow)+
 icon(308,175,157,'兔')+rect(-8,244,616,165,'#ed996a')+rect(-5,242,610,24,cream)+
 row(3,190,110,320,rect(-83,21,166,18,cream)+P('M-56 19L-68 -24H68L56 19Z',pink)+P('M-68 -24Q-69 -58 -38 -55Q-25 -92 9 -66Q57 -75 68 -24Z',cream))+
 G(110,318,1,dots(red))+G(300,318,1,dots(red)),
 changes:[change(77,135,mini,heart,34),change(312,135,bow),change(494,142,heart,mini),change(111,245,C(0,0,15,red)+P('M0 -15q0 -16 14 -17','none')),change(491,318,dots(red),dots(blue,2))]
})
const planet=(color)=>C(0,0,52,color)+P('M-50 -15Q-113 4 -42 19Q37 34 78 2Q89 -12 51 -16Q88 3 7 7Q-63 12 -50 -15Z',cream)
const drift=P('M0 286Q180 212 363 282T600 267V400H0Z','#fffefa')
const pine=tree+P('M0 -68L-29 -20L-8 -26L8 -18L29 -20Z','white')
const leaf=P('M1 0L39 -16C7 -57 -60 -22 -37 12Q0 44 41 10Z','#82d853')
const lily=leaf+P('M0 0Q-32 -3 -28 -26L-9 -19L0 -40L10 -19L29 -27Q26 -1 0 0Z',pink)
const fly=C(-12,-10,14,'#dbfaff')+C(12,-10,14,'#dbfaff')+C(0,5,12,yellow)+P('M-7 4H7','none')
scenes.push({
 name:'星际旅行',sky:'#413c83',
 base:G(111,113,1,planet('#fba461'))+G(505,270,.91,planet('#75dbbc'))+
 G(454,78,.45,star)+G(61,298,.44,star)+G(376,71,.31,star)+G(126,195,.32,star)+
 P('M0 382Q112 273 275 400H0Z','#c8bef5')+C(106,362,17,'#978ada')+C(180,382,10,'#978ada')+
 P('M225 207Q163 218 169 321L237 286M367 207Q436 218 427 321L353 286',red)+
 P('M237 288Q179 178 299 31Q417 178 360 288Z',cream)+P('M251 107Q267 66 299 31Q330 63 347 107Z',red)+
 P('M261 293Q267 344 298 377Q332 337 338 293Z','#ff9137')+rect(234,274,130,24,blue)+C(299,180,61,blue)+C(299,180,50,'#cfffff')+icon(299,181,90,'猫'),
 changes:[change(114,91,C(0,0,13,'#d26840'),dots(cream,2)),change(201,56,mini),change(299,83,C(0,0,13,yellow),C(0,0,13,blue)),change(499,151,G(0,0,.56,planet(pink)),'',45),change(298,257,dots(red),dots(ink,2)),change(402,350,mini,heart)]
},{
 name:'雪人朋友',sky:'#b5d9ff',
 base:G(112,78,1,cloud)+G(507,74,.9,sun)+P('M0 255L192 54L373 250L471 109L600 242V400H0Z','#83aadb')+
 P('M124 125L192 54L260 128L218 115L193 132L163 114Z','white')+drift+
 G(79,212,1.55,pine)+G(506,219,1.55,pine)+G(425,220,.82,pine)+
 P('M233 254L143 204M163 214L153 185M355 251L439 177M410 203V174','none')+
 C(292,274,91,'white')+C(292,147,70,'white')+rect(225,198,135,29,red)+rect(318,217,29,68,red)+
 rect(249,34,85,61,ink)+rect(227,87,129,17,ink)+C(265,139,7,ink)+C(318,139,7,ink)+
 P('M289 148L332 158L289 164Z','#ff8c31')+P('M272 177Q290 191 312 175','none')+C(289,250,8,ink)+C(289,315,8,ink)+
 G(153,347,.52,star)+G(463,350,.44,star),
 changes:[change(79,176,mini,heart),change(292,64,mini,bloom),change(405,78,C(0,0,12,'white')),change(509,238,dots(red),dots(yellow,2)),change(289,283,C(0,0,9,ink),'',31),change(65,338,rect(-23,-18,46,39,pink)+P('M0 -18V21','none')+G(0,-19,.57,bow),'',40)]
},{
 name:'青蛙池塘',sky:'#68d6ce',
 base:P('M0 88Q113 138 242 85T600 103V0H0Z','#c0ec7b')+
 row(7,85,40,61,P('M0 36Q-38 3 -11 4L0 17Q0 -38 12 8L30 -8Q39 6 0 36Z','#4aba65'))+
 G(94,188,1.33,lily)+G(493,304,1.2,lily)+G(143,332,.85,leaf)+G(437,142,.8,leaf)+
 G(288,258,2.15,leaf)+icon(286,198,176,'蛙')+G(394,354,.7,wave)+G(69,257,.6,wave)+G(520,216,.65,wave)+
 G(175,98,.7,fly)+G(541,139,.67,fly),
 changes:[change(94,146,C(0,0,10,yellow)),change(286,98,G(0,0,.83,bow),mini),change(439,122,fly),change(290,254,heart,bow),change(157,321,C(0,0,14,red)+dots(ink,2),'',36),change(300,349,G(0,0,.85,fish),G(0,0,.6,fish),44)]
})
const house=rect(152,146,294,180,'#ff8360')+P('M120 153L297 43L478 153Z','#a94f4c')+rect(246,214,107,112,'#995a46')+P('M246 214L353 326M353 214L246 326M300 214V326','none')
const fence=row(8,82,12,315,P('M-9 55V0L2 -11L13 0V55Z',cream))+rect(-4,335,608,16,cream)
const gift=c=>rect(-34,-25,68,55,c)+rect(-38,-30,76,15,c)+P('M0 -27V30','none')+G(0,-32,.74,bow)
const candle=rect(-7,-21,14,47,blue,3)+P('M0 -22Q-20 -27 0 -48Q20 -25 0 -22Z',yellow)
const tower=rect(-55,-50,110,219,'#ffe5bc')+P('M-69 -45L0 -144L69 -45Z',purple)+rect(-15,-14,30,52,blue,15)
scenes.push({
 name:'农场早安',sky:'#a6e6ff',
 base:sky+grass+house+G(206,202,1,pane)+G(394,202,1,pane)+G(521,206,1.4,tree)+
 G(66,223,1.2,tree)+fence+icon(125,284,125,'猪')+icon(489,294,120,'鸡')+
 G(81,367,.56,flower)+G(381,368,.62,flower)+G(548,361,.54,flower),
 changes:[change(66,61,mini,'',35),change(299,109,C(0,0,22,cream),tri),change(477,52,G(0,0,.6,heart)),change(71,217,G(0,0,.6,fruit(red))),change(392,200,C(0,0,12,cream)),change(512,180,G(0,0,.64,fruit(red)),G(0,0,.64,fruit(yellow))),change(299,341,dots(red),dots(red,2))]
},{
 name:'生日派对',sky:'#ffe5ef',
 base:P('M0 28L64 62H536L600 28','none')+row(7,70,91,62,P('M-27 0H27L0 41Z',purple))+
 G(76,159,1.18,balloon(blue))+G(157,118,.86,balloon(pink))+G(523,144,1.22,balloon(yellow))+
 rect(-8,286,616,123,'#a3e5e0')+G(90,335,1,gift(yellow))+G(514,333,1,gift(purple))+
 icon(181,236,107,'狮')+icon(418,237,108,'熊')+
 rect(192,333,216,19,cream)+rect(207,249,186,85,pink)+rect(235,196,130,58,'#ffcb70')+
 rect(201,242,198,23,cream)+rect(227,187,146,20,cream)+G(264,162,.84,candle)+G(336,162,.84,candle)+
 row(5,41,220,374,C(0,0,6,cream)),
 changes:[change(92,75,C(0,0,9,yellow)),change(301,145,G(0,0,.84,candle),'',40),change(427,138,G(0,0,.72,bow),mini),change(523,143,heart,mini),change(300,294,mini,bloom),change(90,337,heart,mini),change(511,340,dots(cream,2),dots(cream,3))]
},{
 name:'彩虹城堡',sky:'#a7defa',
 base:'<g fill="none" stroke-width="19"><path d="M68 255A232 232 0 0 1 532 255" stroke="#ff8399"/><path d="M87 255A213 213 0 0 1 513 255" stroke="#ffe15c"/><path d="M106 255A194 194 0 0 1 494 255" stroke="#79d385"/></g>'+
 G(69,63,.86,cloud)+G(526,68,.9,cloud)+grass+
 rect(173,134,254,196,'#ffbbad')+row(5,50,180,113,rect(0,0,34,42,cream,3))+
 G(141,176,1,tower)+G(459,176,1,tower)+rect(244,221,112,111,'#99594b',48)+rect(244,275,112,57,'#99594b',1)+
 P('M300 222V331M210 400L258 334H343L397 400Z','#ffdf9e')+
 G(45,305,.97,tree)+G(553,305,.97,tree)+row(3,36,85,366,G(0,0,.52,flower))+row(3,36,444,366,G(0,0,.52,flower)),
 changes:[change(71,64,G(0,0,.66,star)),change(298,87,G(0,0,.76,flag(red)),G(0,0,.76,flag(blue))),change(460,108,mini,heart),change(141,187,rect(-10,-16,20,32,yellow,7)+P('M-15 0H15','none')),change(300,182,bloom,mini),change(299,282,dots(yellow,2),C(0,0,9,yellow)),change(555,296,G(0,0,.8,bow),'',36)]
})
}
