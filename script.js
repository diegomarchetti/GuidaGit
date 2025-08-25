// Smooth scroll per i link dell’indice
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', `#${id}`);
  });
});

// Apre automaticamente la sezione puntata dall’hash
window.addEventListener('load', () => {
  const id = location.hash?.slice(1);
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// (Facoltativo) Copia rapida dei blocchi di comando — aggiunge pulsanti “Copia”
document.querySelectorAll('pre > code').forEach(code => {
  const btn = document.createElement('button');
  btn.textContent = 'Copia';
  btn.className = 'copy-btn';
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.innerText);
      btn.textContent = 'Copiato ✓';
      setTimeout(() => (btn.textContent = 'Copia'), 1200);
    } catch {
      btn.textContent = 'Errore';
      setTimeout(() => (btn.textContent = 'Copia'), 1200);
    }
  });
  const pre = code.parentElement;
  pre.style.position = 'relative';
  btn.style.position = 'absolute';
  btn.style.top = '8px';
  btn.style.right = '8px';
  btn.style.padding = '6px 10px';
  btn.style.border = '1px solid rgba(255,255,255,.2)';
  btn.style.borderRadius = '8px';
  btn.style.background = 'rgba(255,255,255,.05)';
  btn.style.color = '#dbe2ff';
  btn.style.cursor = 'pointer';
  btn.style.font = '12px system-ui, sans-serif';
  pre.appendChild(btn);
});
