(() => {
  const STORAGE_KEY = 'abr_gamification_v1';

  const CHAPTERS = [
    { num: '01', name: 'Identidade & Visão', desc: 'Quem é Pedro Henrique e os três pilares: Pesquisa, Design e Tecnologia.', slides: [0, 1, 2] },
    { num: '02', name: 'Experiência', desc: 'Trajetória em produtos digitais, agências e projetos reais.', slides: [3] },
    { num: '03', name: 'Especialidades', desc: 'Skill Tree interativa de competências aplicadas.', slides: [4] },
    { num: '04', name: 'ABR em Números', desc: 'Escala atual da ABR Global e base de alunos.', slides: [5] },
    { num: '05', name: 'Onde Agregar Valor', desc: 'Seletor participativo de prioridades da ABR.', slides: [6] },
    { num: '06', name: 'Operação Europa', desc: 'Exploração das 5 etapas da operação internacional.', slides: [7, 8] },
    { num: '07', name: 'Jornada Digital', desc: 'Construtor visual do ecossistema digital da ABR.', slides: [9] },
    { num: '08', name: 'Proposta em 3 Etapas', desc: 'Diagnóstico, Arquitetura & Design, Implementação.', slides: [10] },
    { num: '09', name: 'Próximo Passo', desc: 'Desafio estratégico final e resumo da reunião.', slides: [11] }
  ];

  const SKILLS = [
    { id: '01', name: 'UX RESEARCH', desc: 'Entrevistas, mapeamento de jornada e diagnóstico de fricções antes de desenhar telas.', opp: 'Identifica onde leads e alunos travam no funil atual da ABR.' },
    { id: '02', name: 'UX/UI DESIGN', desc: 'Interfaces claras, hierarquia visual forte e foco em conversão e legibilidade.', opp: 'Eleva a percepção de valor das ofertas e páginas da ABR.' },
    { id: '03', name: 'PRODUCT DESIGN', desc: 'Visão ponta a ponta de produto, da descoberta à entrega contínua.', opp: 'Ajuda a evoluir área de membros e onboarding de alunos.' },
    { id: '04', name: 'DESIGN SYSTEMS', desc: 'Componentes reutilizáveis, consistência visual e velocidade de execução.', opp: 'Padroniza campanhas, páginas e materiais da ABR Global.' },
    { id: '05', name: 'WEB DESIGN', desc: 'Landing pages de alta performance, responsivas e orientadas a ação.', opp: 'Base para a nova página da Operação Europa e captação.' },
    { id: '06', name: 'AI & AUTOMATION', desc: 'Fluxos com IA, qualificação inteligente e integração entre ferramentas.', opp: 'Reduz trabalho manual e acelera atendimento e triagem.' }
  ];

  const PRIORITIES = [
    { id: 'A', title: 'A — AQUISIÇÃO E CONVERSÃO', desc: 'Melhorar a experiência de captação e apresentação das ofertas.', skills: 'UX Research, UX/UI Design, Web Design', deliv: 'Auditoria de funil, nova landing page e copy visual orientada a conversão.' },
    { id: 'B', title: 'B — EXPERIÊNCIA DOS ALUNOS', desc: 'Evoluir onboarding, plataformas e área de membros.', skills: 'Product Design, UX/UI Design, Design Systems', deliv: 'Fluxo de onboarding guiado, reorganização da área de membros e UI kit.' },
    { id: 'C', title: 'C — EXPANSÃO INTERNACIONAL', desc: 'Fortalecer a experiência digital da Operação Europa.', skills: 'Web Design, UX Research, Product Design', deliv: 'Landing page dedicada da Operação Europa e jornada explicativa em 5 etapas.' },
    { id: 'D', title: 'D — AUTOMAÇÃO E IA', desc: 'Explorar integração de ferramentas e eficiência operacional.', skills: 'AI & Automation, Product Design', deliv: 'Mapeamento de automações, qualificação assistida e integração com CRM.' }
  ];

  const EUROPE_STAGES = [
    { id: '01', name: '01 FORNECIMENTO', desc: 'Seleção e estruturação de fornecedores confiáveis para a operação.', digital: 'Página explica critérios de curadoria e reduz insegurança inicial do interessado.' },
    { id: '02', name: '02 TREINAMENTO E SUPORTE', desc: 'Capacitação prática e acompanhamento para operar no mercado europeu.', digital: 'Seção interativa mostra trilha de aprendizado e suporte contínuo.' },
    { id: '03', name: '03 ABERTURA DA EMPRESA', desc: 'Estruturação jurídica e documental para atuar regularmente na Europa.', digital: 'Checklist visual simplifica o passo a passo e remove objeções burocráticas.' },
    { id: '04', name: '04 ARMAZENAMENTO E DISTRIBUIÇÃO', desc: 'Logística integrada para estocar e enviar pedidos com agilidade.', digital: 'Diagrama animado ilustra o fluxo logístico sem complicação técnica.' },
    { id: '05', name: '05 VENDA NA AMAZON', desc: 'Operação comercial estruturada no maior marketplace da Europa.', digital: 'Prova visual e simulação de vitrine conectam o método ao resultado prático.' }
  ];

  const ECO_ELEMENTS = [
    { id: 'Instagram', int: 'Captação orgânica e tráfego pago', ben: 'Atrai atenção qualificada', val: 'Validar canais ativos e volume atual' },
    { id: 'Landing Page', int: 'Recebe tráfego e apresenta oferta', ben: 'Aumenta clareza e conversão', val: 'Definir oferta prioritária da página' },
    { id: 'Formulário', int: 'Captura dados estruturados do lead', ben: 'Padroniza entrada de contatos', val: 'Checar campos essenciais com comercial' },
    { id: 'Qualificação', int: 'Classifica perfil e momento do lead', ben: 'Prioriza atendimentos com maior fit', val: 'Alinhar critérios de qualificação' },
    { id: 'CRM', int: 'Centraliza histórico e funil comercial', ben: 'Evita perda de oportunidades', val: 'Confirmar ferramenta de CRM utilizada' },
    { id: 'Atendimento', int: 'Conexão rápida com time consultivo', ben: 'Reduz tempo de resposta', val: 'Mapear SLA e canais de atendimento' },
    { id: 'Área de membros', int: 'Onboarding e entrega de conteúdo', ben: 'Melhora retenção e experiência', val: 'Levantar plataforma atual dos alunos' },
    { id: 'Automação com IA', int: 'Triagem, resumos e follow-ups', ben: 'Ganha escala operacional', val: 'Testar piloto em etapa específica' }
  ];

  const ACHIEVEMENTS = {
    '01': { title: '01 — EXPERIÊNCIA REVELADA', sub: 'Você percorreu os 9 capítulos da apresentação.' },
    '02': { title: '02 — COMPETÊNCIAS EXPLORADAS', sub: 'Você explorou a Skill Tree de Pedro Henrique.' },
    '03': { title: '03 — OPORTUNIDADE IDENTIFICADA', sub: 'Prioridades da ABR selecionadas para orientar a conversa.' },
    '04': { title: '04 — ECOSSISTEMA MAPEADO', sub: 'Módulos digitais conectados no Digital Ecosystem Builder.' },
    '05': { title: '05 — PRÓXIMO PASSO DEFINIDO', sub: 'Dinâmica final concluída e resumo pronto.' }
  };

  const FINAL_OPTIONS = [
    { id: 'Landing page da Operação Europa', skills: 'Web Design, UX/UI Design, UX Research', pilot: 'Protótipo e landing page da Operação Europa com jornada em 5 etapas.' },
    { id: 'Evolução da experiência dos alunos', skills: 'Product Design, UX/UI Design, Design Systems', pilot: 'Redesenho do fluxo de onboarding e organização visual da área de membros.' },
    { id: 'Organização do ecossistema digital', skills: 'UX Research, Product Design, Web Design', pilot: 'Mapeamento completo do funil Instagram → LP → Formulário → CRM.' },
    { id: 'Automação e inteligência artificial', skills: 'AI & Automation, Product Design', pilot: 'Fluxo piloto de qualificação assistida e integração com atendimento.' }
  ];

  const defaultState = () => ({
    xp: 0,
    completedChapters: [],
    exploredSkills: [],
    selectedPriorities: [],
    prioritiesConfirmed: false,
    exploredEurope: [],
    activeEco: ['Instagram', 'Landing Page', 'Formulário'],
    ecoToggledCount: 0,
    finalChoice: null,
    achievements: [],
    interactionsEnabled: true,
    currentSlide: 0
  });

  let state = defaultState();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved) state = { ...defaultState(), ...saved };
  } catch {}

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    renderHUD();
    renderControl();
  }

  function addXP(amount) {
    state.xp += amount;
    save();
  }

  function unlockAchievement(id) {
    if (state.achievements.includes(id)) return;
    state.achievements.push(id);
    save();
    const ach = ACHIEVEMENTS[id];
    if (!ach) return;
    const el = document.getElementById('gm-ach');
    if (!el) return;
    el.querySelector('.gm-ach-title').textContent = ach.title;
    el.querySelector('.gm-ach-sub').textContent = ach.sub;
    el.classList.add('show');
    if (typeof gsap !== 'undefined') {
      gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35, ease: 'expo.out' });
      setTimeout(() => {
        gsap.to(el, { opacity: 0, duration: 0.35, onComplete: () => el.classList.remove('show') });
      }, 2100);
    } else {
      setTimeout(() => el.classList.remove('show'), 2200);
    }
  }

  /* --- Inject Global HUD, Map Overlay, Achievement Layer, Control Panel & Summary Modal --- */
  function injectGlobalUI() {
    const hud = document.createElement('div');
    hud.className = 'gm-hud gm-ui';
    hud.innerHTML = `
      <button class="gm-btn" id="gm-open-map" type="button">Experience Map</button>
      <span class="gm-sep"></span>
      <span class="gm-xp" id="gm-xp-val">0 XP</span>
      <span class="gm-sep"></span>
      <button class="gm-btn" id="gm-open-ctrl" type="button">Control</button>
    `;
    document.body.appendChild(hud);

    const mapOv = document.createElement('div');
    mapOv.className = 'gm-overlay gm-ui';
    mapOv.id = 'gm-map-overlay';
    mapOv.innerHTML = `
      <div class="gm-ov-head">
        <div>
          <div class="lab o">Sistema de Progressão</div>
          <div class="gm-ov-title">THE EXPERIENCE MAP</div>
        </div>
        <button class="gm-btn" id="gm-close-map" type="button">Fechar [ESC]</button>
      </div>
      <div class="gm-map-grid" id="gm-map-grid"></div>
      <div class="gm-completed-banner" id="gm-completed-banner">
        <span>EXPERIENCE COMPLETED.</span>
        <span style="font-size:12px;letter-spacing:.15em">9 / 9 CAPÍTULOS CONCLUÍDOS</span>
      </div>
    `;
    document.body.appendChild(mapOv);

    const ach = document.createElement('div');
    ach.className = 'gm-ach';
    ach.id = 'gm-ach';
    ach.innerHTML = `
      <div class="gm-ach-tag">CONQUISTA DESBLOQUEADA</div>
      <div class="gm-ach-title"></div>
      <div class="gm-ach-sub"></div>
    `;
    document.body.appendChild(ach);

    const ctrl = document.createElement('div');
    ctrl.className = 'gm-ctrl gm-ui';
    ctrl.id = 'gm-ctrl';
    ctrl.innerHTML = `
      <div class="gm-ctrl-head">
        <b>PRESENTATION CONTROL</b>
        <button class="gm-btn" id="gm-close-ctrl" type="button">×</button>
      </div>
      <div class="gm-ctrl-prog">
        <span id="gm-ctrl-chap">Capítulo 01/09</span>
        <span id="gm-ctrl-xp">0 XP</span>
      </div>
      <div class="gm-ctrl-row">
        <button class="gm-btn" id="gm-c-prev" type="button">← Anterior</button>
        <button class="gm-btn" id="gm-c-next" type="button">Próximo →</button>
      </div>
      <div class="gm-ctrl-row">
        <button class="gm-btn" id="gm-c-toggle" type="button">Interações: ON</button>
        <button class="gm-btn" id="gm-c-fs" type="button">Tela Cheia</button>
      </div>
      <div class="gm-ctrl-row">
        <button class="gm-btn" id="gm-c-reset-sel" type="button">Resetar Seleções</button>
        <button class="gm-btn" id="gm-c-reset-all" type="button">Reiniciar Tudo</button>
      </div>
    `;
    document.body.appendChild(ctrl);

    const sumOv = document.createElement('div');
    sumOv.className = 'gm-overlay gm-ui';
    sumOv.id = 'gm-sum-overlay';
    sumOv.innerHTML = `
      <div class="gm-ov-head">
        <div>
          <div class="lab o">Resumo da Reunião</div>
          <div class="gm-ov-title">SÍNTESE ESTRATÉGICA</div>
        </div>
        <button class="gm-btn" id="gm-close-sum" type="button">Fechar</button>
      </div>
      <pre class="gm-summary-pre" id="gm-summary-text"></pre>
      <div style="display:flex;gap:12px">
        <button class="gm-btn on" id="gm-copy-sum" type="button">Copiar Resumo</button>
        <span id="gm-copy-msg" style="font-size:12px;align-self:center;color:var(--o)"></span>
      </div>
    `;
    document.body.appendChild(sumOv);

    document.getElementById('gm-open-map').onclick = () => { renderMap(); mapOv.classList.add('open'); };
    document.getElementById('gm-close-map').onclick = () => mapOv.classList.remove('open');
    document.getElementById('gm-open-ctrl').onclick = () => ctrl.classList.toggle('open');
    document.getElementById('gm-close-ctrl').onclick = () => ctrl.classList.remove('open');
    document.getElementById('gm-c-prev').onclick = () => window.ABR_STEP && window.ABR_STEP(-1);
    document.getElementById('gm-c-next').onclick = () => window.ABR_STEP && window.ABR_STEP(1);
    document.getElementById('gm-c-fs').onclick = () => {
      document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {});
    };
    document.getElementById('gm-c-toggle').onclick = () => {
      state.interactionsEnabled = !state.interactionsEnabled;
      document.body.classList.toggle('gm-disabled', !state.interactionsEnabled);
      save();
    };
    document.getElementById('gm-c-reset-sel').onclick = () => {
      state.selectedPriorities = [];
      state.prioritiesConfirmed = false;
      state.finalChoice = null;
      state.activeEco = ['Instagram', 'Landing Page', 'Formulário'];
      save();
      renderAllMechanics();
    };
    document.getElementById('gm-c-reset-all').onclick = () => {
      state = defaultState();
      save();
      renderAllMechanics();
      window.ABR_GO && window.ABR_GO(0);
    };
    document.getElementById('gm-close-sum').onclick = () => sumOv.classList.remove('open');
    document.getElementById('gm-copy-sum').onclick = () => {
      const txt = document.getElementById('gm-summary-text').textContent;
      navigator.clipboard.writeText(txt).then(() => {
        document.getElementById('gm-copy-msg').textContent = 'Copiado para a área de transferência.';
      }).catch(() => {});
    };

    addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        mapOv.classList.remove('open');
        sumOv.classList.remove('open');
      }
      if (e.key === 'p' || e.key === 'P') ctrl.classList.toggle('open');
    });
  }

  function renderHUD() {
    const xpEl = document.getElementById('gm-xp-val');
    if (xpEl) xpEl.textContent = `${state.xp} XP`;
  }

  function renderControl() {
    const ch = CHAPTERS.findIndex((c) => c.slides.includes(state.currentSlide)) + 1;
    const chEl = document.getElementById('gm-ctrl-chap');
    const xpEl = document.getElementById('gm-ctrl-xp');
    const tgEl = document.getElementById('gm-c-toggle');
    if (chEl) chEl.textContent = `Capítulo ${String(ch || 1).padStart(2, '0')}/09`;
    if (xpEl) xpEl.textContent = `${state.xp} XP`;
    if (tgEl) tgEl.textContent = `Interações: ${state.interactionsEnabled ? 'ON' : 'OFF'}`;
  }

  function renderMap() {
    const grid = document.getElementById('gm-map-grid');
    if (!grid) return;
    const curChap = CHAPTERS.find((c) => c.slides.includes(state.currentSlide));
    grid.innerHTML = CHAPTERS.map((c) => {
      const done = state.completedChapters.includes(c.num);
      const isCur = curChap && curChap.num === c.num;
      const label = done ? 'Concluído' : isCur ? 'Disponível' : 'Disponível';
      return `
        <button class="gm-chap ${done ? 'done' : ''} ${isCur ? 'cur' : ''}" data-slide="${c.slides[0]}" type="button">
          <div class="gm-chap-top">
            <span class="gm-chap-num">${c.num}</span>
            <span class="gm-chap-state">${label}</span>
          </div>
          <h4>${c.name}</h4>
          <p>${c.desc}</p>
        </button>
      `;
    }).join('');
    grid.querySelectorAll('.gm-chap').forEach((b) => {
      b.onclick = () => {
        document.getElementById('gm-map-overlay').classList.remove('open');
        window.ABR_GO && window.ABR_GO(+b.dataset.slide);
      };
    });
    const banner = document.getElementById('gm-completed-banner');
    if (banner) banner.classList.toggle('show', state.completedChapters.length >= CHAPTERS.length);
  }

  /* --- Inject Slide Mechanics --- */
  function injectMechanics() {
    const slides = document.querySelectorAll('.s');

    // Slide 5 (index 4): Skill Tree
    if (slides[4]) {
      const z = slides[4].querySelector('.z') || slides[4];
      const box = document.createElement('div');
      box.className = 'gm-ui';
      box.id = 'gm-skill-tree';
      z.appendChild(box);
    }

    // Slide 7 (index 6): ABR Priority Selector
    if (slides[6]) {
      const z = slides[6].querySelector('.z') || slides[6];
      const box = document.createElement('div');
      box.className = 'gm-ui';
      box.id = 'gm-prio-selector';
      z.appendChild(box);
    }

    // Slide 9 (index 8): Operation Europe Explorer
    if (slides[8]) {
      const z = slides[8].querySelector('.z') || slides[8];
      const box = document.createElement('div');
      box.className = 'gm-ui';
      box.id = 'gm-europe-explorer';
      z.appendChild(box);
    }

    // Slide 10 (index 9): Digital Ecosystem Builder
    if (slides[9]) {
      const z = slides[9].querySelector('.z') || slides[9];
      const box = document.createElement('div');
      box.className = 'gm-ui';
      box.id = 'gm-eco-builder';
      z.appendChild(box);
    }

    // Slide 12 (index 11): Final Strategy Challenge
    if (slides[11]) {
      const z = slides[11].querySelector('.z') || slides[11];
      const box = document.createElement('div');
      box.className = 'gm-ui gm-final-box';
      box.id = 'gm-final-challenge';
      z.appendChild(box);
    }
  }

  function renderSkillTree() {
    const el = document.getElementById('gm-skill-tree');
    if (!el) return;
    el.innerHTML = `
      <div class="lab o" style="margin-top:14px">SKILL TREE — CLIQUE PARA EXPLORAR</div>
      <div class="gm-skill-grid">
        ${SKILLS.map((s) => `
          <button class="gm-skill-node ${state.exploredSkills.includes(s.id) ? 'explored' : ''}" data-id="${s.id}" type="button">
            <span class="num">${s.id}</span>
            <b>${s.name}</b>
          </button>
        `).join('')}
      </div>
      <div class="gm-skill-detail" id="gm-skill-detail"></div>
    `;
    el.querySelectorAll('.gm-skill-node').forEach((btn) => {
      btn.onclick = () => {
        const sk = SKILLS.find((x) => x.id === btn.dataset.id);
        if (!sk) return;
        if (!state.exploredSkills.includes(sk.id)) {
          state.exploredSkills.push(sk.id);
          addXP(5);
          if (state.exploredSkills.length >= 3) unlockAchievement('02');
        }
        el.querySelectorAll('.gm-skill-node').forEach((n) => n.classList.remove('active'));
        btn.classList.add('active', 'explored');
        const det = document.getElementById('gm-skill-detail');
        det.innerHTML = `<strong>${sk.id} ${sk.name}</strong> — ${sk.desc}<br><span style="color:var(--o)">Oportunidade ABR:</span> ${sk.opp}`;
        det.classList.add('show');
      };
    });
  }

  function renderPrioritySelector() {
    const el = document.getElementById('gm-prio-selector');
    if (!el) return;
    el.innerHTML = `
      <div class="lab o" style="margin-top:12px">QUAL É A PRIORIDADE DA ABR?</div>
      <div class="gm-prio-grid">
        ${PRIORITIES.map((p) => `
          <button class="gm-prio-card ${state.selectedPriorities.includes(p.id) ? 'sel' : ''}" data-id="${p.id}" type="button">
            <b>${p.title}</b>
            <span>${p.desc}</span>
          </button>
        `).join('')}
      </div>
      <div class="gm-trigger-bar">
        <button class="gm-pill-btn" id="gm-confirm-prio" type="button">CONFIRMAR PRIORIDADES</button>
      </div>
      <div class="gm-prio-out ${state.prioritiesConfirmed && state.selectedPriorities.length ? 'show' : ''}" id="gm-prio-out"></div>
    `;
    el.querySelectorAll('.gm-prio-card').forEach((card) => {
      card.onclick = () => {
        const id = card.dataset.id;
        if (state.selectedPriorities.includes(id)) {
          state.selectedPriorities = state.selectedPriorities.filter((x) => x !== id);
        } else {
          state.selectedPriorities.push(id);
          addXP(10);
        }
        save();
        renderPrioritySelector();
      };
    });
    const btn = document.getElementById('gm-confirm-prio');
    if (btn) {
      btn.onclick = () => {
        if (!state.selectedPriorities.length) return;
        state.prioritiesConfirmed = true;
        save();
        unlockAchievement('03');
        renderPrioritySelector();
      };
    }
    const out = document.getElementById('gm-prio-out');
    if (out && state.prioritiesConfirmed && state.selectedPriorities.length) {
      const chosen = PRIORITIES.filter((p) => state.selectedPriorities.includes(p.id));
      out.innerHTML = chosen.map((c) => `<div><strong style="color:var(--o)">${c.title}:</strong> Competências: ${c.skills} · Entregáveis: ${c.deliv}</div>`).join('');
    }
  }

  function renderEuropeExplorer() {
    const el = document.getElementById('gm-europe-explorer');
    if (!el) return;
    el.innerHTML = `
      <div class="gm-trigger-bar">
        ${EUROPE_STAGES.map((st) => `
          <button class="gm-pill-btn ${state.exploredEurope.includes(st.id) ? 'active' : ''}" data-id="${st.id}" type="button">${st.name}</button>
        `).join('')}
      </div>
      <div class="gm-eu-detail" id="gm-eu-detail"></div>
    `;
    el.querySelectorAll('.gm-pill-btn').forEach((btn) => {
      btn.onclick = () => {
        const st = EUROPE_STAGES.find((x) => x.id === btn.dataset.id);
        if (!st) return;
        if (!state.exploredEurope.includes(st.id)) {
          state.exploredEurope.push(st.id);
          addXP(5);
        }
        btn.classList.add('active');
        const det = document.getElementById('gm-eu-detail');
        det.innerHTML = `
          <div>
            <strong style="color:var(--o)">${st.name}</strong> — ${st.desc}<br>
            <span style="opacity:.85">Experiência digital: ${st.digital}</span>
          </div>
          <div class="gm-eu-lp">
            <div style="color:var(--o);font-weight:800;font-size:9px;letter-spacing:.15em">PREVIEW LANDING PAGE</div>
            <div style="margin-top:4px;font-weight:700">Operação Europa — Etapa ${st.id}</div>
            <div style="opacity:.75;margin-top:2px">Bloco visual dedicado para explicar ${st.name.toLowerCase()} com clareza.</div>
          </div>
        `;
        det.classList.add('show');
      };
    });
  }

  function renderEcoBuilder() {
    const el = document.getElementById('gm-eco-builder');
    if (!el) return;
    const activeItems = ECO_ELEMENTS.filter((x) => state.activeEco.includes(x.id));
    el.innerHTML = `
      <div class="gm-eco-wrap">
        <div>
          <div class="lab o" style="margin-bottom:8px">DIGITAL ECOSYSTEM BUILDER — ATIVE OS MÓDULOS</div>
          <div class="gm-eco-nodes">
            ${ECO_ELEMENTS.map((item) => `
              <button class="gm-eco-node ${state.activeEco.includes(item.id) ? 'on' : ''}" data-id="${item.id}" type="button">${item.id}</button>
            `).join('')}
          </div>
        </div>
        <div class="gm-eco-panel">
          <h4>ECOSSISTEMA EXPLORADO (${activeItems.length})</h4>
          <div><strong>Selecionados:</strong> ${activeItems.map((x) => x.id).join(' → ') || 'Nenhum'}</div>
          <div style="margin-top:6px"><strong>Possíveis integrações:</strong> ${activeItems.slice(0, 3).map((x) => x.int).join('; ') || '—'}</div>
          <div style="margin-top:6px"><strong>Benefícios esperados:</strong> ${activeItems.slice(0, 2).map((x) => x.ben).join('; ') || '—'}</div>
          <div style="margin-top:6px"><strong>Validar com a equipe:</strong> ${activeItems.slice(0, 2).map((x) => x.val).join('; ') || '—'}</div>
        </div>
      </div>
    `;
    el.querySelectorAll('.gm-eco-node').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.id;
        if (state.activeEco.includes(id)) {
          state.activeEco = state.activeEco.filter((x) => x !== id);
        } else {
          state.activeEco.push(id);
          state.ecoToggledCount += 1;
          addXP(10);
          if (state.ecoToggledCount >= 2) unlockAchievement('04');
        }
        save();
        renderEcoBuilder();
      };
    });
  }

  function renderFinalChallenge() {
    const el = document.getElementById('gm-final-challenge');
    if (!el) return;
    const chosen = FINAL_OPTIONS.find((x) => x.id === state.finalChoice);
    el.innerHTML = `
      <div class="lab o">SE FOSSE PARA COMEÇAR AGORA, QUAL SERIA A PRIMEIRA FRENTE?</div>
      <div class="gm-final-opts">
        ${FINAL_OPTIONS.map((o) => `
          <button class="gm-pill-btn ${state.finalChoice === o.id ? 'active' : ''}" data-id="${o.id}" type="button">${o.id}</button>
        `).join('')}
      </div>
      ${chosen ? `<div style="font-size:12px;margin:8px 0;line-height:1.45">
        <strong style="color:var(--o)">Escolha:</strong> ${chosen.id}<br>
        <strong>Competências:</strong> ${chosen.skills}<br>
        <strong>Projeto-piloto sugerido:</strong> ${chosen.pilot}
      </div>` : ''}
      <button class="gm-btn on" id="gm-gen-summary" type="button">GERAR RESUMO DA REUNIÃO</button>
    `;
    el.querySelectorAll('.gm-pill-btn').forEach((btn) => {
      btn.onclick = () => {
        state.finalChoice = btn.dataset.id;
        save();
        unlockAchievement('05');
        renderFinalChallenge();
      };
    });
    const genBtn = document.getElementById('gm-gen-summary');
    if (genBtn) {
      genBtn.onclick = () => {
        const prios = PRIORITIES.filter((p) => state.selectedPriorities.includes(p.id)).map((p) => `- ${p.title}`).join('\n') || '- Nenhuma prioridade marcada';
        const txt = [
          'RESUMO DA REUNIÃO — PEDRO HENRIQUE × ABR GLOBAL',
          `XP de Exploração: ${state.xp} XP`,
          `Capítulos concluídos: ${state.completedChapters.length} / 9`,
          '',
          'PRIORIDADES EXPLORADAS:',
          prios,
          '',
          `ECOSSISTEMA DIGITAL (${state.activeEco.length} módulos):`,
          state.activeEco.join(' → ') || 'Nenhum',
          '',
          'PRIMEIRA FRENTE SUGERIDA:',
          state.finalChoice || 'Ainda não definida'
        ].join('\n');
        document.getElementById('gm-summary-text').textContent = txt;
        document.getElementById('gm-copy-msg').textContent = '';
        document.getElementById('gm-sum-overlay').classList.add('open');
      };
    }
  }

  function renderAllMechanics() {
    renderSkillTree();
    renderPrioritySelector();
    renderEuropeExplorer();
    renderEcoBuilder();
    renderFinalChallenge();
  }

  window.ABR_GAME = {
    onSlideChange(slideIdx) {
      state.currentSlide = slideIdx;
      const chap = CHAPTERS.find((c) => c.slides.includes(slideIdx));
      if (chap && !state.completedChapters.includes(chap.num)) {
        state.completedChapters.push(chap.num);
        addXP(10);
        if (state.completedChapters.length >= CHAPTERS.length) {
          unlockAchievement('01');
        }
      } else {
        save();
      }
    }
  };

  injectGlobalUI();
  injectMechanics();
  renderAllMechanics();
  renderHUD();
  renderControl();
})();
