(() => {
  const STAGES = [
    { id: '01', title: '01 — FORNECIMENTO DE MERCADORIAS.', desc: 'Estruturação inicial de catálogo e seleção de fornecedores para operar no mercado europeu com previsibilidade.' },
    { id: '02', title: '02 — TREINAMENTO E SUPORTE.', desc: 'Capacitação prática e acompanhamento contínuo para que o operador entenda cada etapa antes de escalar.' },
    { id: '03', title: '03 — ABERTURA DE EMPRESA E APOIO CONTÁBIL.', desc: 'Organização societária e suporte contábil para atuar de forma regularizada na Europa.' },
    { id: '04', title: '04 — ARMAZENAMENTO E DISTRIBUIÇÃO.', desc: 'Logística preparada para recebimento, estoque e envio ágil dos pedidos aos compradores.' },
    { id: '05', title: '05 — VENDA EM MARKETPLACES EUROPEUS.', desc: 'Posicionamento e operação comercial em canais consolidados como a Amazon Europa.' }
  ];

  const FLOW_NODES = [
    { name: 'FORNECEDOR', info: 'Origem dos produtos com curadoria e padrão de qualidade.' },
    { name: 'ESTRUTURA EMPRESARIAL', info: 'Base jurídica e contábil para operar no território europeu.' },
    { name: 'ARMAZENAMENTO', info: 'Recebimento e gestão de estoque em centro logístico.' },
    { name: 'DISTRIBUIÇÃO', info: 'Separação e envio dos pedidos ao cliente final.' },
    { name: 'MARKETPLACE', info: 'Vitrine digital e conversão em marketplaces europeus.' }
  ];

  const DIFFS = [
    { title: 'VISÃO PONTA A PONTA', desc: 'A página apresenta a operação como um sistema integrado, reduzindo a sensação de complexidade.' },
    { title: 'CLAREZA NA JORNADA', desc: 'Cada etapa responde às dúvidas mais comuns antes mesmo do contato comercial.' },
    { title: 'QUALIFICAÇÃO ANTECIPADA', desc: 'O formulário em etapas identifica o momento do interessado sem fricção.' },
    { title: 'EXPANSÃO MODULAR', desc: 'Arquitetura preparada para evoluir com novas provas, idiomas e integrações.' }
  ];

  const FAQS = [
    { q: 'Como funciona a estrutura da Operação Europa?', a: 'A jornada conecta fornecimento, treinamento, estrutura empresarial, armazenamento/distribuição e venda em marketplaces europeus.' },
    { q: 'Preciso já ter empresa aberta na Europa?', a: 'A etapa 03 contempla abertura de empresa e apoio contábil. Detalhes específicos de prazo e jurisdição: pendente de validação com a equipe ABR.' },
    { q: 'Quais marketplaces fazem parte da operação?', a: 'A operação inclui venda em marketplaces europeus como a Amazon. Outros canais adicionais: pendente de validação com a equipe ABR.' },
    { q: 'Quais são os valores e condições comerciais?', a: 'Valores, prazos e condições não são exibidos nesta demonstração e dependem de validação comercial com a equipe ABR.' }
  ];

  let activeStage = 0;
  let activeFlow = 0;
  let formStep = 1;
  let formData = { objetivo: '', experiencia: '', nome: '', email: '', whatsapp: '' };

  function injectSlide9Trigger() {
    const slides = document.querySelectorAll('.s');
    const s9 = slides[8]; // Slide 9: Operação Europa
    if (!s9) return;
    const z = s9.querySelector('.z') || s9;
    const wrap = document.createElement('div');
    wrap.className = 'gm-ui';
    wrap.style.marginTop = '16px';
    wrap.innerHTML = `
      <div style="font-size:12px;opacity:.85;margin-bottom:6px">"Como minha experiência poderia ser aplicada a uma operação da ABR?"</div>
      <div class="lab o" style="margin-bottom:10px">CASE DEMONSTRATIVO · OPERAÇÃO EUROPA · DIGITAL EXPERIENCE.</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="de-cta" id="de-open-btn" type="button" style="padding:10px 18px;font-size:11px">EXPLORAR SOLUÇÃO ↗</button>
        <button class="gm-pill-btn" id="de-open-full" type="button">VER EXPERIÊNCIA COMPLETA</button>
      </div>
    `;
    z.appendChild(wrap);
  }

  function injectOverlay() {
    const ov = document.createElement('div');
    ov.id = 'demo-europa-overlay';
    ov.className = 'gm-ui';
    ov.innerHTML = `
      <div class="de-topbar">
        <div class="de-brand">ABR GLOBAL <span>×</span> OPERAÇÃO EUROPA <span style="opacity:.55;font-weight:600;margin-left:8px">DEMO</span></div>
        <button class="de-back" id="de-back-btn" type="button">VOLTAR À APRESENTAÇÃO</button>
      </div>

      <section class="de-sec de-hero">
        <div class="de-hero-bg"></div>
        <div style="position:relative;z-index:2">
          <div class="de-kicker">CASE DEMONSTRATIVO · LANDING PAGE ESTRATÉGICA</div>
          <h1 class="de-h1">OPERAÇÃO<br><span style="color:var(--o)">EUROPA.</span></h1>
          <p class="de-sub">Uma estrutura para explorar oportunidades de venda no mercado europeu.</p>
          <a class="de-cta" href="#de-como-funciona">DESCUBRA COMO FUNCIONA.</a>
        </div>
      </section>

      <section class="de-sec" id="de-como-funciona">
        <div class="de-kicker">01 · COMO FUNCIONA</div>
        <h2 class="de-h2">CINCO ETAPAS INTEGRADAS.</h2>
        <div class="de-steps" id="de-steps"></div>
        <div class="de-step-panel" id="de-step-panel"></div>
      </section>

      <section class="de-sec cream" id="de-estrutura">
        <div class="de-kicker">02 · ESTRUTURA DA OPERAÇÃO</div>
        <h2 class="de-h2">JORNADA DA MERCADORIA.</h2>
        <div class="de-flow" id="de-flow"></div>
        <div id="de-flow-info" style="margin-top:18px;font-size:15px;font-weight:600"></div>
      </section>

      <section class="de-sec" id="de-diferenciais">
        <div class="de-kicker">03 · DIFERENCIAIS DA EXPERIÊNCIA</div>
        <h2 class="de-h2">CLAREZA QUE CONVERTE.</h2>
        <div class="de-grid-2" id="de-diffs"></div>
      </section>

      <section class="de-sec cream" id="de-faq">
        <div class="de-kicker">04 · PERGUNTAS FREQUENTES</div>
        <h2 class="de-h2">DÚVIDAS SOBRE A OPERAÇÃO.</h2>
        <div id="de-faqs"></div>
      </section>

      <section class="de-sec" id="de-form-sec">
        <div class="de-kicker">05 · FORMULÁRIO DE INTERESSE (DEMONSTRAÇÃO LOCAL)</div>
        <h2 class="de-h2">QUALIFICAÇÃO EM ETAPAS.</h2>
        <div class="de-form-box" id="de-form-box"></div>
      </section>
    `;
    document.body.appendChild(ov);

    document.getElementById('de-back-btn').onclick = closeDemo;
  }

  function renderStages() {
    const el = document.getElementById('de-steps');
    const panel = document.getElementById('de-step-panel');
    if (!el || !panel) return;
    el.innerHTML = STAGES.map((s, idx) => `
      <button class="de-step-btn ${idx === activeStage ? 'active' : ''}" data-idx="${idx}" type="button">
        <b>${s.title}</b>
      </button>
    `).join('');
    panel.innerHTML = `<strong style="color:var(--o)">${STAGES[activeStage].title}</strong><br>${STAGES[activeStage].desc}`;
    el.querySelectorAll('.de-step-btn').forEach((b) => {
      b.onclick = () => { activeStage = +b.dataset.idx; renderStages(); };
    });
  }

  function renderFlow() {
    const el = document.getElementById('de-flow');
    const info = document.getElementById('de-flow-info');
    if (!el || !info) return;
    el.innerHTML = FLOW_NODES.map((n, idx) => `
      <button class="de-node ${idx === activeFlow ? 'active' : ''}" data-idx="${idx}" type="button">${n.name}</button>
      ${idx < FLOW_NODES.length - 1 ? '<span class="de-arrow">→</span>' : ''}
    `).join('');
    info.textContent = `${FLOW_NODES[activeFlow].name}: ${FLOW_NODES[activeFlow].info}`;
    el.querySelectorAll('.de-node').forEach((b) => {
      b.onclick = () => { activeFlow = +b.dataset.idx; renderFlow(); };
    });
  }

  function renderDiffs() {
    const el = document.getElementById('de-diffs');
    if (!el) return;
    el.innerHTML = DIFFS.map((d) => `
      <div class="de-mod open">
        <h4><span>${d.title}</span><span>+</span></h4>
        <p>${d.desc}</p>
      </div>
    `).join('');
    el.querySelectorAll('.de-mod').forEach((m) => {
      m.onclick = () => m.classList.toggle('open');
    });
  }

  function renderFaqs() {
    const el = document.getElementById('de-faqs');
    if (!el) return;
    el.innerHTML = FAQS.map((f, idx) => `
      <div class="de-acc ${idx === 0 ? 'open' : ''}">
        <h4><span>${f.q}</span><span>+</span></h4>
        <p>${f.a}</p>
      </div>
    `).join('');
    el.querySelectorAll('.de-acc').forEach((a) => {
      a.onclick = () => a.classList.toggle('open');
    });
  }

  function renderForm() {
    const box = document.getElementById('de-form-box');
    if (!box) return;
    const pct = formStep === 1 ? '33%' : formStep === 2 ? '66%' : '100%';
    if (formStep === 1) {
      box.innerHTML = `
        <div class="de-prog"><div class="de-prog-bar" style="width:${pct}"></div></div>
        <div class="lab o">ETAPA 1 DE 3</div>
        <h3 style="font-family:Archivo;font-size:22px;margin:8px 0">Qual é seu objetivo?</h3>
        <div class="de-opt-list">
          ${['Conhecer a operação.', 'Entender a estrutura.', 'Conversar com a equipe.'].map((o) => `
            <button class="de-opt ${formData.objetivo === o ? 'sel' : ''}" data-val="${o}" type="button">${o}</button>
          `).join('')}
        </div>
        <button class="de-cta" id="de-next-1" type="button">AVANÇAR</button>
      `;
      box.querySelectorAll('.de-opt').forEach((b) => {
        b.onclick = () => { formData.objetivo = b.dataset.val; renderForm(); };
      });
      document.getElementById('de-next-1').onclick = () => { if (formData.objetivo) { formStep = 2; renderForm(); } };
    } else if (formStep === 2) {
      box.innerHTML = `
        <div class="de-prog"><div class="de-prog-bar" style="width:${pct}"></div></div>
        <div class="lab o">ETAPA 2 DE 3</div>
        <h3 style="font-family:Archivo;font-size:22px;margin:8px 0">Qual é sua experiência com vendas internacionais?</h3>
        <div class="de-opt-list">
          ${['Estou começando.', 'Já vendo online.', 'Já opero em marketplaces.'].map((o) => `
            <button class="de-opt ${formData.experiencia === o ? 'sel' : ''}" data-val="${o}" type="button">${o}</button>
          `).join('')}
        </div>
        <div style="display:flex;gap:10px">
          <button class="gm-btn" id="de-prev-2" type="button">VOLTAR</button>
          <button class="de-cta" id="de-next-2" type="button">AVANÇAR</button>
        </div>
      `;
      box.querySelectorAll('.de-opt').forEach((b) => {
        b.onclick = () => { formData.experiencia = b.dataset.val; renderForm(); };
      });
      document.getElementById('de-prev-2').onclick = () => { formStep = 1; renderForm(); };
      document.getElementById('de-next-2').onclick = () => { if (formData.experiencia) { formStep = 3; renderForm(); } };
    } else if (formStep === 3) {
      box.innerHTML = `
        <div class="de-prog"><div class="de-prog-bar" style="width:${pct}"></div></div>
        <div class="lab o">ETAPA 3 DE 3 · CONTATO DEMONSTRATIVO</div>
        <h3 style="font-family:Archivo;font-size:22px;margin:8px 0 14px">Informações de contato</h3>
        <input class="de-input" id="de-in-nome" placeholder="Nome completo (demonstração)" value="${formData.nome}">
        <input class="de-input" id="de-in-email" placeholder="E-mail (demonstração)" value="${formData.email}">
        <div style="font-size:11px;opacity:.7;margin-bottom:14px">Modo demonstrativo: nenhum dado é enviado para servidores externos.</div>
        <div style="display:flex;gap:10px">
          <button class="gm-btn" id="de-prev-3" type="button">VOLTAR</button>
          <button class="de-cta" id="de-finish-form" type="button">CONCLUIR DEMONSTRAÇÃO</button>
        </div>
      `;
      document.getElementById('de-prev-3').onclick = () => { formStep = 2; renderForm(); };
      document.getElementById('de-finish-form').onclick = () => {
        formData.nome = document.getElementById('de-in-nome').value || 'Visitante';
        formData.email = document.getElementById('de-in-email').value || 'contato@exemplo.com';
        formStep = 4;
        renderForm();
      };
    } else {
      box.innerHTML = `
        <div class="lab o">DEMONSTRAÇÃO CONCLUÍDA</div>
        <h3 style="font-family:Archivo;font-weight:900;font-size:32px;margin:10px 0">SEU PRÓXIMO PASSO COMEÇA AQUI.</h3>
        <p style="font-size:14px;opacity:.85;margin-bottom:16px">Objetivo: ${formData.objetivo} · Experiência: ${formData.experiencia}</p>
        <button class="gm-btn" id="de-reset-form" type="button">REFAZER SIMULAÇÃO</button>
      `;
      document.getElementById('de-reset-form').onclick = () => { formStep = 1; renderForm(); };
    }
  }

  function openDemo() {
    const ov = document.getElementById('demo-europa-overlay');
    if (!ov) return;
    ov.scrollTop = 0;
    ov.classList.add('open');
    if (typeof gsap !== 'undefined') {
      gsap.fromTo(ov, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: 'expo.out' });
    }
  }

  function closeDemo() {
    const ov = document.getElementById('demo-europa-overlay');
    if (!ov) return;
    ov.classList.remove('open');
  }

  injectSlide9Trigger();
  injectOverlay();
  renderStages();
  renderFlow();
  renderDiffs();
  renderFaqs();
  renderForm();

  const b1 = document.getElementById('de-open-btn');
  const b2 = document.getElementById('de-open-full');
  if (b1) b1.onclick = openDemo;
  if (b2) b2.onclick = openDemo;

  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDemo();
  });
})();
