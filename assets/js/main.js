window.addEventListener('DOMContentLoaded',()=>{const intro=document.getElementById('intro');document.getElementById('introDismiss').onclick=()=>intro.style.display='none';const form=document.getElementById('uploadForm');const title=document.getElementById('rideTitle');const start=document.getElementById('rideStart');const gpxFile=document.getElementById('gpxFile');const gpxBank=document.getElementById('gpxBank');const eventList=document.getElementById('eventList');let stored=JSON.parse(localStorage.getItem('gpxtool')||'[]');let events=JSON.parse(localStorage.getItem('events')||'[]');if(window.netlifyIdentity){window.netlifyIdentity.on('init',u=>form.hidden=!u);window.netlifyIdentity.on('login',()=>form.hidden=false);window.netlifyIdentity.on('logout',()=>form.hidden=true);}function render(){gpxBank.innerHTML='';stored.forEach(g=>{gpxBank.innerHTML+=`<li class='event-item'>${g.name}</li>`});eventList.innerHTML='';events.forEach((ev,i)=>{eventList.innerHTML+=`<li class='event-item'><strong>${ev.title}</strong><br>${ev.start}<br><button onclick='downloadICS(${i})'>ICS</button></li>`});}document.getElementById('saveOnly').onclick=()=>{const f=gpxFile.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{stored.push({name:f.name,data:r.result});localStorage.setItem('gpxtool',JSON.stringify(stored));render();};r.readAsText(f);} ;form.onsubmit=e=>{e.preventDefault();const f=gpxFile.files[0];if(f){const r=new FileReader();r.onload=()=>{const g={name:f.name,data:r.result};stored.push(g);localStorage.setItem('gpxtool',JSON.stringify(stored));createEvent(g);} ;r.readAsText(f);}else createEvent(null);} ;function createEvent(g){events.push({title:title.value,start:start.value,gpx:g});localStorage.setItem('events',JSON.stringify(events));render();}window.downloadICS=i=>{const ev=events[i];const s=new Date(ev.start);const e=new Date(s.getTime()+7200000);const fmt=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');const ics=`BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${ev.title}
DTSTART:${fmt(s)}
DTEND:${fmt(e)}
BEGIN:VALARM
TRIGGER:-P1D
ACTION:DISPLAY
DESCRIPTION:Reminder
END:VALARM
END:VEVENT
END:VCALENDAR`;const blob=new Blob([ics],{type:'text/calendar'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ride.ics';a.click();};render();});