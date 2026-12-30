(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5533988382208';

  /* --------------------------------------------------------------------------
     Mobile Navigation Toggle
     -------------------------------------------------------------------------- */
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.setAttribute('aria-hidden', 'true');
      });
    });
  }

  /* --------------------------------------------------------------------------
     Pre-select Priority When Clicking Service CTAs
     -------------------------------------------------------------------------- */
  const prioritySelect = document.getElementById('lead-priority');
  document.querySelectorAll('.service-link[data-priority]').forEach((link) => {
    link.addEventListener('click', () => {
      const priority = link.getAttribute('data-priority');
      if (prioritySelect && priority) {
        prioritySelect.value = priority;
      }
    });
  });

  /* --------------------------------------------------------------------------
     Interactive Case Study Modal
     -------------------------------------------------------------------------- */
  const caseData = {
    dm2: {
      impact: '4h/dia economizadas pela gestão',
      title: 'DM2 — Plataforma de Gestão & DRE para Franquias',
      pain: 'O fechamento financeiro e operacional dependia de planilhas manuais espalhadas entre unidades, gerando atraso nas decisões e falta de clareza sobre a margem real.',
      solution: 'Desenvolvimento de uma aplicação web corporativa sob medida para consolidação de DRE, acompanhamento de indicadores e controle gerencial com acesso em tempo real.',
      result: 'Eliminação de retrabalho manual, visão imediata dos números pela diretoria e muito mais previsibilidade para orientar franqueados.',
      stack: ['TypeScript', 'Angular', 'Firebase', 'Gestão Empresarial']
    },
    t3ck: {
      impact: '+38% na taxa de conversão comercial',
      title: 'Vitrine Digital & Presença Comercial',
      pain: 'A presença digital não transmitia o real nível técnico da operação, fazendo leads chegarem desqualificados ou comparando apenas por preço.',
      solution: 'Criação de um site vitrine ultrarrápido com narrativa comercial persuasiva, estrutura clara de soluções e caminhos diretos para diagnóstico.',
      result: 'Posicionamento elevado de marca, aumento no volume de contatos qualificados e reuniões comerciais muito mais objetivas.',
      stack: ['React', 'TypeScript', 'Performance Web', 'Experiência Comercial']
    },
    vant: {
      impact: 'Jornada comercial acelerada',
      title: 'Site Vitrine & Plataforma Comercial',
      pain: 'A empresa precisava unir uma vitrine moderna à estrutura digital de atendimento para captar e conduzir clientes sem atrito.',
      solution: 'Desenvolvimento do site vitrine e da base da plataforma comercial com interface intuitiva, carregamento rápido e foco em conversão.',
      result: 'Maior autoridade perante clientes e parceiros, com um fluxo comercial muito mais organizado e escalável.',
      stack: ['React', 'TypeScript', 'Firebase', 'Site Vitrine']
    },
    simclube: {
      impact: 'CRM Web + App Mobile 100% integrados',
      title: 'Sim Clube — CRM Comercial, Parceiros & App de Benefícios',
      pain: 'A operação precisava centralizar o relacionamento com clientes e dependentes, controlar acessos de funcionários, administrar a rede de empresas parceiras e entregar uma experiência digital prática para uso de benefícios e cashback.',
      solution: 'Desenvolvimento da Plataforma CRM Web (dashboard de vendas e indicadores, cadastro de clientes e dependentes, cotação de planos com adicionais, gestão de acessos, rede de parceiros e notas fiscais) integrada ao App Mobile em Flutter com saldo e extrato de cashback, quitação de plano, scanner QR Code e emissão do Cartão Virtual de Benefícios.',
      result: 'Gestão comercial e de relacionamento 100% centralizada em tempo real, acelerando cotações pela equipe e elevando a retenção dos clientes através do clube de cashback e do cartão digital.',
      stack: ['Flutter', 'Firebase', 'CRM Comercial', 'Cashback & Cartão Virtual'],
      gallery: [
        {
          label: 'CRM · Dashboard & Vendas',
          src: 'assets/cases/simclube-crm-inicio.jpg',
          alt: 'Dashboard CRM Sim Clube com indicadores de clientes, funcionários e vendas'
        },
        {
          label: 'CRM · Rede de Parceiros',
          src: 'assets/cases/simclube-crm-parceiros.jpg',
          alt: 'Gestão de empresas parceiras e planos no CRM Sim Clube'
        },
        {
          label: 'App · Cashback & Cartão Virtual',
          src: 'assets/cases/simclube-app-cashback.jpg',
          alt: 'Aplicativo Sim Clube com saldo de cashback, extrato e cartão virtual de benefícios'
        }
      ]
    }
  };

  const modal = document.getElementById('case-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImpact = document.getElementById('modal-impact');
  const modalTitle = document.getElementById('modal-title');
  const modalGallery = document.getElementById('modal-gallery');
  const modalPain = document.getElementById('modal-pain');
  const modalSolution = document.getElementById('modal-solution');
  const modalResult = document.getElementById('modal-result');
  const modalStack = document.getElementById('modal-stack');

  function openCaseModal(key) {
    const item = caseData[key];
    if (!item || !modal) return;

    modalImpact.textContent = item.impact;
    modalTitle.textContent = item.title;
    modalPain.textContent = item.pain;
    modalSolution.textContent = item.solution;
    modalResult.textContent = item.result;
    modalStack.innerHTML = item.stack.map((tech) => `<span>${tech}</span>`).join('');

    if (modalGallery) {
      if (item.gallery && item.gallery.length > 0) {
        modalGallery.hidden = false;
        modalGallery.innerHTML = `
          <div class="modal-gallery-stage">
            <img id="modal-gallery-img" src="${item.gallery[0].src}" alt="${item.gallery[0].alt}" />
          </div>
          <div class="modal-gallery-tabs">
            ${item.gallery
              .map(
                (img, idx) =>
                  `<button type="button" class="modal-gallery-tab${idx === 0 ? ' is-active' : ''}" data-index="${idx}">${img.label}</button>`
              )
              .join('')}
          </div>
        `;
        const stageImg = modalGallery.querySelector('#modal-gallery-img');
        const tabs = modalGallery.querySelectorAll('.modal-gallery-tab');
        tabs.forEach((tab) => {
          tab.addEventListener('click', () => {
            const idx = Number(tab.getAttribute('data-index'));
            const selected = item.gallery[idx];
            if (!selected || !stageImg) return;
            stageImg.src = selected.src;
            stageImg.alt = selected.alt;
            tabs.forEach((t) => t.classList.remove('is-active'));
            tab.classList.add('is-active');
          });
        });
      } else {
        modalGallery.hidden = true;
        modalGallery.innerHTML = '';
      }
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCaseModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.case-trigger[data-case]').forEach((btn) => {
    btn.addEventListener('click', () => openCaseModal(btn.getAttribute('data-case')));
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeCaseModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCaseModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeCaseModal();
    }
  });

  /* --------------------------------------------------------------------------
     Diagnostic Form -> Pre-filled WhatsApp Redirect
     -------------------------------------------------------------------------- */
  const form = document.getElementById('diagnostic-form');
  const feedback = document.getElementById('form-feedback');

  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('lead-name').value.trim();
      const phone = document.getElementById('lead-phone').value.trim();
      const company = document.getElementById('lead-company').value.trim();
      const priority = document.getElementById('lead-priority').value;

      if (!name || !phone || !company) {
        feedback.textContent = 'Preencha seu nome, WhatsApp e empresa para continuarmos.';
        return;
      }

      const message = [
        `Olá Marllon! Quero agendar um diagnóstico gratuito.`,
        ``,
        `• Nome: ${name}`,
        `• WhatsApp: ${phone}`,
        `• Empresa/Segmento: ${company}`,
        `• Prioridade: ${priority}`
      ].join('\n');

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      feedback.textContent = 'Abrindo seu WhatsApp com os dados preenchidos...';
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* --------------------------------------------------------------------------
     Finite Horizontal Scroll Controls (Cases & Technologies)
     -------------------------------------------------------------------------- */
  function initHorizontalCarousel(trackId, prevId, nextId, stepPx) {
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    if (!track || !prevBtn || !nextBtn) return;

    const updateNav = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      prevBtn.disabled = track.scrollLeft <= 2;
      nextBtn.disabled = track.scrollLeft >= maxScroll - 2;
    };

    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -stepPx, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: stepPx, behavior: 'smooth' });
    });

    track.addEventListener('scroll', updateNav, { passive: true });
    window.addEventListener('resize', updateNav);
    updateNav();
  }

  initHorizontalCarousel('cases-scroll-track', 'cases-prev-btn', 'cases-next-btn', 392);
  initHorizontalCarousel('tech-scroll-track', 'tech-prev-btn', 'tech-next-btn', 332);

  /* --------------------------------------------------------------------------
     Subtle Scroll Reveal
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
