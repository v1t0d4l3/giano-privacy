const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const modal = document.querySelector('#privacy-modal');
const close = modal.querySelector('.close');
let previousHash = '';
let focusBefore = null;
menu.addEventListener('click', () => {
  const opened = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(opened));
  menu.setAttribute('aria-label', opened ? 'Chiudi il menu' : 'Apri il menu');
});
navigation.addEventListener('click', ev => {
  if(ev.target.closest('a')) {
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-label','Apri il menu');
  }
});
function showPrivacy() {
  if (!modal.open) {
    focusBefore = document.activeElement;
    modal.showModal();
    close.focus();
  }
}
function syncHash() {
  if(location.hash === '#privacy') showPrivacy();
  else if(modal.open) modal.close();
  else previousHash = location.hash;
}
document.querySelectorAll('[data-privacy]').forEach(link => link.addEventListener('click', ev => {
  if(ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
  ev.preventDefault();
  previousHash = location.hash === '#privacy' ? '' : location.hash;
  if(location.hash !== '#privacy') history.pushState({privacy:true}, '', '#privacy');
  showPrivacy();
}));
close.addEventListener('click', () => modal.close());
modal.addEventListener('click', ev => { if(ev.target === modal) {
  const r = modal.getBoundingClientRect();
  if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) modal.close();
}});
modal.addEventListener('close', () => {
  if(location.hash === '#privacy') history.replaceState(null, '', location.pathname + location.search + previousHash);
  if(focusBefore && focusBefore.isConnected) focusBefore.focus({preventScroll:true});
});
window.addEventListener('hashchange', syncHash);
window.addEventListener('popstate', syncHash);
syncHash();
