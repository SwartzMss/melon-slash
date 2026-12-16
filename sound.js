// Use one media element per page. Start playback directly inside the user's gesture.
const gardenAudio=(()=>{
 const media=new Audio()
 media.preload='auto'
 media.setAttribute('playsinline','')
 const base=new URL('sounds/',document.currentScript.src)
 let serial=0,enabled=true,hide,watch
 function notice(text){
  let box=document.getElementById('audioNotice')
  if(!box){
   box=document.createElement('div');box.id='audioNotice';box.setAttribute('role','status')
   box.style.cssText='position:fixed;z-index:20;left:50%;bottom:6%;transform:translateX(-50%);width:max-content;max-width:90vw;padding:12px 18px;border-radius:18px;background:#193e49;color:white;font:bold 16px/1.5 sans-serif;text-align:center;pointer-events:none'
   document.body.append(box)
  }
  box.textContent=text;box.hidden=false;clearTimeout(hide)
  hide=setTimeout(()=>box.hidden=true,3800)
 }
 function stop(){
  serial++;clearTimeout(watch)
  media.onended=media.onerror=null
  media.pause()
 }
 function play(src,ended,failed){
  stop()
  if(!enabled||document.hidden)return
  const id=serial
  function fail(){
   if(id!==serial)return
   stop()
   if(failed)failed()
   else notice('声音未能播放，请再点一下试听或重新开启声音')
  }
  media.onended=()=>{if(id===serial){clearTimeout(watch);ended?.()}}
  try{
   media.src=src
   media.onerror=()=>{if(media.error)fail()}
   watch=setTimeout(()=>{if(media.paused||media.currentTime===0)fail()},4000)
   media.play()?.catch(fail)
  }catch{fail()}
 }
 function cue(name){
  if(enabled)play(new URL(name+'.wav',base).href)
 }
 function toggle(button){
  const render=()=>{
   button.setAttribute('aria-pressed',enabled)
   button.title=enabled?'关闭音效':'开启音效'
   button.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 8H7L14 2V22L7 16H2Z"/><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="'+(enabled?'M17 8Q21 12 17 16M20 5Q26 12 20 19':'M17 9L23 15M17 15L23 9')+'"/></svg>'
  }
  render()
  button.onclick=()=>{enabled=!enabled;render();if(enabled)cue('test');else stop()}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 window.addEventListener('pagehide',stop)
 return {play,stop,cue,toggle,notice,media}
})()
