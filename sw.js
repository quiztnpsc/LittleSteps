const F=['./','index.html','app.js','config.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js','manifest.json','logo.png','icon.png'];
oninstall=e=>e.waitUntil(caches.open('ls4').then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
