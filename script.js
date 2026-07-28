const $ = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => [...c.querySelectorAll(s)];

const ageGate = $('#ageGate');
const confirmAdult = $('#confirmAdult');
const leaveSite = $('#leaveSite');
document.body.classList.add('locked');

if (sessionStorage.getItem('pr_adult') === 'yes') {
  ageGate.style.display = 'none';
  document.body.classList.remove('locked');
}
confirmAdult?.addEventListener('click', () => {
  sessionStorage.setItem('pr_adult','yes');
  ageGate.style.display = 'none';
  document.body.classList.remove('locked');
});
leaveSite?.addEventListener('click', () => {
  document.body.innerHTML = '<main style="min-height:100vh;display:grid;place-items:center;background:#08080a;color:white;font-family:Arial;padding:24px;text-align:center"><div><h1>Contenido no disponible</h1><p style="color:#aaa">Este sitio está dirigido exclusivamente a personas adultas.</p></div></main>';
});

const menuButton = $('#menuButton');
const nav = $('#nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded','false');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, {threshold:.08});
$$('.reveal').forEach(el => revealObserver.observe(el));

const search = $('#catalogSearch');
const filters = $$('.filter');
const products = $$('.product');
const emptyState = $('#emptyState');
let activeFilter = 'todos';

function applyCatalog(){
  const q = (search?.value || '').trim().toLowerCase();
  let visible = 0;
  products.forEach(p => {
    const name = (p.dataset.name || '').toLowerCase();
    const cats = (p.dataset.category || '').split(' ');
    const matchText = !q || name.includes(q);
    const matchFilter = activeFilter === 'todos' || cats.includes(activeFilter);
    const show = matchText && matchFilter;
    p.classList.toggle('hidden', !show);
    if (show) visible++;
  });
  emptyState.style.display = visible ? 'none' : 'block';
}
search?.addEventListener('input', applyCatalog);
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = btn.dataset.filter;
  applyCatalog();
}));

const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
const lightboxClose = $('#lightboxClose');
$$('[data-lightbox]').forEach(btn => btn.addEventListener('click', () => {
  lightboxImage.src = btn.dataset.lightbox;
  lightboxImage.alt = btn.querySelector('img')?.alt || 'Imagen del catálogo';
  lightbox.setAttribute('aria-hidden','false');
  document.body.classList.add('locked');
}));
function closeLightbox(){ lightbox.setAttribute('aria-hidden','true'); document.body.classList.remove('locked'); }
lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

const modal = $('#modal');
const modalContent = $('#modalContent');
const modalClose = $('#modalClose');
const modalText = {
  terms: `<p class="eyebrow">PIROTECNIA RUIZ</p><h2>Términos y condiciones</h2>
  <p>Este sitio tiene carácter informativo. La disponibilidad de productos puede cambiar sin previo aviso.</p>
  <h3>Personas adultas</h3><p>La atención relativa a pirotecnia está dirigida exclusivamente a personas mayores de 18 años.</p>
  <h3>Uso responsable</h3><p>El usuario adulto es responsable de cumplir las disposiciones aplicables en su localidad y de seguir las indicaciones de seguridad del fabricante.</p>
  <h3>Responsabilidad posterior a la entrega</h3><p>Pirotecnia Ruiz no se responsabiliza por daños o incidentes derivados del uso indebido, almacenamiento incorrecto o manipulación inadecuada después de la entrega.</p>
  <h3>Cambios y devoluciones</h3><p>Por la naturaleza del producto, cualquier política de cambios o devoluciones se comunica antes de la operación y siempre estará sujeta a los derechos y obligaciones previstos por la legislación aplicable.</p>`,
  privacy: `<p class="eyebrow">PIROTECNIA RUIZ</p><h2>Aviso de privacidad</h2>
  <p>Los datos de contacto que una persona comparta voluntariamente con Pirotecnia Ruiz se utilizarán únicamente para atender su comunicación, dar seguimiento a solicitudes generales y mantener contacto relacionado con el servicio solicitado.</p>
  <h3>Datos</h3><p>Podrían incluir nombre, teléfono, correo y ubicación general cuando la persona decida proporcionarlos.</p>
  <h3>Uso</h3><p>No se pretende vender ni publicar información personal. El usuario puede solicitar aclaraciones directamente mediante los canales oficiales.</p>
  <h3>Importante</h3><p>Este texto es una versión informativa inicial y puede requerir ajustes profesionales para cumplir plenamente con las obligaciones legales que correspondan al negocio.</p>`
};
$$('[data-modal]').forEach(btn => btn.addEventListener('click', () => {
  modalContent.innerHTML = modalText[btn.dataset.modal] || '';
  modal.setAttribute('aria-hidden','false');
  document.body.classList.add('locked');
}));
function closeModal(){ modal.setAttribute('aria-hidden','true'); document.body.classList.remove('locked'); }
modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeLightbox(); closeModal(); }
});

const backTop = $('#backTop');
window.addEventListener('scroll', () => backTop.classList.toggle('show', scrollY > 600));
backTop?.addEventListener('click', () => scrollTo({top:0,behavior:'smooth'}));
