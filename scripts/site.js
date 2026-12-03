// Save checklist progress locally; no personal information is transmitted.
const tasks = [...document.querySelectorAll('#tasks input')];
function update(){document.querySelector('#progress').textContent = `${tasks.filter(t=>t.checked).length} of ${tasks.length} complete`;try{localStorage.setItem('cms-checklist',JSON.stringify(tasks.map(t=>t.checked)));}catch(e){/* Storage may be disabled. */}}
try{const saved=JSON.parse(localStorage.getItem('cms-checklist')||'[]');tasks.forEach((t,i)=>t.checked=!!saved[i]);}catch(e){/* Start with empty checklist. */}
tasks.forEach(t=>t.addEventListener('change',update));document.querySelector('#reset').addEventListener('click',()=>{tasks.forEach(t=>t.checked=false);update();});update();
// Demonstration form: prepare a question locally, without sending it.
document.querySelector('#question-form').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#form-result').textContent='Question prepared for '+document.querySelector('#topic').value+': '+document.querySelector('#question').value+' — Copy this question to share with your closing team. Nothing was sent.';});
