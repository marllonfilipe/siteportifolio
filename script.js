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
      solutions: [
        {
          id: 'dm2game',
          buttonLabel: 'DM2 Auto Gestão Gamificado',
          impact: 'Gestão de Franquias Gamificada · Matriz & Unidades',
          title: 'Doutor DM2 — Auto Gestão Gamificado',
          pain: 'A franqueadora precisava medir o desempenho real das unidades, consolidar relatórios operacionais e acompanhar o nível de maturidade dos gestores das franquias sem depender de cobranças manuais e planilhas paradas.',
          solution: 'Desenvolvimento em React e Firebase de uma plataforma gamificada de gestão comercial: login segmentado (franqueado e franqueadora), Jornada Comercial Gamificada, metas por fase, métricas por blocos operacionais e guia de decisão (problema → diagnóstico → ação → XP) para evoluir o nível de cada gestor.',
          result: 'Engajamento contínuo dos gestores das unidades, visibilidade clara de relatórios e performance para a matriz e padronização da rotina comercial em toda a rede.',
          stack: ['React', 'Firebase'],
          collections: [
            {
              id: 'gallery',
              label: 'Telas do Sistema (5)',
              type: 'crm',
              items: [
                {
                  label: '1. Tela de Login · Franqueado e Matriz',
                  src: 'assets/cases/dm2-game-1-login.jpg',
                  alt: 'Tela de login do DM2 Auto Gestão Gamificado para franqueados e franqueadora'
                },
                {
                  label: '2. Tela Inicial · Jornada Gamificada',
                  src: 'assets/cases/dm2-game-2-jornada.jpg',
                  alt: 'Dashboard inicial da Jornada Comercial Gamificada com nível, XP e pilares'
                },
                {
                  label: '3. Metas da Fase & Evolução',
                  src: 'assets/cases/dm2-game-3-metas.jpg',
                  alt: 'Tela de metas da fase ativa para evolução dos gestores das unidades'
                },
                {
                  label: '4. Métricas & Relatórios da Operação',
                  src: 'assets/cases/dm2-game-4-metricas.jpg',
                  alt: 'Painel de métricas por blocos e indicadores de desempenho da franquia'
                },
                {
                  label: '5. Guia de Decisão & Ações com XP',
                  src: 'assets/cases/dm2-game-5-acoes.jpg',
                  alt: 'Guia prático de problema, diagnóstico, ação recomendada e ganho de XP'
                }
              ]
            },
            {
              id: 'video',
              label: 'Vídeo de Navegação',
              type: 'video',
              videoSrc: 'assets/cases/dm2-game-nav.mp4',
              poster: 'assets/cases/dm2-game-1-login.jpg',
              caption: 'Navegação completa: Login → Jornada → Metas → Métricas → Ações'
            }
          ]
        },
        {
          id: 'dm2dre',
          buttonLabel: 'DM2 DRE Franqueado',
          impact: 'Experiência Comercial & BI · Expansão de Franquias',
          title: 'Doutor DM2 — DRE Franqueado',
          pain: 'Durante a apresentação comercial para novos investidores, o analista de franquias dependia de planilhas estáticas de Excel para demonstrar faturamento, custos e payback — tornando a reunião técnica menos visual e menos persuasiva.',
          solution: 'Plataforma interativa em React, Firebase e BI criada especialmente para o analista de franquias: acesso autenticado, Visão Executiva com trajetória financeira e payback, Simulador de cenários (conservador, inicial e otimista), tabela completa de PRE/DRE mensal e detalhamento visual do Investimento Inicial.',
          result: 'Reuniões comerciais muito mais transparentes e persuasivas, clareza imediata sobre potencial de retorno do investimento e uma experiência de compra de franquia muito superior.',
          stack: ['React', 'Firebase', 'BI'],
          collections: [
            {
              id: 'gallery',
              label: 'Telas do Sistema (5)',
              type: 'crm',
              items: [
                {
                  label: '1. Tela de Login · Acesso Analista',
                  src: 'assets/cases/dm2-dre-1-login.jpg',
                  alt: 'Tela de login do DM2 DRE Franqueado com autenticação corporativa'
                },
                {
                  label: '2. Tela Inicial · Visão Executiva & Payback',
                  src: 'assets/cases/dm2-dre-2-executiva.jpg',
                  alt: 'Dashboard executivo com investimento, faturamento, resultado, payback e trajetória financeira'
                },
                {
                  label: '3. Simulador de Cenários Financeiros',
                  src: 'assets/cases/dm2-dre-3-simulador.jpg',
                  alt: 'Simulador interativo de premissas, despesas e retorno acumulado'
                },
                {
                  label: '4. PRE / DRE Mensal Detalhado',
                  src: 'assets/cases/dm2-dre-4-pre.jpg',
                  alt: 'Tabela analítica de Previsão de Resultados (PRE/DRE) com filtros e categorias'
                },
                {
                  label: '5. Composição do Investimento Inicial',
                  src: 'assets/cases/dm2-dre-5-investimento.jpg',
                  alt: 'Gráfico e detalhamento do investimento inicial para Capital e Interior'
                }
              ]
            },
            {
              id: 'video',
              label: 'Vídeo de Navegação',
              type: 'video',
              videoSrc: 'assets/cases/dm2-dre-nav.mp4',
              poster: 'assets/cases/dm2-dre-1-login.jpg',
              caption: 'Navegação completa: Login → Visão Executiva → Simulador → PRE/DRE → Investimento'
            }
          ]
        }
      ]
    },
    t3ck: {
      impact: 'Posicionamento Enterprise · Infraestrutura de E-commerce',
      title: 'T3CK — Vitrine Digital & Infraestrutura Operacional',
      liveUrl: 'https://site-t3ck.vercel.app/',
      pain: 'A presença digital ainda não refletia a maturidade técnica da T3CK nem sua real capacidade como infraestrutura operacional de e-commerce — dificultando o posicionamento diante de clientes enterprise e grandes players do mercado.',
      solution: 'Desenvolvimento de uma vitrine digital rápida, autoritativa e persuasiva em React e Firebase, estruturada para traduzir a infraestrutura operacional de e-commerce da T3CK, comprovar performance e escala (0% take-rate, núcleo único operacional) e conduzir decisores direto para o diagnóstico executivo.',
      result: 'Percepção de marca elevada ao nível de grandes players do setor, posicionamento claro para operações enterprise e leads muito mais qualificados chegando ao time comercial.',
      stack: ['React', 'Firebase'],
      collections: [
        {
          id: 'gallery',
          label: 'Telas do Site (5)',
          type: 'crm',
          items: [
            {
              label: 'Hero · Infraestrutura Operacional',
              src: 'assets/cases/t3ck-1-hero.jpg',
              alt: 'Hero do site T3CK apresentando o núcleo operacional de e-commerce'
            },
            {
              label: 'Diagnóstico & Métricas Comprovadas',
              src: 'assets/cases/t3ck-2-metricas.jpg',
              alt: 'Seção de diagnóstico executivo e indicadores comprovados da infraestrutura T3CK'
            },
            {
              label: 'Quem é a T3CK · Posicionamento Enterprise',
              src: 'assets/cases/t3ck-3-posicionamento.jpg',
              alt: 'Posicionamento da T3CK para operações de e-commerce de alto volume'
            },
            {
              label: 'Manifesto T3CK',
              src: 'assets/cases/t3ck-4-manifesto.jpg',
              alt: 'Manifesto editorial T3CK sobre redução de complexidade operacional'
            },
            {
              label: 'Arquitetura & Escala Elástica',
              src: 'assets/cases/t3ck-5-arquitetura.jpg',
              alt: 'Arquitetura operacional T3CK com 99.99% de disponibilidade e escala elástica'
            }
          ]
        },
        {
          id: 'video',
          label: 'Vídeo de Navegação',
          type: 'video',
          videoSrc: 'assets/cases/t3ck-nav.mp4',
          poster: 'assets/cases/t3ck-1-hero.jpg',
          caption: 'Navegação completa pela vitrine digital da T3CK'
        }
      ]
    },
    vant: {
      impact: 'Ecossistema Growth · Plataforma, Treinamento & Educação',
      title: 'V4NT — Site Vitrine & Soluções Comerciais de Growth',
      liveUrl: 'https://site-v4-nt.vercel.app/#solucoes',
      pain: 'A marca precisava unir posicionamento moderno com uma jornada comercial sem atrito — mas sobretudo transparecer um ecossistema completo de growth, conectando soluções comerciais em plataforma, treinamento e educação empresarial.',
      solution: 'Criação da vitrine digital em React e Firebase começando pelas soluções comerciais sob medida, apresentando a VANT Platform (inteligência comercial), IA aplicada à operação, VANT Academy (treinamento e educação para líderes e equipes) e um funil direto de diagnóstico no WhatsApp.',
      result: 'Posicionamento sólido como referência em growth comercial, clareza na oferta entre plataforma, treinamento e educação, e jornada de conversão mais rápida para empresas B2B.',
      stack: ['React', 'Firebase'],
      collections: [
        {
          id: 'gallery',
          label: 'Telas do Site (6)',
          type: 'crm',
          items: [
            {
              label: 'Hero · Operação Comercial',
              src: 'assets/cases/vant-0-hero.jpg',
              alt: 'Hero do site V4NT apresentando tecnologia para operações comerciais'
            },
            {
              label: 'Soluções Comerciais (#solucoes)',
              src: 'assets/cases/vant-1-solucoes.jpg',
              alt: 'Seção Soluções do site V4NT com frentes comerciais, mentoria e IA'
            },
            {
              label: 'VANT Platform · Inteligência Comercial',
              src: 'assets/cases/vant-2-platform.jpg',
              alt: 'Apresentação da VANT Platform com interface demonstrativa de inteligência comercial'
            },
            {
              label: 'IA na Operação & Mini Experts',
              src: 'assets/cases/vant-3-ia.jpg',
              alt: 'Seção de inteligência artificial aplicada à operação comercial na V4NT'
            },
            {
              label: 'VANT Academy · Treinamento & Educação',
              src: 'assets/cases/vant-4-academy.jpg',
              alt: 'Frente de LinkedIn B2B e capacitação comercial pela VANT Academy'
            },
            {
              label: 'Próximo Passo · Diagnóstico Comercial',
              src: 'assets/cases/vant-5-cta.jpg',
              alt: 'Formulário de diagnóstico comercial integrado ao WhatsApp no site V4NT'
            }
          ]
        },
        {
          id: 'video',
          label: 'Vídeo de Navegação',
          type: 'video',
          videoSrc: 'assets/cases/vant-nav.mp4',
          poster: 'assets/cases/vant-0-hero.jpg',
          caption: 'Gravação real de navegação pelo site V4NT'
        }
      ]
    },
    fisiologia: {
      impact: 'Vitrine Digital de Imersão · Captação Interativa via Quiz',
      title: 'Fisiologia & Negócios — Site da Imersão F&N & Captação de Leads',
      liveUrl: 'https://protocolo-de-sucesso.vercel.app/',
      pain: 'A imersão presencial precisava de uma página capaz de posicionar o evento com alta autoridade para profissionais de saúde e, ao mesmo tempo, engajar e qualificar visitantes antes do checkout — indo além de um formulário frio tradicional.',
      solution: 'Desenvolvimento em React e Firebase de uma vitrine digital completa de alta conversão para a Imersão F&N, unindo apresentação estratégica (hero, público-alvo, pilares/módulos, autoridade e depoimentos) a um quiz interativo de diagnóstico profissional que gera análise personalizada e capta leads qualificados direto na base em tempo real.',
      result: 'Experiência comercial envolvente desde o primeiro clique, captação interativa de leads muito mais qualificados pelo quiz e jornada fluida até a oferta de ingressos e contato via WhatsApp.',
      stack: ['React', 'Firebase'],
      collections: [
        {
          id: 'gallery',
          label: 'Telas do Site (6)',
          type: 'crm',
          items: [
            {
              label: 'Hero · Imersão Fisiologia & Negócios',
              src: 'assets/cases/fn-1-hero.jpg',
              alt: 'Hero do site Imersão Fisiologia & Negócios'
            },
            {
              label: 'Para Quem É a Imersão',
              src: 'assets/cases/fn-2-para-quem-e.jpg',
              alt: 'Seção Para Quem É do site Imersão Fisiologia & Negócios'
            },
            {
              label: 'Pilares & Módulos da Imersão',
              src: 'assets/cases/fn-3-pilares.jpg',
              alt: 'Pilares e módulos do evento Imersão Fisiologia & Negócios'
            },
            {
              label: 'Sobre a Mentora & Depoimentos',
              src: 'assets/cases/fn-4-sobre.jpg',
              alt: 'Seção sobre a mentora e depoimentos na Imersão Fisiologia & Negócios'
            },
            {
              label: 'Quiz Interativo & Captação de Leads',
              src: 'assets/cases/fn-5-quiz.jpg',
              alt: 'Quiz interativo de diagnóstico profissional para captação de leads'
            },
            {
              label: 'Oferta & Ingressos',
              src: 'assets/cases/fn-6-oferta.jpg',
              alt: 'Seção de oferta e ingressos da Imersão Fisiologia & Negócios'
            }
          ]
        },
        {
          id: 'video',
          label: 'Vídeo de Navegação',
          type: 'video',
          videoSrc: 'assets/cases/fn-nav.mp4',
          poster: 'assets/cases/fn-1-hero.jpg',
          caption: 'Navegação pelas 6 telas da Imersão Fisiologia & Negócios: Hero → Para Quem É → Pilares → Sobre → Quiz Interativo → Oferta'
        }
      ]
    },
    simclube: {
      impact: 'CRM Web + App Mobile 100% integrados',
      title: 'Sim Clube — CRM Comercial, Parceiros & App de Benefícios',
      pain: 'A operação precisava centralizar o relacionamento com clientes e dependentes, controlar acessos da equipe, cadastrar e gerir empresas parceiras e entregar um aplicativo prático para os clientes usarem seus benefícios no dia a dia.',
      solution: 'Plataforma CRM Web completa (dashboard principal com KPIs de vendas, controle de acessos e ranking de funcionários, cadastro de parceiros, gestão de planos, notas fiscais e módulo dedicado para fazer cotação de planos para os clientes com adicionais em tempo real) integrada ao Aplicativo Mobile em Flutter — onde o cliente acessa a rede de parceiros, usa seu saldo de cashback, apresenta sua carteirinha virtual de benefícios e consulta parceiros próximos para aproveitar descontos e vantagens.',
      result: 'Relacionamento e operação comercial centralizados em tempo real, equipe de vendas muito mais ágil para fazer cotação de planos para os clientes e maior retenção através do cashback, da carteirinha digital e da rede de parceiros próximos.',
      stack: ['Flutter', 'Firebase'],
      collections: [
        {
          id: 'crm',
          label: 'CRM Web (5 telas)',
          type: 'crm',
          items: [
            {
              label: 'Dashboard Principal & KPIs',
              src: 'assets/cases/simclube-crm-1-inicio.jpg',
              alt: 'Tela inicial do CRM Sim Clube com indicadores de clientes, funcionários e vendas'
            },
            {
              label: 'Funcionários & Ranking de Vendas',
              src: 'assets/cases/simclube-crm-2-funcionarios.jpg',
              alt: 'Controle de acessos de funcionários, gráfico de vendas aprovadas e ranking'
            },
            {
              label: 'Cadastro & Rede de Parceiros',
              src: 'assets/cases/simclube-crm-3-parceiros.jpg',
              alt: 'Gestão de empresas parceiras, planos e status no CRM Sim Clube'
            },
            {
              label: 'Gestão de Planos & Benefícios',
              src: 'assets/cases/simclube-crm-4-planos.jpg',
              alt: 'Configuração de planos Sim Flex, Sim Plus, Sim Master e Sim Premium'
            },
            {
              label: 'Cotação Comercial de Planos',
              src: 'assets/cases/simclube-crm-5-cotacao.jpg',
              alt: 'Simulador de cotação de plano com adicionais em tempo real'
            }
          ]
        },
        {
          id: 'app',
          label: 'App Mobile (5 telas)',
          type: 'app',
          items: [
            {
              label: 'Tela Inicial · Home & Parceiros',
              src: 'assets/cases/simclube-app-0-home.jpg',
              alt: 'Tela inicial do aplicativo Sim Clube com busca, ofertas de parceiros, empresas favoritas e consultas'
            },
            {
              label: 'Carteirinha Virtual & Cashback',
              src: 'assets/cases/simclube-app-1-cartao.jpg',
              alt: 'App Sim Clube exibindo saldo de cashback e carteirinha virtual de benefícios'
            },
            {
              label: 'Saldo & Extrato de Cashback',
              src: 'assets/cases/simclube-app-2-extrato.jpg',
              alt: 'Extrato detalhado de cashback e opção de quitar plano no app'
            },
            {
              label: 'Parceiros & Ofertas de Cashback',
              src: 'assets/cases/simclube-app-4-parceiros.jpg',
              alt: 'Tela de parceiros, categorias e ofertas com cashback no app'
            },
            {
              label: 'Consultar Parceiros Próximos',
              src: 'assets/cases/simclube-app-5-saude.jpg',
              alt: 'Lista de parceiros por categoria para consultar e usar os benefícios'
            }
          ]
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

  function renderModalCollection(collection) {
    const shell = modalGallery.querySelector('#modal-carousel-shell');
    if (!shell) return;

    if (collection.type === 'video') {
      shell.innerHTML = `
        <div class="modal-video-wrap">
          <video
            class="modal-video-player"
            src="${collection.videoSrc}"
            poster="${collection.poster || ''}"
            controls
            autoplay
            muted
            loop
            playsinline
          ></video>
          <div class="modal-slide-caption">
            <span>${collection.caption || 'Vídeo de navegação'}</span>
            <span class="modal-slide-count">MP4</span>
          </div>
        </div>
      `;
      return;
    }

    shell.innerHTML = `
      <button type="button" class="modal-nav-btn modal-nav-btn--prev" id="modal-carousel-prev" aria-label="Imagem anterior" disabled>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <div class="modal-carousel-track${collection.type === 'app' ? ' modal-carousel-track--app' : ''}" id="modal-carousel-track">
        ${collection.items
          .map(
            (img, idx) => `
              <figure class="modal-slide">
                <div class="modal-slide-media">
                  <img src="${img.src}" alt="${img.alt}" />
                </div>
                <figcaption class="modal-slide-caption">
                  <span>${img.label}</span>
                  <span class="modal-slide-count">${idx + 1} / ${collection.items.length}</span>
                </figcaption>
              </figure>
            `
          )
          .join('')}
      </div>
      <button type="button" class="modal-nav-btn modal-nav-btn--next" id="modal-carousel-next" aria-label="Próxima imagem">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    `;

    const track = shell.querySelector('#modal-carousel-track');
    const prevBtn = shell.querySelector('#modal-carousel-prev');
    const nextBtn = shell.querySelector('#modal-carousel-next');
    if (!track || !prevBtn || !nextBtn) return;

    const updateNav = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      prevBtn.disabled = track.scrollLeft <= 2;
      nextBtn.disabled = track.scrollLeft >= maxScroll - 2;
    };

    prevBtn.onclick = () => {
      const step = collection.type === 'app' ? 264 : track.clientWidth + 16;
      track.scrollBy({ left: -step, behavior: 'smooth' });
    };
    nextBtn.onclick = () => {
      const step = collection.type === 'app' ? 264 : track.clientWidth + 16;
      track.scrollBy({ left: step, behavior: 'smooth' });
    };
    track.onscroll = updateNav;
    requestAnimationFrame(() => requestAnimationFrame(updateNav));
  }

  const techIcons = {
    Flutter:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.314 2L4.314 12L7.392 15.078L20.47 2H14.314Z" fill="#47C5FB"/><path d="M14.314 11.23L8.93 16.615L12.008 19.693L20.47 11.23H14.314Z" fill="#47C5FB"/><path d="M12.008 19.693L14.314 22H20.47L15.086 16.615L12.008 19.693Z" fill="#00569E"/><path d="M8.93 16.615L12.008 13.537L15.086 16.615L12.008 19.693L8.93 16.615Z" fill="#00B5F8"/></svg>',
    React:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="2.1" fill="#087EA4"/><ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#087EA4" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" stroke="#087EA4" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" stroke="#087EA4" stroke-width="1.5"/></svg>',
    Angular:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2L3 5.2L4.4 17L12 21.5L19.6 17L21 5.2L12 2Z" fill="#DD0031"/><path d="M12 2V21.5L19.6 17L21 5.2L12 2Z" fill="#C3002F"/><path d="M12 5.4L7.2 16.3H9.1L10.1 13.8H13.9L14.9 16.3H16.8L12 5.4ZM13.2 12.1H10.8L12 9.1L13.2 12.1Z" fill="#FFFFFF"/></svg>',
    TypeScript:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6"/><path d="M6.4 11.4H12.2V13H10.2V18.8H8.4V13H6.4V11.4ZM13.2 16.7C13.7 17.1 14.5 17.4 15.3 17.4C16.1 17.4 16.5 17.1 16.5 16.6C16.5 16.1 16.1 15.8 15 15.5C13.6 15.1 12.9 14.4 12.9 13.3C12.9 12.1 13.9 11.2 15.6 11.2C16.6 11.2 17.4 11.5 18 11.9L17.3 13.3C16.8 13 16.2 12.7 15.5 12.7C14.8 12.7 14.5 13 14.5 13.4C14.5 13.9 14.9 14.1 16 14.4C17.5 14.9 18.2 15.5 18.2 16.6C18.2 17.9 17.1 18.9 15.2 18.9C14.1 18.9 13.1 18.6 12.5 18.1L13.2 16.7Z" fill="#FFFFFF"/></svg>',
    Firebase:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.4 17.8L7.9 3.6C8 3 8.8 2.9 9.1 3.4L11.8 8.5L5.4 17.8Z" fill="#FFA000"/><path d="M5.4 17.8L14.9 8.7L13.2 5.6C12.9 5.1 12.2 5.1 11.9 5.6L5.4 17.8Z" fill="#F57C00"/><path d="M18.8 17.8L16.8 7.5C16.7 7 16.1 6.8 15.7 7.2L5.4 17.8L11.4 21.1C11.8 21.3 12.3 21.3 12.7 21.1L18.8 17.8Z" fill="#FFCA28"/></svg>',
    BI:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="13" width="4.2" height="8" rx="1.2" fill="#F2C811"/><rect x="9.9" y="8.5" width="4.2" height="12.5" rx="1.2" fill="#E8A900"/><rect x="16.8" y="3" width="4.2" height="18" rx="1.2" fill="#C87D00"/></svg>'
  };

  const modalSolutionBar = document.getElementById('modal-solution-bar');

  function renderModalContent(item) {
    modalImpact.textContent = item.impact;
    modalTitle.textContent = item.title;
    modalPain.textContent = item.pain;
    modalSolution.textContent = item.solution;
    modalResult.textContent = item.result;
    modalStack.innerHTML = item.stack
      .map((tech) => `<span>${techIcons[tech] || ''}${tech}</span>`)
      .join('');

    if (modalGallery) {
      if (item.collections && item.collections.length > 0) {
        modalGallery.hidden = false;
        const rightMeta = item.liveUrl
          ? `<a href="${item.liveUrl}" target="_blank" rel="noopener noreferrer" class="modal-live-link">Abrir site ao vivo ↗</a>`
          : `<span class="modal-mode-hint">Arraste ou use as setas →</span>`;
        modalGallery.innerHTML = `
          <div class="modal-mode-bar">
            <div class="modal-mode-toggle" role="tablist" aria-label="Alternar visualização">
              ${item.collections
                .map(
                  (col, idx) =>
                    `<button type="button" class="modal-mode-btn${idx === 0 ? ' is-active' : ''}" data-col="${col.id}" role="tab" aria-selected="${idx === 0}">${col.label}</button>`
                )
                .join('')}
            </div>
            ${rightMeta}
          </div>
          <div class="modal-carousel-shell" id="modal-carousel-shell"></div>
        `;

        renderModalCollection(item.collections[0]);

        const modeBtns = modalGallery.querySelectorAll('.modal-mode-btn');
        modeBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const colId = btn.getAttribute('data-col');
            const selected = item.collections.find((c) => c.id === colId);
            if (!selected) return;
            modeBtns.forEach((b) => {
              b.classList.remove('is-active');
              b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('is-active');
            btn.setAttribute('aria-selected', 'true');
            renderModalCollection(selected);
          });
        });
      } else {
        modalGallery.hidden = true;
        modalGallery.innerHTML = '';
      }
    }
  }

  function openCaseModal(key) {
    const entry = caseData[key];
    if (!entry || !modal) return;

    if (modalSolutionBar) {
      if (entry.solutions && entry.solutions.length > 0) {
        modalSolutionBar.hidden = false;
        modalSolutionBar.innerHTML = entry.solutions
          .map(
            (sol, idx) =>
              `<button type="button" class="modal-solution-btn${idx === 0 ? ' is-active' : ''}" data-sol="${sol.id}">${sol.buttonLabel}</button>`
          )
          .join('');

        renderModalContent(entry.solutions[0]);

        const solBtns = modalSolutionBar.querySelectorAll('.modal-solution-btn');
        solBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const solId = btn.getAttribute('data-sol');
            const selected = entry.solutions.find((s) => s.id === solId);
            if (!selected) return;
            solBtns.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            renderModalContent(selected);
          });
        });
      } else {
        modalSolutionBar.hidden = true;
        modalSolutionBar.innerHTML = '';
        renderModalContent(entry);
      }
    } else {
      renderModalContent(entry.solutions ? entry.solutions[0] : entry);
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
