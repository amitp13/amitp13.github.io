// Scatter faint dots on the "lost" page so it feels messy
(function () {
  const g = document.getElementById('noise');
  if (!g) return;
  const NS = 'http://www.w3.org/2000/svg';
  const rnd = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < 90; i++) {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', rnd(36, 164));
    c.setAttribute('cy', rnd(21, 179));
    c.setAttribute('r', rnd(0.4, 1));
    c.setAttribute('fill', Math.random() < 0.2 ? '#d2603a' : '#3a3a34');
    c.setAttribute('stroke', 'none');
    g.appendChild(c);
  }
})();
