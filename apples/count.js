const $=id=>document.getElementById(id)
const player=gardenAudio.media
const lines=['点一点苹果，数一数。有几个呢？','一','二','三','四','五','六','七','八','九','十','再数一数，试试看。','选一选，有几个苹果？','答对啦！','真棒！从一到十，你都会数啦！','点亮每个苹果，再选数字吧。']
let utterance=null,readingNumber=false
let number=1,count=0,won=false,voice=true,queue=[],transition
const layouts=[[1],[2],[1,2],[2,2],[2,3],[3,3],[2,3,2],[3,2,3],[3,3,3],[3,4,3]]
function silence(){
 queue=[];readingNumber=false
 gardenAudio.stop()
 if(utterance){utterance=null;window.speechSynthesis.cancel()}
}
function playNext(){
 if(!voice||!queue.length||document.hidden)return
 const id=queue.shift()
 readingNumber=id>=1&&id<=10
 gardenAudio.play('audio/'+id+'.wav?v=2',playNext,()=>{
  // If recorded speech cannot play, try the device's Mandarin voice.
  const retry=()=>gardenAudio.notice('语音未能播放，请点上方的听题按钮重试')
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){retry();return}
  const line=new SpeechSynthesisUtterance(lines[id])
  utterance=line;line.lang='zh-CN';line.rate=.85
  line.onend=()=>{if(utterance===line){utterance=null;playNext()}}
  line.onerror=()=>{if(utterance===line){utterance=null;retry()}}
  window.speechSynthesis.speak(line)
 })
}
function speak(...ids){
 silence()
 if(voice){queue=ids;playNext()}
}
function promptVoice(){
 if(!$('finish').hidden)speak(14)
 else if(won)speak(number,13)
 else speak(count===number?12:0)
}
$('ask').onclick=()=>{
 if(!voice){$('sound').click();return}
 promptVoice()
}
$('sound').onclick=()=>{
 voice=!voice
 $('sound').setAttribute('aria-pressed',voice)
 $('waves').setAttribute('d',voice?'M17 8Q21 12 17 16M20 5Q26 12 20 19':'M17 9L23 15M17 15L23 9')
 if(voice)promptVoice()
 else silence()
}
function progress(){
 const done=number-1+Number(won)
 $('track').setAttribute('aria-valuenow',done)
 $('track').replaceChildren()
 for(let i=0;i<10;i++){
  const dot=document.createElement('span')
  dot.className=i<done?'done':i===done?'now':''
  $('track').append(dot)
 }
}
function tap(apple){
 if(won)return
 if(apple.dataset.count){speak(Number(apple.dataset.count));return}
 count++
 apple.dataset.count=count
 apple.setAttribute('aria-label','第 '+count+' 个苹果')
 const label=document.createElement('span')
 label.textContent=count
 apple.append(label)
 $('hint').textContent=count===number?'数完啦，选一个数字吧！':'继续点没有数字的苹果'
 const words=count===number?[count,12]:[count]
 if(voice&&count>1&&readingNumber&&(!player.paused||utterance))queue.push(...words)
 else speak(...words)
}
function answer(value,button){
 if(won)return
 if(count<number){
  $('hint').textContent='先点完树上的苹果吧！'
  speak(15)
  return
 }
 if(value!==number){
  $('hint').textContent='再数一数，试试看'
  button.classList.remove('miss')
  void button.offsetWidth
  button.classList.add('miss')
  speak(11)
  return
 }
 won=true
 progress()
 button.classList.add('win')
 $('hint').textContent='答对啦！一共有 '+number+' 个苹果'
 speak(number,13)
 transition=setTimeout(()=>{
  $('choices').hidden=true
  if(number<10){
   $('next').hidden=false
   $('next').focus({preventScroll:true})
  }else{
   $('finish').hidden=false
   for(const el of document.querySelectorAll('header,#ask,#tree,#bottom'))el.inert=true
   $('again').focus({preventScroll:true})
   speak(14)
  }
 },number===10?1850:650)
}
function round(n){
 clearTimeout(transition)
 silence()
 number=n;count=0;won=false
 progress()
 $('next').hidden=true
 $('choices').hidden=false
 $('hint').textContent='点一点苹果，数一数'
 const fruit=$('fruit'),layout=layouts[n-1]
 fruit.replaceChildren()
 fruit.style.setProperty('--size',Math.min(65,93/Math.max(...layout))+'cqw')
 fruit.style.setProperty('--row',96/layout.length+'%')
 fruit.style.setProperty('--tall',96/layout.length+'cqh')
 for(const cols of layout){
  const row=document.createElement('div')
  row.className='row'
  for(let i=0;i<cols;i++){
   const apple=document.createElement('button')
   apple.className='apple'
   apple.setAttribute('aria-label','点苹果')
   apple.onclick=()=>tap(apple)
   row.append(apple)
  }
  fruit.append(row)
 }
 const options=[n]
 const pool=Array.from({length:10},(_,i)=>i+1).filter(v=>v!==n&&Math.abs(v-n)<=3)
 while(options.length<3)options.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 $('choices').replaceChildren()
 while(options.length){
  const value=options.splice(Math.floor(Math.random()*options.length),1)[0]
  const button=document.createElement('button')
  button.textContent=value
  button.className='choice'
  button.onclick=()=>answer(value,button)
  $('choices').append(button)
 }
}
$('next').onclick=()=>round(number+1)
$('again').onclick=()=>{
 $('finish').hidden=true
 for(const el of document.querySelectorAll('header,#ask,#tree,#bottom'))el.inert=false
 round(1);speak(0)
}
for(let i=1;i<=10;i++){
 const badge=document.createElement('span')
 badge.textContent=i
 $('medals').append(badge)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()})
round(1)
