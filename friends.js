// Original illustrations on a 100 × 100 grid, shared by the games and lobby.
const friends = {
  熊: '<g fill="#cc8546"><circle cx="21" cy="28" r="17"/><circle cx="79" cy="28" r="17"/><ellipse cx="50" cy="56" rx="43" ry="37"/></g><ellipse fill="#ffe2ac" stroke="none" cx="50" cy="67" rx="21" ry="17"/>',
  兔: '<path fill="#fffaf4" d="M28 39C-5 -8 46 -14 45 34H55C57 -14 103 -7 73 39C110 61 89 94 50 94S-10 61 28 39Z"/><path stroke="#ffadb8" stroke-width="7" d="M31 17L36 32M70 17L65 32"/>',
  猫: '<path fill="#ffb446" d="M10 48L12 9L36 24Q50 20 64 24L88 9L90 48Q104 91 50 91T10 48Z"/><path d="M43 26V36M56 26V36M4 62L21 65M96 62L79 65" stroke="#985322"/>',
  蛙: '<path fill="#8adb5d" d="M12 42C-1 7 43 3 48 29H52C57 3 101 7 88 42C113 66 84 91 50 91S-13 66 12 42Z"/><g fill="white" stroke="none"><circle cx="29" cy="32" r="13"/><circle cx="71" cy="32" r="13"/></g>',
  熊猫: '<circle cx="21" cy="28" r="17"/><circle cx="79" cy="28" r="17"/><ellipse fill="white" cx="50" cy="56" rx="44" ry="37"/><path stroke-width="21" d="M27 56l6 -7M73 56l-6 -7"/>',
  鸡: '<circle cx="50" cy="54" r="42" fill="#ffdf45"/><path fill="#ff7747" d="M41 19Q22 5 47 8Q60 -6 61 11L54 19Z"/><path d="M38 64L50 58L62 64L50 75Z" fill="#ff912b"/>',
  狮: '<path d="M23 19Q50 -12 74 19Q109 24 90 56Q104 84 71 85Q49 107 29 85Q-3 84 10 56Q-8 23 23 19Z" fill="#e77329"/><circle cx="50" cy="53" r="32" fill="#ffdf67"/>',
  猪: '<path fill="#ff9fb0" d="M12 43Q-7 -3 33 22Q50 16 67 22Q107 -3 88 43Q105 92 50 92T12 43Z"/><ellipse cx="50" cy="68" rx="18" ry="12" fill="#ffced6"/><path d="M44 67v3M56 67v3"/>'
}
function portrait(name){
 const eyes=name==='蛙'?32:51
 const smile=['鸡','猪'].includes(name)?'':'<path d="M45 62H55L50 66Z"/><path d="M42 69Q50 77 58 69" fill="none" stroke-width="3"/>'
 return '<g fill="#29353d" stroke="#29353d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+friends[name]+
 '<g stroke="none" fill="'+(name==='熊猫'?'white':'#29353d')+'"><circle cx="30" cy="'+eyes+'" r="4.8"/><circle cx="70" cy="'+eyes+'" r="4.8"/></g>'+smile+'</g>'
}
