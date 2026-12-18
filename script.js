// Inicialização das animações AOS
AOS.init({
  duration: 750,
  once: true,
  offset: 70
});

// Ano atual no rodapé
const yearEl = document.getElementById('currentYear');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Efeito de scroll no cabeçalho
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// Menu mobile
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

mobileToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const icon = mobileToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const icon = mobileToggle.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-xmark');
  });
});

// Filtro de equipamentos
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    productCards.forEach((card) => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Botão de favorito nos cards
document.querySelectorAll('.product-fav').forEach((fav) => {
  fav.addEventListener('click', () => {
    fav.classList.toggle('liked');
    const icon = fav.querySelector('i');
    icon.classList.toggle('fa-regular');
    icon.classList.toggle('fa-solid');
  });
});

// Galeria expansível de especialidades
const panels = document.querySelectorAll('.accordion-panel');
panels.forEach((panel) => {
  panel.addEventListener('click', () => {
    panels.forEach((p) => p.classList.remove('active'));
    panel.classList.add('active');
  });
});

// Acordeão de perguntas frequentes (FAQ)
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    item.classList.toggle('open');
  });
});

// Pré-selecionar assunto ao clicar num equipamento
function preselectSubject(type, itemName) {
  const serviceSelect = document.getElementById('serviceType');
  const messageTextarea = document.getElementById('messageDetails');

  if (serviceSelect) serviceSelect.value = type;
  if (messageTextarea) {
    messageTextarea.value = `Olá HRspace, tenho interesse em: ${itemName}. Gostaria de receber mais informações e orçamento.`;
  }
}

// Envio do formulário para o WhatsApp
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('clientName').value.trim();
  const phone = document.getElementById('clientPhone').value.trim();
  const type = document.getElementById('serviceType').value;
  const model = document.getElementById('deviceModel').value.trim();
  const details = document.getElementById('messageDetails').value.trim();

  const text =
    `Olá *HRspace*!%0A` +
    `*Nome:* ${encodeURIComponent(name)}%0A` +
    `*Contacto:* ${encodeURIComponent(phone)}%0A` +
    `*Tipo:* ${encodeURIComponent(type)}` +
    `${model ? `%0A*Equipamento:* ${encodeURIComponent(model)}` : ''}%0A` +
    `*Detalhes:* ${encodeURIComponent(details)}`;

  window.open(`https://wa.me/244924487879?text=${text}`, '_blank');
});

//Error System
