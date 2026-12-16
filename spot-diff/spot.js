const $=id=>document.getElementById(id)
gardenAudio.toggle($('sound'))
const pictures=[...document.querySelectorAll('.picture')]
let index,scene,found,hinted,finished,delay
function message(text){
 $('message').textContent=text
 $('progress').textContent='已找到 '+found.size+'/'+scene.changes.length+' 处'
}
function start(i){
 gardenAudio.stop();clearTimeout(delay)
 $('panel').close()
 index=i;scene=scenes[i];found=new Set();hinted=-1;finished=false
 $('stage').textContent='第 '+(index+1)+' 关 · '+scene.name
 $('hint').disabled=$('pause').disabled=false
 pictures.forEach((box,side)=>{
  box.innerHTML='<svg role="img" aria-label="'+scene.name+'，第 '+(side+1)+' 张图" viewBox="0 0 600 400">'+illustration(scene,side)+'</svg>'
 })
 message('两张图哪里不一样？点任意一张都可以')
}
function draw(svg,x,y,kind,drawing){
 const g=document.createElementNS(svg.namespaceURI,'g')
 g.setAttribute('transform','translate('+x+' '+y+')')
 g.setAttribute('class',kind)
 g.innerHTML=drawing
 svg.appendChild(g)
 return g
}
function mark(id,kind){
 const [x,y,r]=scene.changes[id]
 const ring='<circle r="'+r+'"/>'
 const badge='<circle cx="'+r*.7+'" cy="'+(-r*.7)+'" r="16" fill="#115b49" stroke-width="3"/><path transform="translate('+r*.7+' '+(-r*.7)+')" stroke-width="5" d="M-8 0l6 6 11-12"/>'
 for(const box of pictures)draw(box.firstChild,x,y,kind,kind==='hint'?ring:'<circle r="'+r+'" stroke="#115b49" stroke-width="12"/>'+ring+badge)
}
function clearHints(){
 document.querySelectorAll('.hint').forEach(el=>el.remove())
}
function choose(event){
 if(finished||$('panel').open)return
 const svg=event.currentTarget.firstChild
 // Convert viewport coordinates after layout, including rotation and borders.
 const p=new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse())
 const id=scene.changes.findIndex(([x,y,r])=>Math.hypot(p.x-x,p.y-y)<=r+6)
 if(id<0){
  gardenAudio.cue('miss')
  const miss=draw(svg,p.x,p.y,'miss','<path d="M-12 -12L12 12M-12 12L12 -12"/>')
  setTimeout(()=>miss.remove(),550)
  message('这里一样哦，再看看别的地方')
  return
 }
 if(found.has(id)){message('这里已经找到啦！');return}
 found.add(id)
 gardenAudio.cue(found.size===scene.changes.length?'win':'pair')
 if(id===hinted)clearHints()
 mark(id,'mark')
 message('找到了！还剩 '+(scene.changes.length-found.size)+' 处')
 if(found.size===scene.changes.length){
  finished=true
  $('hint').disabled=$('pause').disabled=true
  message('全部找到啦！')
  delay=setTimeout(()=>panel(true),680)
 }
}
function panel(won){
 const last=index===scenes.length-1
 $('title').textContent=won?(last?'三关全部通关！':'眼力真棒！'):'休息一下'
 $('summary').textContent=scene.name+' · '+$('progress').textContent
 $('go').textContent=won?(last?'从头再玩':'下一关 →'):'继续游戏'
 $('go').onclick=()=>won?start((index+1)%scenes.length):$('panel').close()
 $('panel').showModal()
}
$('panel').oncancel=e=>{if(finished)e.preventDefault()}
$('pause').onclick=()=>panel(false)
$('retry').onclick=()=>start(index)
$('hint').onclick=()=>{
 if(finished)return
 gardenAudio.cue('hint')
 clearHints()
 do{hinted=(hinted+1)%scene.changes.length}while(found.has(hinted))
 mark(hinted,'hint')
 message('看看虚线圈里有什么不同')
}
pictures.forEach(box=>box.onclick=choose)
start(0)
