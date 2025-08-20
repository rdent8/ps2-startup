// Build 112 cubes with random Z-depth and subtle color variation
const grid = document.getElementById('grid');
const COUNT = 112;

// indexes to hide (1-based)
const hidden = new Set([41,40,47,48,46,95,94,102,101]);

for (let i = 1; i <= COUNT; i++) {
  const wrap = document.createElement('div');
  wrap.className = 'box-container';

  const box = document.createElement('div');
  box.className = 'box';

  // translateZ between -19vw and 0vw
  const z = Math.floor(Math.random()*20) - 19;
  box.style.transform = `translateZ(${z}vw)`;

  // vary lightness to mimic darken/lighten randomness
  const lightness = 45 + Math.floor(Math.random()*30);
  box.style.backgroundColor = `hsla(228, 18%, ${lightness}%, .95)`;

  if (hidden.has(i)) wrap.style.visibility = 'hidden';

  // faces
  ['top','bottom','left','right'].forEach(face => {
    const f = document.createElement('div');
    f.className = face;
    box.appendChild(f);
  });

  wrap.appendChild(box);
  grid.appendChild(wrap);
}
