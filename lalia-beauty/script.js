const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const themeLabel = themeToggle.querySelector('.theme-label');
function applyTheme(theme){
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  themeIcon.textContent = dark ? '☀' : '☾';
  themeLabel.textContent = dark ? 'Gündüz modu' : 'Gece modu';
  document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#171513' : '#f7f2ed');
}
applyTheme('light');
themeToggle.addEventListener('click',()=>applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click',()=>{
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false');
}));
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit',(event)=>{
  event.preventDefault();
  const data = new FormData(bookingForm);
  const name = String(data.get('name')||'').trim();
  const phone = String(data.get('phone')||'').trim();
  const service = String(data.get('service')||'');
  const note = String(data.get('note')||'').trim();
  const message = `Merhaba Lâl Atelier, randevu talebinde bulunmak istiyorum.%0A%0AAd Soyad: ${encodeURIComponent(name)}%0ATelefon: ${encodeURIComponent(phone)}%0AHizmet: ${encodeURIComponent(service)}%0ANot: ${encodeURIComponent(note || 'Belirtilmedi')}`;
  document.getElementById('formSuccess').textContent = 'WhatsApp mesajınız hazırlanıyor…';
  window.open(`https://wa.me/905550000000?text=${message}`,'_blank','noopener,noreferrer');
});
