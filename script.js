// Lightweight animated rose: no external libraries or CDN required.
const petals = document.getElementById('petals');
for (let i = 0; i < 13; i++) {
  const p = document.createElement('div');
  p.className = 'petal';
  p.style.transform = `rotate(${i * (360 / 13)}deg) translateY(-43px) rotateX(18deg)`;
  petals.appendChild(p);
}
for (let i = 0; i < 9; i++) {
  const p = document.createElement('div');
  p.className = 'petal inner';
  p.style.transform = `rotate(${i * 40 + 12}deg) translateY(-23px) rotateX(22deg)`;
  petals.appendChild(p);
}
const phrases = ['I love you','আমি তোমাকে ভালোবাসি','Te amo','Je t’aime','Ich liebe dich','Ti amo','愛してる','أحبك','Eu te amo','Я тебя люблю','Seni seviyorum','Mahal kita'];
let i = 0;
document.getElementById('loveButton').addEventListener('click', () => {
  i = (i + 1) % phrases.length;
  const ticker = document.getElementById('ticker');
  ticker.textContent = `${phrases[i]} · For Aisha, always ♥`;
  ticker.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:500});
});
