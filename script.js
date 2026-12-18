const ACTIVITIES = [
  ['05:30','🌅','Wake Up','Wake up and start the day intentionally'],
  ['05:30–05:50','🙏','Prayer & Reflection',"Pray, reflect, and think about today's purpose"],
  ['05:50–06:40','🏃','Sport / Exercise','Running, walking, push-ups, squats, stretching, football, etc.'],
  ['06:40–07:20','🚿','Personal Hygiene','Shower, brush teeth, wash face, dress properly'],
  ['07:20–07:40','🧹','Clean & Organize','Clean room and organize the workspace'],
  ['07:40–08:10','🍳','Breakfast','Eat and prepare for the day'],
  ['08:10–09:00','🧠','Learn Something New','Python, networking, cybersecurity, AI, software engineering, English, etc.'],
  ['09:00–12:00','💻','EBUSITE — Deep Work','Main development session',true],
  ['12:00–13:00','🍽️','Lunch & Rest','Eat and recover'],
  ['13:00–15:30','💻','EBUSITE — Deep Work #2','Continue the main Ebusite objective',true],
  ['15:30–16:00','☕','Break','Walk, drink water, rest'],
  ['16:00–17:30','💻','EBUSITE — Testing & Improvement','Debugging, testing, documentation, UI/UX improvements',true],
  ['17:30–18:30','👨‍👩‍👦','Personal / Family Time','Family, friends, personal responsibilities'],
  ['18:30–19:15','🍽️','Dinner','Dinner'],
  ['19:15–20:00','📚','Light Learning / Reading','Review knowledge or read'],
  ['20:00–20:30','📝','Daily Review',"Review today's progress and choose tomorrow's #1 mission"],
  ['20:30–21:30','🙏','Quiet / Family / Relax','Relax and prepare mentally for sleep'],
  ['21:30','📵','Wind Down','Stop heavy screen use'],
  ['22:00','😴','Sleep','Sleep and recover']
];
const QUOTES = [
  "Don't count the days. Make the days count.",
  'Small progress every day becomes something great.',
  'Discipline is choosing what matters most over what feels easiest.',
  'Build today what your future self will be proud of.',
  'The quality of your days is the quality of your life.',
  'You do not need more time. You need a clear next step.'
];
const STORAGE_KEY = 'daily-discipline-tracker-v1';
const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const state = { today: '', completed: {}, mission: '', sabbath: 0, history: {}, lastStreak: 0 };
let toastTimer;

const $ = (id) => document.getElementById(id);
const dateKey = (date = new Date()) => { const y=date.getFullYear(); const m=String(date.getMonth()+1).padStart(2,'0'); const d=String(date.getDate()).padStart(2,'0'); return `${y}-${m}-${d}`; };
const escapeHtml = (text) => String(text).replace(/[&<>'"]/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#039;','"':'&quot;'}[char]));

function loadState(){
  try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); Object.assign(state, saved); } catch (error) { console.warn('Could not read saved routine state.', error); }
  const today = dateKey();
  if (state.today !== today) { if (state.today && Object.keys(state.completed || {}).length) state.history[state.today] = state.completed; state.today=today; state.completed={}; state.mission=''; saveState(); }
  state.sabbath = Number.isInteger(state.sabbath) ? state.sabbath : 0;
}
function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function isSabbath(){ return new Date().getDay() === state.sabbath; }
function completedTotal(){ return Object.values(state.completed).filter(Boolean).length; }
function calculateStreak(){
  let streak = 0; const cursor = new Date();
  if (isSabbath()) cursor.setDate(cursor.getDate()-1);
  while(true){
    const key=dateKey(cursor); const record=key===state.today ? state.completed : state.history[key];
    if(record && ACTIVITIES.every((_,i)=>record[i])) { streak++; cursor.setDate(cursor.getDate()-1); } else break;
    if(streak > 3650) break;
  }
  return streak;
}
function renderSchedule(){
  const list=$('routineList'); list.innerHTML='';
  ACTIVITIES.forEach(([time,icon,title,description,mission], index)=>{
    const item=document.createElement('article'); item.className=`routine-item${mission?' is-mission':''}${state.completed[index]?' completed':''}`; item.dataset.index=index;
    item.innerHTML=`<div class="time">${time}</div><div class="routine-content"><button class="check-control" type="button" aria-label="Mark ${escapeHtml(title)} complete" aria-pressed="${Boolean(state.completed[index])}"><span>✓</span></button><div><h3 class="title">${icon} ${escapeHtml(title)}</h3><p class="description">${escapeHtml(description)}</p></div></div>`;
    item.querySelector('.check-control').addEventListener('click',()=>toggleActivity(index)); list.appendChild(item);
  });
}
function renderProgress(){
  const completed=completedTotal(); const total=ACTIVITIES.length; const percentage=Math.round((completed/total)*100);
  $('progressRatio').textContent=`${completed} / ${total} completed`; $('progressPercent').textContent=`${percentage}%`; $('completedCount').textContent=completed; $('remainingCount').textContent=total-completed; $('progressBar').style.width=`${percentage}%`;
  const progress=$('.progress-track'); progress.setAttribute('aria-valuenow',percentage);
  $('progressStatus').textContent=percentage===100?'You kept your promise to yourself today. Well done.':percentage===0?'A clear day starts with one clear action.':`${total-completed} small commitments still stand between you and a complete day.`;
  $('streakValue').textContent=`${calculateStreak()} ${calculateStreak()===1?'day':'days'}`;
}
function toggleActivity(index){ state.completed[index]=!state.completed[index]; saveState(); renderSchedule(); renderProgress(); if(completedTotal()===ACTIVITIES.length) showToast('A complete day. You kept your promise to yourself.'); }
function renderDate(){ const now=new Date(); $('currentDate').textContent=now.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'}); $('footerDay').textContent=`${dayNames[now.getDay()]} · ${now.toLocaleDateString(undefined,{month:'short',day:'numeric'})}`; $('liveClock').textContent=now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'}); }
function renderQuote(){ const dayOfYear=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/86400000); $('dailyQuote').textContent=QUOTES[dayOfYear%QUOTES.length]; }
function renderMission(){ $('missionInput').value=state.mission || ''; }
function renderMode(){ const sabbath=isSabbath(); document.querySelector('.routine-section').hidden=sabbath; $('sabbathScreen').hidden=!sabbath; $('routineCount').textContent=`${ACTIVITIES.length} commitments`; }
function showToast(message){ const toast=$('toast'); toast.textContent=message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove('show'),3200); }
function resetToday(){ if(!confirm("Are you sure you want to reset today's progress?")) return; state.completed={}; saveState(); renderSchedule(); renderProgress(); showToast("Today's progress has been reset."); }
function openSettings(){ $('sabbathSelect').value=String(state.sabbath); $('settingsDialog').showModal(); }
function setup(){
  loadState(); renderDate(); renderQuote(); renderMission(); renderSchedule(); renderProgress(); renderMode(); $('sabbathSelect').value=String(state.sabbath);
  $('missionInput').addEventListener('input',(event)=>{state.mission=event.target.value; saveState(); $('missionHint').textContent='Saved automatically';});
  $('resetButton').addEventListener('click',resetToday); $('settingsButton').addEventListener('click',openSettings);
  $('settingsForm').addEventListener('submit',(event)=>{ if(event.submitter?.value==='default'){ state.sabbath=Number($('sabbathSelect').value); saveState(); renderMode(); renderProgress(); showToast(`Sabbath is now ${dayNames[state.sabbath]}.`); } });
  setInterval(()=>{ const before=dateKey(); renderDate(); if(before!==dateKey()){ loadState(); renderSchedule(); renderMission(); renderProgress(); renderMode(); renderQuote(); } },1000);
}
setup();
