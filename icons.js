const icons={
'About Me':['linear-gradient(#64d7ff,#0886ed)','<path fill="#e8f6ff" d="M35 0H64V64H33Q29 50 31 36H20Q22 17 35 0"/> <path fill="none" stroke="#142644" stroke-width="2.6" stroke-linecap="round" d="M15 17v7m30-7v7M11 40Q31 56 53 39"/>'],
Projects:['linear-gradient(#414553,#11121a)','<path stroke="#fff" stroke-width="4" fill="none" d="M10 14L27 30L10 46M29 47H51"/>'],
'Résumé':['linear-gradient(#ffcf33 29%,#eee 30%,white 35%)','<path stroke="#bbb" d="M0 30H64M0 40H64M0 50H64"/><path stroke="white" stroke-dasharray="2 3" d="M0 16h64"/>'],
Photos:['white',Array.from({length:8},(_,i)=>'<rect x="24" y="3" width="16" height="29" rx="8" opacity=".83" fill="hsl('+i*45+' 89% 53%)" transform="rotate('+i*45+' 32 32)"/>').join('')],
'Instagram Reels':['radial-gradient(circle at 20% 105%,#ffd74a 7%,#fa393b 39%,#d30791 63%,#573bee 94%)','<g fill="none" stroke="white" stroke-width="4"><rect x="10" y="10" width="44" height="44" rx="13"/><circle cx="32" cy="32" r="11"/></g><circle cx="45" cy="19" r="3" fill="white"/>'],
'YouTube Shorts':['white','<rect x="5" y="13" width="54" height="38" rx="10" fill="#ff001a"/><path fill="white" d="M27 23L43 32L27 41Z"/>'],
GitHub:['linear-gradient(#383844,#101015)','<path fill="white" d="M32 6a26 26 0 0 0-8 51q2 0 2-2v-5q-8 2-11-4q-1-3-5-5q-1-2 4-1q3 1 5 5q3 2 7 0l2-4q-15-1-13-17l3-5q-2-4 0-9q4 0 9 4q5-1 10 0q5-4 9-4q2 5 0 9q4 4 3 11q0 9-13 11q3 2 3 7v7q0 2 2 2A26 26 0 0 0 32 6"/>'],
LinkedIn:['linear-gradient(#229ade,#0060ac)','<text x="8" y="51" fill="white" font-family="Arial" font-size="53" font-weight="bold">in</text>'],
Contact:['linear-gradient(#1175ff,#6addff)','<rect x="7" y="14" width="50" height="36" rx="5" fill="white"/><path fill="none" stroke="#389fff" stroke-width="2" d="M6 16L32 36L58 16M6 49L24 30M58 49L40 30"/>']
}
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 64 64" style="background:'+icons[name][0]+'">'+icons[name][1]+'</svg>'
