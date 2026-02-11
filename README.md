/
├── index.html
├── README.md
├── .gitattributes
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       └── logo.png        ← your real logo here
└── pages/
    ├── committee.html
    ├── policies.html
    └── kit.html
    
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>South Shields Velo CC</ href="assets/css/styles.css">
  <script src="https://identity.netlify.com/v1/netlify-identity-widget.js"></script>
  <script src="assets/js/main.js" defer></script>
</head>

<body>

<!-- INTRO ANIMATION -->
<div class="intro-overlay" id="intro">
  <div class="intro-wrap">
    <div class="intro-logo"><img src="assets/images/logo.png" alt="SSVCC Logo"></div>
    <button id="introDismiss" class="button outline">Enter site</button>
  </div>
</div>

<header class="site-header">
  <div class="container header-inner">
    <a class="logo" href="index.html">
      <img src="assets/images/logo.png" alt="SSVCC">
      <span>South Shields Velo CC</span>
    </a>
    <nav id="site-nav" class="site-nav">
      <ul>
        <li><a href="#calendar">Calendar</a></li>
        <li><a href="pages/kit.html">Kit</a></li>
        <li><a href="pages/policies.html">Policies</a></li>
        <li><a href="pages/committee.html">Committee</a></li>
        <li class="cta"><a class="button" onclick="netlifyIdentity.open()">Login</a></li>
      </ul>
    </nav>
  </div>
</header>

<main>
  <section id="calendar" class="section-alt container">

    <h1>Club Calendar & GPX Upload</h1>

    <div class="calendar-grid">

      <!-- EVENTS -->
      <div class="cal-card">
        <h2>Upcoming Rides</h2>
        <ul id="eventList" class="event-list"></ul>
      </div>

      <!-- GPX UPLOAD PANEL -->
      <aside class="cal-card">
        <h2>Upload GPX (Members Only)</h2>

        <div data-netlify-identity-button></div>

        <form id="uploadForm" hidden>
          <label>Ride Title</label>
          <input type="text" id="rideTitle" required>

          <label>Start Time</label>
          <input type="datetime-local" id="rideStart" required>

          <label>Upload GPX File</label>
          <input type="file" id="gpxFile" accept=".gpx">

          <button type="submit" class="button primary">Add to Calendar</button>
          <button type="button" class="button" id="saveOnly">Save GPX Only</button>
        </form>

        <h3>Saved GPX Bank</h3>
        <ul id="gpxBank" class="event-list"></ul>
      </aside>

    </div>

  </section>
</main>

</body>
</html>

:root{
  --brand:#0D2A59;
  --brand-2:#1480CC;
  --hi-vis:#B7E21A;
  --accent:#FFD166;
  --bg:#0B0F17;
  --panel:#0F1422;
  --ink:#EAF2FF;
  --muted:#A9B7CE;
}

body{
  margin:0;
  font-family:Arial;
  background:var(--bg);
  color:var(--ink);
}

/* Intro animation */
.intro-overlay{
  position:fixed; inset:0;
  display:flex; align-items:center; justify-content:center;
  background:var(--bg);
  z-index:9999;
}
.intro-logo{
  animation:spin 2s linear;
}
@keyframes spin{
  0%{transform:rotate(0);}
  100%{transform:rotate(360deg);}
}

/* Buttons */
.button{
  padding:.6rem 1rem;
  border:1px solid var(--brand-2);
  background:var(--brand-2);
  color:#fff;
  border-radius:.3rem;
  cursor:pointer;
}
.button.outline{
  background:transparent;
  border-color:var(--hi-vis);
  color:var(--hi-vis);
}

/* Header */
.site-header{background:#000;padding:1rem;}
.logo img{width:40px;}
.header-inner{display:flex;align-items:center;justify-content:space-between;}

/* Calendar layout */
.calendar-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:1rem;
}
.cal-card{
  background:var(--panel);
  padding:1rem;
  border-radius:.4rem;
}
.event-list{
  list-style:none;
  padding:0;
}
.event-item{
  padding:.5rem;
  background:#111;
  margin:.3rem 0;
  border-radius:.3rem;
}

window.addEventListener("DOMContentLoaded", () => {

  /* INTRO DISMISS */
  const intro = document.getElementById("intro");
  document.getElementById("introDismiss").onclick = () => intro.style.display = "none";

  /* ELEMENTS */
  const form = document.getElementById("uploadForm");
  const title = document.getElementById("rideTitle");
  const start = document.getElementById("rideStart");
  const gpxFile = document.getElementById("gpxFile");
  const gpxBank = document.getElementById("gpxBank");
  const eventList = document.getElementById("eventList");

  /* STORAGE */
  let stored = JSON.parse(localStorage.getItem("gpxtool") || "[]");
  let events = JSON.parse(localStorage.getItem("events") || "[]");

  /* NETLIFY IDENTITY */
  if (window.netlifyIdentity) {
    window.netlifyIdentity.on("init", u => form.hidden = !u);
    window.netlifyIdentity.on("login", () => form.hidden = false);
    window.netlifyIdentity.on("logout", () => form.hidden = true);
  }

  /* RENDER FUNCTION */
  function render() {
    gpxBank.innerHTML = "";
    stored.forEach(g => {
      gpxBank.innerHTML += `<li class='event-item'>${g.name}</li>`;
    });

    eventList.innerHTML = "";
    events.forEach((ev, i) => {
      eventList.innerHTML += `
      <li class='event-item'>
        <strong>${ev.title}</strong><br>${ev.start}<br>
        <button onclick='downloadICS(${i})'>Export .ICS</button>
      </li>`;
    });
  }

  /* SAVE ONLY */
  document.getElementById("saveOnly").onclick = () => {
    const f = gpxFile.files[0];
    if (!f) return alert("Choose GPX");
    const r = new FileReader();
    r.onload = () => {
      stored.push({ name: f.name, data: r.result });
      localStorage.setItem("gpxtool", JSON.stringify(stored));
      render();
    };
    r.readAsText(f);
  };

  /* FORM SUBMIT → EVENT CREATION */
  form.onsubmit = (e) => {
    e.preventDefault();
    const f = gpxFile.files[0];
    if (!f) return createEvent(null);

    const r = new FileReader();
    r.onload = () => {
      const gData = { name: f.name, data: r.result };
      stored.push(gData);
      localStorage.setItem("gpxtool", JSON.stringify(stored));
      createEvent(gData);
    };
    r.readAsText(f);
  };

  function createEvent(g) {
    events.push({ title: title.value, start: start.value, gpx: g });
    localStorage.setItem("events", JSON.stringify(events));
    render();
  }

  /* ICS EXPORT */
  window.downloadICS = function(i) {
    const ev = events[i];
    const startDate = new Date(ev.start);
    const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000);

    const fmt = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

    const ics =
`BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${ev.title}
DTSTART:${fmt(startDate)}
DTEND:${fmt(endDate)}
BEGIN:VALARM
TRIGGER:-P1D
ACTION:DISPLAY
DESCRIPTION:Ride Reminder
END:VALARM
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([ics], { type: "text/calendar" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ride.ics";
    a.click();
  };

  render();
});
<html><body><h1>Committee Page</h1></b
<html><body><h1>Policies & Safeguarding</h1></body></html>
<html><body><h1>Club Kit</h1></body></html>

# South Shields Velo CC Website

This is the official SSVCC site including:

- Animated logo intro
- GPX upload + GPX bank
- Calendar event builder
- ICS export with reminders
- Netlify Identity login integration

Deploy via Netlify or GitHub → Netlify Continuous Deploym
* text=auto
