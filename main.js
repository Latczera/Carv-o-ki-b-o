// Smooth header behavior & active nav links
const header = document.querySelector('.header');
const navLinks = document.querySelectorAll('.nav-links a');

// Toggle header style on scroll
const handleScrollHeader = () => {
  if (window.scrollY > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};
window.addEventListener('scroll', handleScrollHeader);
handleScrollHeader();

// Active section highlight
const sections = document.querySelectorAll('section[id]');
const setActiveLink = () => {
  const scrollPos = window.scrollY + 120;
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const bottom = top + rect.height;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (!link) return;

    if (scrollPos >= top && scrollPos < bottom) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
};
window.addEventListener('scroll', setActiveLink);
setActiveLink();

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-links');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    navList.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
    });
  });
}

// Parallax background for sections marked with data-parallax
const parallaxSections = document.querySelectorAll('[data-parallax]');
const handleParallax = () => {
  const scrollY = window.scrollY;
  parallaxSections.forEach(section => {
    const speed = 0.25;
    const offset = (scrollY - section.offsetTop) * speed;
    section.style.backgroundPosition = `center calc(50% + ${offset}px)`;
  });
};
window.addEventListener('scroll', handleParallax);
handleParallax();

// Scroll reveal for certain blocks
const addRevealClass = () => {
  const candidates = document.querySelectorAll(
    '.about-grid, .pillars, .products-grid, .frete-form, .price-table-wrapper, .price-notes, .contact-grid'
  );
  candidates.forEach(el => el.classList.add('reveal'));
};
addRevealClass();

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18
  }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Frete calculator (simulação simples)
const freteForm = document.getElementById('frete-form');
const freteResultado = document.getElementById('frete-resultado');

const formatCep = value =>
  value
    .replace(/\D/g, '')
    .slice(0, 8)
    .replace(/(\d{5})(\d{0,3})/, (_, p1, p2) => (p2 ? `${p1}-${p2}` : p1));

const calcularFreteSimples = cep => {
  const digits = cep.replace(/\D/g, '');
  if (digits.length !== 8) return null;

  const first = Number(digits[0]);
  let valor = 29.9;
  let prazo = '3 a 5 dias úteis';

  if (first >= 0 && first <= 3) {
    valor = 24.9;
    prazo = '2 a 4 dias úteis';
  } else if (first >= 4 && first <= 6) {
    valor = 29.9;
    prazo = '3 a 5 dias úteis';
  } else {
    valor = 39.9;
    prazo = '4 a 7 dias úteis';
  }

  return { valor, prazo };
};

if (freteForm && freteResultado) {
  const cepInput = freteForm.querySelector('#cep');

  if (cepInput) {
    cepInput.addEventListener('input', () => {
      cepInput.value = formatCep(cepInput.value);
    });
  }

  freteForm.addEventListener('submit', e => {
    e.preventDefault();
    const cep = cepInput.value.trim();
    const dados = calcularFreteSimples(cep);

    if (!dados) {
      freteResultado.innerHTML = `
        <div class="frete-card">
          <h3>CEP inválido</h3>
          <p>Por favor, informe um CEP com 8 dígitos para calcular o frete.</p>
        </div>
      `;
      freteResultado.classList.add('visible');
      return;
    }

    const mensagemWhatsApp =
      'Ol%C3%A1!%20Fiz%20o%20c%C3%A1lculo%20de%20frete%20pelo%20site%20do%20Carv%C3%A3o%20Ki-B%C3%A3o%20e%20quero%20finalizar%20meu%20pedido!%20%F0%9F%9A%9A%F0%9F%94%A5';

    const waUrl = `https://wa.me/5511973352967?text=${mensagemWhatsApp}`;

    freteResultado.innerHTML = `
      <div class="frete-card">
        <h3>Resultado do frete</h3>
        <p><strong>CEP:</strong> ${cep}</p>
        <p><strong>Valor estimado:</strong> R$ ${dados.valor.toFixed(2).replace('.', ',')}</p>
        <p><strong>Prazo:</strong> ${dados.prazo}</p>
        <div class="frete-whatsapp">
          <a href="${waUrl}" target="_blank" class="btn btn-secondary">
            🚚 Finalizar pedido no WhatsApp
          </a>
        </div>
      </div>
    `;
    freteResultado.classList.add('visible');
  });
}

// "Calcular frete" dentro dos cards de produto: scroll até a área de frete
const freteCardButtons = document.querySelectorAll('.btn-frete-card');
freteCardButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const section = document.getElementById('frete');
    if (!section) return;
    section.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const produto = btn.getAttribute('data-produto') || '';
    const cepInput = document.getElementById('cep');
    if (cepInput && produto) {
      cepInput.placeholder = `CEP para receber ${produto}`;
      cepInput.focus({ preventScroll: true });
    }
  });
});

