const $=s=>document.querySelector(s)
const modal=$('dialog'), content=$('article'), bar=$('.bar')
const links={GitHub:'https://github.com/sahilpanchavishe',LinkedIn:'https://www.linkedin.com/in/sahil-panchavishe-325721289/',Instagram:'https://www.instagram.com/the_editing_sahil/',YouTube:'https://www.youtube.com/@SahilPanchavishe/shorts'}
const email='panchavishesahil@gmail.com'
const ext=(name,label=name+' ↗')=>'<a target="_blank" rel="noopener" href="'+links[name]+'">'+label+'</a>'
const btn=(name,label=name)=>'<button data-open="'+name+'">'+label+'</button>'
const names=['About Me','Projects','Research','Résumé','Creative','Instagram Reels','YouTube Shorts','Photos','Contact','Settings']
$('footer').innerHTML=Object.keys(icons).map((name,i)=>(i===4||i===6?'<hr>':'')+(links[name]?ext(name,icon(name)):btn(name,icon(name))).replace('>',' aria-label="'+name+'">')).join('')
function clock(){
 const d=new Date(), y=d.getFullYear(),m=d.getMonth()
 $('time').textContent=d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}).replace(',','')+'  '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})
 $('#calendar').innerHTML='<b>'+d.toLocaleString('en',{month:'long'})+'</b><div>'+[...'SMTWTFS',...Array(new Date(y,m,1).getDay()).fill(''),...Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>i+1)].map(v=>'<span class="'+(v===d.getDate()?'today':'')+'">'+v+'</span>').join('')+'</div>'
}
clock();setInterval(clock,15000)
for(let i=0;i<105;i++){
 const star=document.createElement('i')
 star.style.cssText='top:'+Math.random()*47+'%;left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*8+'s'
 $('#stars').append(star)
}
const projects=[
 ['Robotics · MediaPipe','Gesture-guided swarm control','I mapped webcam hand gestures to commands for a decentralized robot swarm. The system reached 96.25% recognition accuracy with about 87 ms of end-to-end latency.',btn('Research','Read about the research →')],
 ['Equity research · Finlatics','BSE 500 portfolio','I managed a simulated equity portfolio from January to March 2026. I combined fundamental and technical analysis with sector allocation and diversification. The simulation returned up to 16%.'],
 ['Python · Scikit-learn','Customer churn prediction','I compared logistic regression, Random Forest and XGBoost on IBM Telco data. After addressing class imbalance with SMOTE, I selected Random Forest for the final pipeline.'],
 ['Java · MySQL · Python','Employee performance analytics','I built a Spring Boot API for performance records and a Python analytics engine to segment employees using K-Means clustering.'],
 ['Spring Boot · JWT · MySQL','E-commerce backend','I developed REST endpoints for product management and authentication, with role-based permissions enforced through Spring Security.']
]
const jobs=[
 ['May – July 2026 · Xion Multiventures','Financial Market Research Intern','I researched equities and derivatives, built valuation models and prepared reports for trading and portfolio decisions.'],
 ['May – July 2025 · Xion Multiventures','Trading Analyst Intern','I implemented Black–Scholes pricing in Python and built Excel forecasts using regression and correlation analysis. I also studied Value at Risk and stop-loss strategies.']
]
const cards=items=>'<div class="grid">'+items.map(([tag,title,body,action=''])=>'<div class="card"><small>'+tag+'</small><h3>'+title+'</h3><p>'+body+'</p>'+action+'</div>').join('')+'</div>'
const intro='<div class="row"><img src="profile.jpg" alt="Sahil Panchavishe"><div><h2>Sahil Panchavishe</h2>COEP Technological University · Pune, India</div></div><p>B.Tech in Mechanical Engineering · Class of 2027 · <b>8.72 CGPA</b></p>'
const research='Low-Cost Gesture Guided Swarm Control Using MediaPipe and Decentralized Behavior'
const shorts=[
 ['pWyy_Rgmqxw','Shrimant Dagdusheth Halwai Ganpati'],
 ['_IjcfgFDfzE','2025 Season'],
 ['GmNrRVA-v1k','The Rise of a Champion'],
 ['allwwJef-rI','Bhairavgad trek'],
 ['aPmxvDw5T1I','120 ft rappelling at Bhairavgad'],
 ['bOYt5mOeofE','No WiFi, No Worries']
]
function feed(yt){
 const items=yt?shorts:[['reel1.mp4','Reel 01'],['reel2.mp4','Reel 02']]
 return items.map(([id,title],i)=>'<div><strong>'+title+'</strong>'+(yt?'<a class="frame" target="_blank" rel="noopener" aria-label="Watch '+title+' on YouTube" href="https://www.youtube.com/shorts/'+id+'"><img alt="" loading="lazy" src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg"><b>▶</b></a>':'<div class="frame"><video controls playsinline preload="metadata" src="'+id+'#t=0.4"></video></div>')+'<div class="row"><button aria-label="Previous" data-step="-1" '+(!i?'disabled':'')+'>↑</button>'+(i+1)+' / '+items.length+' <button aria-label="Next" data-step="1" '+(i===items.length-1?'disabled':'')+'>↓</button>'+ext(yt?'YouTube':'Instagram',yt?'All Shorts ↗':'@the_editing_sahil ↗')+'</div></div>').join('')
}
const list=arr=>'<div class="list">'+arr.map(n=>btn(n)).join('')+'</div>'
const views={
 'About Me':()=>intro+'<p>I’m an engineering student in Pune. I build computer vision systems, study financial markets and make short films about the places I visit.</p>'+btn('Résumé','View my résumé →')+cards(jobs)+btn('Photos','See my travel photos →'),
 Projects:()=>'<h2>Selected projects</h2>'+ext('GitHub','Explore my GitHub ↗')+cards(projects),
 Research:()=>'<small>RAIST 2026 · IIIT Surat · Presenting author</small><h2>'+research+'</h2><p>'+projects[0][2]+'</p><p>Published by Atlantis Press on 17 June 2026.</p><img class="wide" src="research_presentation.jpg" alt="Research presentation at IIIT Surat">',
 'Résumé':()=>intro+'<div class="row">'+email+' <button id="print">Print / Save PDF</button></div><h3>Experience</h3>'+cards(jobs)+'<h3>Projects &amp; research</h3>'+cards(projects)+'<p>'+research+' · Atlantis Press, RAIST 2026</p><h3>Certifications</h3><p>Equity Markets Analyst · Finlatics<br>Financial Markets · Yale University<br>Software Engineering Job Simulation · Forage<br>Fundamentals of Quantitative Modeling · University of Pennsylvania</p><h3>Creative leadership</h3><p>VFX Coordinator, Bhau eCell · Graphic Design Coordinator, COEP Impressions</p><p>Languages · English, Marathi, Hindi and Spanish</p>',
 Creative:()=>'<h2>Creative studio</h2><p>Travel films, edits and moments from the trail.</p><div class="grid">'+['Instagram Reels','YouTube Shorts','Photos'].map(n=>'<button class="tile" data-open="'+n+'">'+icon(n)+n+' →</button>').join('')+'</div><img class="wide" src="edit1.jpg" alt="Mountain landscape">',
 Photos:()=>'<h2>Through my lens</h2><div class="gallery">'+['trek1','edit1','trek2','edit2','trek3'].map((f,i)=>'<a href="'+f+'.jpg" target="_blank" rel="noopener"><img src="'+f+'.jpg" alt="'+['Waterfall trek','Mountain valley','Rappelling','Mumbai after dark','Summit flag'][i]+'"></a>').join('')+'</div>',
 'Instagram Reels':()=>feed(false),'YouTube Shorts':()=>feed(true),
 Contact:()=>'<h2>Get in touch</h2><p>For internships, research and creative collaborations.</p><div class="list"><a href="mailto:'+email+'">'+email+' ↗</a><button id="copy">Copy email</button>'+Object.keys(links).map(n=>ext(n)).join('')+'</div>',
 Menu:()=>list(names),
 Search:()=>'<input type="search" placeholder="Search this desktop" aria-label="Search this desktop"><div id="results">'+list(names)+'</div>',
 Settings:()=>'<h3>Wallpaper</h3><div class="list">'+['Sunset','Blue hour','Monochrome'].map((n,i)=>'<button data-filter="'+i+'">'+n+'</button>').join('')+'<button id="motion">Toggle stars</button></div>'
}
let minimized=''
function openView(name,restore=false){
 if(!restore){content.className=name.endsWith('Reels')||name.endsWith('Shorts')?'stream':''
 content.innerHTML=views[name]();content.scrollTop=0}
 modal.className=['Settings','Search','Menu','Contact'].includes(name)?'small':''
 modal.style.margin='auto';$('#title').textContent=name
 if(!modal.open)modal.showModal()
 if(name==='Search')$('input').focus()
 else $('#close').focus({preventScroll:true})
}
function hide(keep=false){
 content.querySelectorAll('video').forEach(v=>v.pause())
 minimized=keep?$('#title').textContent:''
 if(!keep)content.innerHTML=''
 modal.close()
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button')
 if(!b){if(e.target===modal)hide();return}
 const {open,step,filter}=b.dataset
 if(open){openView(open,open===minimized);minimized=''}
 if(step)content.scrollBy({top:Number(step)*content.clientHeight,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 if(filter){$('#wall').style.filter=['none','hue-rotate(-42deg) brightness(.82)','grayscale(1)'][filter];hide()}
 switch(b.id){
 case 'motion':$('#stars').hidden=!$('#stars').hidden;hide();break
 case 'close':hide();break
 case 'min':hide(true);break
 case 'zoom':modal.style.margin='auto';modal.classList.remove('small');modal.classList.toggle('big');break
 case 'print':window.print();break
 case 'copy':try{await navigator.clipboard.writeText(email);b.textContent='Copied!'}catch{b.textContent=email}
 }
})
modal.oncancel=e=>{e.preventDefault();hide()}
content.onscroll=()=>content.querySelectorAll('video').forEach(v=>{if(Math.abs(v.closest('.stream>div').offsetTop-content.offsetTop-content.scrollTop)>content.clientHeight/2)v.pause()})
content.oninput=e=>{
 const q=e.target.value.toLowerCase().trim()
 const found=names.filter(n=>(n+' '+({Projects:JSON.stringify(projects),Research:research,'Résumé':JSON.stringify(jobs)+' resume education cgpa',Contact:'email linkedin github',Photos:'trek travel',Settings:'wallpaper stars'}[n]||'')).toLowerCase().includes(q))
 $('#results').innerHTML=found.length?list(found):'No matching sections'
}
document.onkeydown=e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openView('Search')}
 if(e.target.matches('input')&&e.key==='Enter')$('#results button')?.click()
 if(modal.open&&content.matches('.stream')&&['ArrowDown','ArrowUp'].includes(e.key)&&!e.target.matches('video')){
 e.preventDefault();content.scrollTop+=content.clientHeight*(e.key==='ArrowDown'?1:-1)}
}
bar.onpointerdown=e=>{
 if(e.target.closest('button')||innerWidth<720)return
 bar.setPointerCapture(e.pointerId)
 const x=e.clientX-modal.offsetLeft,y=e.clientY-modal.offsetTop
 bar.onpointermove=p=>modal.style.margin=Math.max(0,Math.min(innerHeight-modal.offsetHeight,p.clientY-y))+'px 0 0 '+Math.max(0,Math.min(innerWidth-modal.offsetWidth,p.clientX-x))+'px'
}
bar.onlostpointercapture=()=>bar.onpointermove=null
window.onresize=()=>modal.style.margin='auto'
content.addEventListener('error',e=>{
 if(e.target.tagName==='VIDEO')e.target.parentNode.innerHTML='<p>'+ext('Instagram','Watch on Instagram ↗')+'</p>'
 if(e.target.matches('.frame img'))e.target.style.visibility='hidden'
},true)
