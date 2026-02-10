# SSVCC
New Website
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{% block title %}South Shields Velo CC{% endblock %}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css">
  <script>
    tailwind.config = { darkMode: 'class', theme: { extend: { colors: { navy: '#0F172A', teal: '#14B8A6' } } } };
  </script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');
    body { font-family: 'Inter', system-ui, sans-serif; }
    .logo-font { font-family: 'Space Grotesk', sans-serif; }
    .velo-badge { animation: spinMix 40s linear infinite; }
    @keyframes spinMix {
      from { transform: rotate(0deg); filter: hue-rotate(0deg) drop-shadow(0 25px 25px rgb(20 184 166 / 0.4)); }
      to { transform: rotate(360deg); filter: hue-rotate(360deg) drop-shadow(0 25px 25px rgb(20 184 166 / 0.4)); }
    }
  </style>
</head>
<body class="bg-zinc-950 text-white">
  <!-- Top Nav -->
  <nav class="fixed top-0 w-full bg-zinc-950/95 backdrop-blur-md z-50 border-b border-teal-900">
    <div class="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
      <a href="/" class="flex items-center gap-3">
        <svg width="48" height="48" viewBox="0 0 320 320" class="velo-badge cursor-pointer" onclick="this.style.animationDuration='3s'; setTimeout(()=>this.style.animationDuration='40s',3000)">
          <circle cx="160" cy="160" r="150" fill="none" stroke="#14B8A6" stroke-width="12" stroke-opacity="0.2"/>
          <circle cx="160" cy="160" r="150" fill="none" stroke="#14B8A6" stroke-width="8"/>
          <circle cx="160" cy="160" r="110" fill="#0F172A"/>
          <circle cx="120" cy="180" r="25" fill="none" stroke="#fff" stroke-width="14"/>
          <circle cx="200" cy="180" r="25" fill="none" stroke="#fff" stroke-width="14"/>
          <line x1="130" y1="180" x2="190" y2="180" stroke="#fff" stroke-width="14"/>
          <polygon points="160,140 175,170 145,170" fill="#14B8A6"/>
          <text x="160" y="95" text-anchor="middle" fill="#fff" font-size="22" font-weight="700" class="logo-font">SS</text>
          <text x="160" y="225" text-anchor="middle" fill="#fff" font-size="22" font-weight="700" class="logo-font">CC</text>
        </svg>
        <span class="logo-font text-2xl font-bold tracking-tighter">South Shields Velo</span>
      </a>
      <div class="flex gap-8 text-sm font-medium">
        <a href="/" class="hover:text-teal-400">Home</a>
        <a href="/about" class="hover:text-teal-400">About</a>
        <a href="/rides" class="hover:text-teal-400">Rides</a>
        <a href="/pups" class="hover:text-teal-400">Velo Pups</a>
        <a href="/membership" class="hover:text-teal-400">Join</a>
        <a href="/gallery" class="hover:text-teal-400">Gallery</a>
      </div>
      <a href="/membership" class="bg-teal-400 hover:bg-teal-300 text-navy font-semibold px-6 py-3 rounded-2xl transition">Join the Club</a>
    </div>
  </nav>

  {% block content %}{% endblock %}

  <footer class="bg-black py-16 mt-24">
    <div class="max-w-6xl mx-auto px-6 text-center">
      <div class="flex justify-center gap-10 text-3xl mb-8">
        <a href="https://www.facebook.com/southshieldsvelo/" target="_blank" class="hover:text-teal-400"><i class="fa-brands fa-facebook"></i></a>
        <a href="https://twitter.com/SSVCC1" target="_blank" class="hover:text-teal-400"><i class="fa-brands fa-x-twitter"></i></a>
        <a href="https://www.instagram.com/southshieldsvelocc/" target="_blank" class="hover:text-teal-400"><i class="fa-brands fa-instagram"></i></a>
        <a href="https://www.youtube.com/channel/UCDdTo17s0oP52Oxus2fIpMQ" target="_blank" class="hover:text-teal-400"><i class="fa-brands fa-youtube"></i></a>
      </div>
      <p class="text-zinc-500">South Shields Velo Cycling Club • Est. 2014 • Ride safe, ride together</p>
    </div>
  </footer>

  {% with messages = get_flashed_messages(with_categories=true) %}
    {% if messages %}
      {% for category, msg in messages %}
        <div class="fixed bottom-6 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3">
          <i class="fa-solid fa-check-circle"></i>
          <span>{{ msg }}</span>
        </div>
      {% endfor %}
    {% endif %}
  {% endwith %}
</body>
</html>
