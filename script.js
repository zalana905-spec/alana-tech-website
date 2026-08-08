// ---------- TO-DO LIST ----------
const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
let todos = JSON.parse(localStorage.getItem('alanaTodos') || '[]');
function saveTodos(){ localStorage.setItem('alanaTodos', JSON.stringify(todos)); }
function renderTodos(){
  todoList.innerHTML='';
  todos.forEach((t,i)=>{
    const li=document.createElement('li'); if(t.done) li.classList.add('done');
    const check=document.createElement('input'); check.type='checkbox'; check.checked=t.done;
    check.addEventListener('change',()=>{todos[i].done=check.checked;saveTodos();renderTodos();});
    const span=document.createElement('span'); span.textContent=t.text;
    const del=document.createElement('button'); del.textContent='×'; del.className='delete'; del.title='Delete';
    del.addEventListener('click',()=>{todos.splice(i,1);saveTodos();renderTodos();});
    li.append(check,span,del); todoList.appendChild(li);
  });
}
todoForm.addEventListener('submit',e=>{e.preventDefault();const text=todoInput.value.trim();if(!text)return;todos.push({text,done:false});todoInput.value='';saveTodos();renderTodos();});
renderTodos();

// ---------- SIMPLE CHATBOT ----------
const chatForm=document.getElementById('chatForm'),chatInput=document.getElementById('chatInput'),chatMessages=document.getElementById('chatMessages');
function addBubble(text,type){const b=document.createElement('div');b.className=`bubble ${type}`;b.textContent=text;chatMessages.appendChild(b);chatMessages.scrollTop=chatMessages.scrollHeight;}
function botReply(msg){
  const m=msg.toLowerCase();
  if(/hello|hi|hey/.test(m)) return 'Hi! Welcome to Alana’s TECH website!';
  if(/homework|study/.test(m)) return 'Try breaking your work into small tasks and add them to the To-Do list.';
  if(/reaction/.test(m)) return 'Press START, wait for the box to say CLICK!, then click as fast as you can.';
  if(/particle/.test(m)) return 'Use the sliders to change gravity and particle count. Move your mouse inside the particle box, too!';
  if(/journal/.test(m)) return 'The journal saves automatically in this browser.';
  if(/who.*alana|alana/.test(m)) return 'This website was designed for Alana Zhang.';
  if(/time/.test(m)) return `Your browser time is ${new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}.`;
  return 'Interesting! I am a small demo chatbot. Ask me about the to-do list, reaction game, particle game, journal, or studying.';
}
chatForm.addEventListener('submit',e=>{e.preventDefault();const msg=chatInput.value.trim();if(!msg)return;addBubble(msg,'user');chatInput.value='';setTimeout(()=>addBubble(botReply(msg),'bot'),300);});

// ---------- REACTION GAME ----------
const area=document.getElementById('reactionArea'),startBtn=document.getElementById('reactionStart');
const playedEl=document.getElementById('played'),avgEl=document.getElementById('average'),bestEl=document.getElementById('best');
let reactionState='idle',timer=null,startTime=0,scores=[];
startBtn.addEventListener('click',()=>{
  clearTimeout(timer); reactionState='waiting'; area.className='reaction-area waiting'; area.textContent='Wait for it…';
  const delay=1200+Math.random()*2600;
  timer=setTimeout(()=>{reactionState='ready';area.className='reaction-area ready';area.textContent='CLICK!';startTime=performance.now();},delay);
});
area.addEventListener('click',()=>{
  if(reactionState==='waiting'){clearTimeout(timer);reactionState='idle';area.className='reaction-area';area.textContent='Too soon! Press START and try again.';return;}
  if(reactionState!=='ready')return;
  const ms=Math.round(performance.now()-startTime);scores.push(ms);reactionState='idle';area.className='reaction-area';area.textContent=`${ms} ms — nice!`;
  playedEl.textContent=scores.length;avgEl.textContent=Math.round(scores.reduce((a,b)=>a+b,0)/scores.length)+' ms';bestEl.textContent=Math.min(...scores)+' ms';
});

// ---------- PARTICLE GAME ----------
const canvas=document.getElementById('particleCanvas'),ctx=canvas.getContext('2d');
const gravity=document.getElementById('gravity'),countSlider=document.getElementById('particleCount'),resetBtn=document.getElementById('resetParticles');
let particles=[],mouse={x:-999,y:-999};
function fitCanvas(){const dpr=window.devicePixelRatio||1;const rect=canvas.getBoundingClientRect();canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
function makeParticles(){particles=[];const rect=canvas.getBoundingClientRect();for(let i=0;i<+countSlider.value;i++)particles.push({x:Math.random()*rect.width,y:Math.random()*rect.height,vx:(Math.random()-.5)*2.4,vy:(Math.random()-.5)*2.4,r:2+Math.random()*3});}
function animate(){
  const rect=canvas.getBoundingClientRect();ctx.clearRect(0,0,rect.width,rect.height);
  for(const p of particles){
    const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy);if(d<80&&d>0){p.vx+=dx/d*.12;p.vy+=dy/d*.12;}
    p.vy+=+gravity.value*.035;p.x+=p.vx;p.y+=p.vy;
    if(p.x<p.r){p.x=p.r;p.vx*=-.9}if(p.x>rect.width-p.r){p.x=rect.width-p.r;p.vx*=-.9}if(p.y<p.r){p.y=p.r;p.vy*=-.9}if(p.y>rect.height-p.r){p.y=rect.height-p.r;p.vy*=-.82}
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='#222';ctx.fill();
  }
  requestAnimationFrame(animate);
}
canvas.addEventListener('mousemove',e=>{const r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;});canvas.addEventListener('mouseleave',()=>mouse={x:-999,y:-999});
countSlider.addEventListener('input',makeParticles);resetBtn.addEventListener('click',makeParticles);window.addEventListener('resize',()=>{fitCanvas();makeParticles();});
fitCanvas();makeParticles();animate();

// ---------- JOURNAL ----------
const journal=document.getElementById('journal'),status=document.getElementById('saveStatus'),clearJournal=document.getElementById('clearJournal');
journal.value=localStorage.getItem('alanaJournal')||'';
let saveTimer;journal.addEventListener('input',()=>{status.textContent='Saving…';clearTimeout(saveTimer);saveTimer=setTimeout(()=>{localStorage.setItem('alanaJournal',journal.value);status.textContent='Saved automatically';},250);});
clearJournal.addEventListener('click',()=>{if(confirm('Clear the journal?')){journal.value='';localStorage.removeItem('alanaJournal');status.textContent='Journal cleared';}});
