const $=id=>document.getElementById(id)
gardenAudio.toggle($('sound'))
const levels=[...$('levels').children]
const back='<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="#ffdb47" stroke="#193e49" stroke-width="5" stroke-linejoin="round" d="M50 6L64 34L95 39L73 61L78 92L50 77L22 92L27 61L5 39L36 34Z"/><path d="M39 47v5m22-5v5M44 59Q50 65 56 59" stroke="#193e49" stroke-linecap="round" stroke-width="5" fill="none"/></svg>'
let level=0,total,first,locked,matches,flips,started,timer,delay,lastOrder=''
function shuffle(list){
 for(let i=list.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[list[i],list[j]]=[list[j],list[i]]
 }
 return list
}
function clock(){
 const seconds=started===null?0:Math.floor((performance.now()-started)/1000)
 $('time').textContent='用时 '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
}
function stats(){
 $('pairs').textContent='配对 '+matches+'/'+total
 $('flips').textContent='翻牌 '+flips+' 次'
 clock()
}
function reset(index){
 gardenAudio.stop();clearInterval(timer);clearTimeout(delay)
 $('result').close()
 level=index;total=[2,6,8][index];matches=flips=0;started=first=null;locked=false
 levels.forEach((b,i)=>b.setAttribute('aria-pressed',i===level))
 const board=$('board')
 board.replaceChildren()
 board.style.setProperty('--cols',level?4:2)
 board.style.setProperty('--ratio',level===1?4/3:1)
 const animals=shuffle(Object.keys(friends)).slice(0,total)
 const deck=shuffle([...animals,...animals])
 if(deck.join()===lastOrder)deck.push(deck.shift())
 lastOrder=deck.join()
 deck.forEach((name,i)=>{
  const card=document.createElement('button')
  card.className='card'
  card.dataset.animal=name
  card.dataset.label='第 '+(i+1)+' 张'
  card.setAttribute('aria-label',card.dataset.label+'，未翻开')
  card.innerHTML='<span class="back">'+back+'</span><span class="front"><svg aria-hidden="true" viewBox="0 0 100 100">'+portrait(name)+'</svg></span>'
  card.onclick=()=>turn(card)
  board.append(card)
 })
 stats()
 $('message').textContent='翻开两张，找找相同的小动物'
}
function turn(card){
 if(locked||card.classList.contains('open'))return
 if(started===null){started=performance.now();timer=setInterval(clock,250)}
 flips++;stats()
 card.classList.add('open')
 card.setAttribute('aria-label',card.dataset.label+'，'+card.dataset.animal)
 if(!first){gardenAudio.cue('flip');first=card;$('message').textContent='再找一只一样的吧！';return}
 locked=true
 const pair=[first,card]
 first=null
 if(pair[0].dataset.animal!==card.dataset.animal){
  gardenAudio.cue('miss')
  $('message').textContent='记住它们的位置，再试一次'
  delay=setTimeout(()=>{
   for(const b of pair){
    b.classList.remove('open')
    b.setAttribute('aria-label',b.dataset.label+'，未翻开')
   }
   delay=setTimeout(()=>{locked=false},330)
  },1000)
  return
 }
 matches++;stats()
 gardenAudio.cue(matches===total?'win':'pair')
 $('message').textContent='配对成功！两只小'+card.dataset.animal
 for(const b of pair){
  b.classList.add('paired')
  b.disabled=true
  b.setAttribute('aria-label',b.dataset.animal+'，已配对')
 }
 if(matches===total){
  clearInterval(timer)
  $('result').querySelector('p').textContent=levels[level].textContent+' · '+matches+' 对 · '+$('flips').textContent+' · '+$('time').textContent
  delay=setTimeout(()=>$('result').showModal(),600)
 }else delay=setTimeout(()=>{locked=false},340)
}
levels.forEach((button,i)=>button.onclick=()=>reset(i))
$('reset').onclick=$('result').querySelector('button').onclick=()=>reset(level)
reset(0)
