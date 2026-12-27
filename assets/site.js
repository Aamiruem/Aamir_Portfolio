/* Shared by every page: quick search (Ctrl+K or /) and a soft light that follows the pointer on cards. No libraries. */
(function(){
  'use strict';
  var me=document.currentScript, root=me?new URL('../',me.src).href:location.origin+'/';
  var ITEMS=[
    ['Go to','Home','start portfolio','#home'],['Go to','About me','bio background','#about'],['Go to','Skills','python sql react tools','#skills'],
    ['Go to','AI / ML work','machine learning deep learning generative','#aiml'],['Go to','Experience','job work root developers delta 360 octanet','#experience'],
    ['Go to','Projects','case studies apps code','#projects'],['Go to','Education and certificates','btech uem jaipur nptel','#education'],
    ['Go to','Audio and video lectures','media demos','#media'],['Go to','Contact','email phone message','#contact'],
    ['Go to','Resume','cv download pdf print','resume/'],['Go to','Profile and all links','linkedin github instagram leetcode','profile/'],
    ['Learn','Machine learning notes','codehub regression classification formulas','codehub/?open=mlNotes'],
    ['Learn','DSA notes','codehub algorithms data structures','codehub/?open=notes'],
    ['Learn','Striver A2Z sheet','codehub problems solutions','codehub/?open=striverSheet'],
    ['Learn','AI knowledge','codehub deep learning nlp transformers rag mlops','codehub/?open=aimlNotes'],
    ['Learn','DSA practice hub','two sum binary search dry run python java','practice/'],
    ['Project','EstateIQ, real estate price predictor','fastapi random forest','#projects'],
    ['Project','Arvixa, online shopping marketplace','react fastapi razorpay','#projects'],
    ['Project','India crop yield prediction','streamlit regression','#projects'],
    ['Project','Mansik Santulan, mental wellness scores','streamlit plotly','#projects'],
    ['Project','Retail sales and customer analytics','rfm k-means','#projects'],
    ['Project','AI chatbot (RAG)','langchain faiss','#projects'],
    ['Do','Invite me to an interview','hire job recruiter hr','#job-form'],['Do','Start a project with me','client freelance request','#project-form'],
    ['Do','Open my GitHub','code repositories','https://github.com/Aamiruem'],['Do','Open my LinkedIn','connect','https://www.linkedin.com/in/aamir-hussain-azad-62623924b'],
    ['Do','Switch light or dark theme','mode colour','!theme']
  ];
  var css='.cmdk-open{overflow:hidden}'+
  '.cmdk{border:0;padding:0;margin:12vh auto auto;width:min(640px,calc(100% - 28px));max-height:72vh;border-radius:18px;overflow:hidden;color:#0f172a;background:#fff;box-shadow:0 30px 90px rgba(2,6,23,.45);font:500 15px/1.4 Inter,system-ui,sans-serif}'+
  '.cmdk[open]{display:flex;flex-direction:column}.cmdk::backdrop{background:rgba(2,6,23,.6);backdrop-filter:blur(4px)}'+
  '.cmdk input{all:unset;box-sizing:border-box;width:100%;padding:18px 20px;font-size:17px;border-bottom:1px solid #e2e8f0;color:inherit}.cmdk input::placeholder{color:#64748b}'+
  '.cmdk ul{list-style:none;margin:0;padding:8px;overflow:auto}.cmdk li{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:10px;cursor:pointer}'+
  '.cmdk li small{flex:0 0 58px;font-size:12px;font-weight:600;color:#64748b}.cmdk li[aria-selected=true]{background:#2563eb;color:#fff}.cmdk li[aria-selected=true] small{color:#dbeafe}'+
  '.cmdk p{margin:0;padding:10px 20px;border-top:1px solid #e2e8f0;font-size:12.5px;color:#64748b}'+
  '.cmdk.dk{background:#111a2e;color:#e8eef7}.cmdk.dk input,.cmdk.dk p{border-color:#26334f}.cmdk.dk input::placeholder,.cmdk.dk li small,.cmdk.dk p{color:#a3b3c9}.cmdk.dk li[aria-selected=true] small{color:#dbeafe}'+
  '.glow{position:relative}.glow::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .25s;background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),rgba(79,140,255,.16),transparent 70%)}.glow:hover::after{opacity:1}@media print{.cmdk{display:none!important}}';
  var dlg,inp,list,shown=[],at=0;
  function dark(){var c=(getComputedStyle(document.body).color.match(/[\d.]+/g)||[0,0,0]).map(Number);return c[0]+c[1]+c[2]>420;}
  function build(){
    dlg=document.createElement('dialog');dlg.className='cmdk';dlg.setAttribute('aria-label','Quick search');
    dlg.innerHTML='<input type="text" role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-label="Search this site" placeholder="Search pages, notes, projects…" autocomplete="off" spellcheck="false"><ul id="cmdk-list" role="listbox" aria-label="Results"></ul><p>Arrow keys to move, Enter to open, Esc to close</p>';
    document.body.appendChild(dlg);inp=dlg.querySelector('input');list=dlg.querySelector('ul');
    inp.addEventListener('input',function(){at=0;draw();});
    inp.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(shown.length){at=(at+(e.key==='ArrowDown'?1:-1)+shown.length)%shown.length;mark();}}
      else if(e.key==='Enter'){e.preventDefault();if(shown[at])go(shown[at]);}
      e.stopPropagation();});
    list.addEventListener('click',function(e){var li=e.target.closest('li[data-i]');if(li)go(shown[+li.dataset.i]);});
    dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
    dlg.addEventListener('close',function(){document.documentElement.classList.remove('cmdk-open');});
  }
  function draw(){
    var words=inp.value.toLowerCase().split(/\s+/).filter(Boolean);
    shown=ITEMS.filter(function(it){var t=(it[0]+' '+it[1]+' '+it[2]).toLowerCase();return words.every(function(w){return t.indexOf(w)>-1;});});
    list.textContent='';
    if(!shown.length){var n=document.createElement('li');n.textContent='Nothing found. Try “projects”, “resume” or “python”.';n.style.cursor='default';list.appendChild(n);inp.removeAttribute('aria-activedescendant');return;}
    shown.forEach(function(it,i){var li=document.createElement('li'),s=document.createElement('small'),b=document.createElement('span');li.id='cmdk-'+i;li.dataset.i=i;li.setAttribute('role','option');s.textContent=it[0];b.textContent=it[1];li.append(s,b);list.appendChild(li);});
    mark();
  }
  function mark(){[].forEach.call(list.children,function(li,i){li.setAttribute('aria-selected',i===at);if(i===at){li.scrollIntoView({block:'nearest'});inp.setAttribute('aria-activedescendant',li.id);}});}
  function go(it){
    var u=it[3];dlg.close();
    if(window.gtag)gtag('event','quick_search',{item:it[1]});
    if(u==='!theme'){var t=document.getElementById('theme-toggle')||document.getElementById('themeBtn');if(t)t.click();return;}
    if(/^https:/.test(u)){window.open(u,'_blank','noopener');return;}
    var url=new URL(u,root);
    if(u[0]==='#'&&url.pathname===location.pathname){ // same page: use the page's own link so its tab logic runs
      var a=document.querySelector('a[href="'+u+'"]');if(a){a.click();return;}location.hash=u;return;}
    location.href=url.href;
  }
  function open(){if(!dlg)build();if(dlg.open)return;dlg.classList.toggle('dk',dark());inp.value='';at=0;draw();dlg.showModal();document.documentElement.classList.add('cmdk-open');inp.focus();}
  if(!window.HTMLDialogElement)return;
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  if(!document.getElementById('theme-toggle')&&!document.getElementById('themeBtn'))ITEMS.pop();
  [].forEach.call(document.querySelectorAll('[data-cmdk]'),function(b){b.hidden=false;b.addEventListener('click',open);});
  document.addEventListener('keydown',function(e){
    if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()==='k'){e.preventDefault();open();return;}
    var t=e.target;
    if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!(t.closest&&t.closest('input,textarea,select,[contenteditable]'))&&!document.querySelector('dialog[open]')){e.preventDefault();open();}
  });
  if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
    document.addEventListener('pointermove',function(e){var g=e.target.closest&&e.target.closest('.glow');if(!g)return;var r=g.getBoundingClientRect();g.style.setProperty('--mx',e.clientX-r.left+'px');g.style.setProperty('--my',e.clientY-r.top+'px');},{passive:true});
  }
})();
