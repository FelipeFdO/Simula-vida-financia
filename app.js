(() => {
  'use strict';

  const MONTHS_PT = [
    'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
    'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
  ];

  const PROFILES = {
    teen: {
      label: 'Adolescente / Jovem',
      startCash: 150,
      startInvested: 100,
      baseIncome: 200,
      fixedExpense: 90,
      leisureMax: 300,
      leisureDefault: 60,
      extrasMax: 250,
      extrasDefault: 40,
      saveMax: 500,
      saveDefault: 40,
      step: 10,
      goals: [
        { id: 'phone', name: 'Celular Novo', target: 1800, desc: 'Juntar R$ 1.800,00 para trocar de aparelho à vista.' },
        { id: 'course', name: 'Curso de Inglês / Programação', target: 1200, desc: 'Investir R$ 1.200,00 no seu futuro.' },
        { id: 'reserve', name: 'Reserva de Emergência', target: 1000, desc: 'Ter R$ 1.000,00 guardados para qualquer imprevisto.' }
      ],
      workOptions: [
        { id: 'normal', label: 'Rotina normal (apenas mesada)', incomeDelta: 0, wellbeingDelta: 2, minMonth: 1, hint: 'Mantém tempo livre para estudar e descansar.' },
        { id: 'bico', label: 'Bicos no fim de semana (+R$ 120)', incomeDelta: 120, wellbeingDelta: -4, minMonth: 1, hint: 'Passear com cães ou ajudar vizinhos. Renda extra com um pouco de cansaço.' },
        { id: 'doces', label: 'Vender doces / artesanato (+R$ 130 líq.)', incomeDelta: 130, wellbeingDelta: -5, minMonth: 1, hint: 'Exige organização na semana, mas dá bom retorno.' },
        { id: 'aprendiz', label: 'Jovem Aprendiz (+R$ 450)', incomeDelta: 450, wellbeingDelta: -6, minMonth: 4, hint: 'Disponível a partir do Mês 4! Ótima renda fixa.' }
      ]
    },
    young_adult: {
      label: 'Jovem Adulto (1º Emprego)',
      startCash: 400,
      startInvested: 300,
      baseIncome: 1650,
      fixedExpense: 1150,
      leisureMax: 600,
      leisureDefault: 160,
      extrasMax: 500,
      extrasDefault: 120,
      saveMax: 1200,
      saveDefault: 160,
      step: 20,
      goals: [
        { id: 'reserve', name: 'Reserva de Emergência', target: 3000, desc: 'Garantir R$ 3.000,00 para cobrir imprevistos sem dívidas.' },
        { id: 'notebook', name: 'Notebook para Trabalho/Estudos', target: 2800, desc: 'Comprar um notebook de R$ 2.800,00 à vista.' },
        { id: 'moto', name: 'Entrada de Moto / Viagem', target: 4000, desc: 'Alcançar R$ 4.000,00 para um grande plano pessoal.' }
      ],
      workOptions: [
        { id: 'normal', label: 'Jornada normal de trabalho', incomeDelta: 0, wellbeingDelta: 2, minMonth: 1, hint: 'Equilíbrio saudável entre trabalho e descanso.' },
        { id: 'extra', label: 'Horas extras / Freelance (+R$ 320)', incomeDelta: 320, wellbeingDelta: -6, minMonth: 1, hint: 'Aumenta a renda do mês, mas reduz seu tempo livre.' },
        { id: 'curso', label: 'Curso de qualificação (-R$ 150)', incomeDelta: -150, wellbeingDelta: -3, minMonth: 1, hint: 'Complete 3 meses de curso para ganhar um aumento permanente de +R$ 300/mês!' }
      ]
    }
  };

  const EVENTS_BY_PROFILE = {
    teen: [
      {
        title: 'Tela do celular trincou!',
        desc: 'Você deixou o celular cair na saída da escola e precisa decidir o que fazer.',
        badge: 'Imprevisto',
        badgeClass: 'badge-warning',
        choices: [
          { label: 'Consertar à vista (-R$ 200)', cashDelta: -200, debtDelta: 0, wellbeingDelta: 0 },
          { label: 'Parcelar fiado (+R$ 230 de dívida)', cashDelta: 0, debtDelta: 230, wellbeingDelta: -2 }
        ]
      },
      {
        title: 'Passeio / Show com a turma',
        desc: 'Seus amigos chamaram você para um passeio muito legal neste fim de semana.',
        badge: 'Escolha Social',
        badgeClass: 'badge-primary',
        choices: [
          { label: 'Ir e aproveitar (-R$ 110, Bem-estar +10%)', cashDelta: -110, debtDelta: 0, wellbeingDelta: 10 },
          { label: 'Ficar em casa e economizar (R$ 0)', cashDelta: 0, debtDelta: 0, wellbeingDelta: -4 }
        ]
      },
      {
        title: 'Aniversário chegando!',
        desc: 'Seus familiares resolveram te dar um dinheiro de presente para ajudar nos seus planos.',
        badge: 'Boa Notícia',
        badgeClass: 'badge-success',
        choices: [
          { label: 'Receber +R$ 150,00', cashDelta: 150, debtDelta: 0, wellbeingDelta: 6 }
        ]
      },
      {
        title: 'Tênis rasgou no meio da semana',
        desc: 'Não dá para ir à escola assim. Você precisou comprar um tênis simples.',
        badge: 'Gasto Inesperado',
        badgeClass: 'badge-danger',
        choices: [
          { label: 'Comprar à vista (-R$ 140)', cashDelta: -140, debtDelta: 0, wellbeingDelta: 0 }
        ]
      },
      {
        title: 'Desapego que deu certo!',
        desc: 'Você vendeu jogos e roupas que não usava mais em um brechó online.',
        badge: 'Renda Extra',
        badgeClass: 'badge-success',
        choices: [
          { label: 'Receber +R$ 90,00', cashDelta: 90, debtDelta: 0, wellbeingDelta: 3 }
        ]
      }
    ],
    young_adult: [
      {
        title: 'Conta de luz e água veio mais alta',
        desc: 'Com o calor e mudanças na tarifa, as contas da casa subiram neste mês.',
        badge: 'Imprevisto',
        badgeClass: 'badge-warning',
        choices: [
          { label: 'Pagar diferença à vista (-R$ 180)', cashDelta: -180, debtDelta: 0, wellbeingDelta: -2 },
          { label: 'Deixar atrasar (+R$ 200 de dívida)', cashDelta: 0, debtDelta: 200, wellbeingDelta: -4 }
        ]
      },
      {
        title: 'Problema no transporte / bicicleta',
        desc: 'Você precisou fazer um reparo urgente para continuar indo trabalhar.',
        badge: 'Gasto Inesperado',
        badgeClass: 'badge-danger',
        choices: [
          { label: 'Pagar conserto (-R$ 260)', cashDelta: -260, debtDelta: 0, wellbeingDelta: -2 }
        ]
      },
      {
        title: 'Viagem curta no feriado',
        desc: 'Seus amigos organizaram um bate-volta no feriado prolongado.',
        badge: 'Escolha Social',
        badgeClass: 'badge-primary',
        choices: [
          { label: 'Ir viajar (-R$ 280, Bem-estar +12%)', cashDelta: -280, debtDelta: 0, wellbeingDelta: 12 },
          { label: 'Recusar e focar nas metas (R$ 0)', cashDelta: 0, debtDelta: 0, wellbeingDelta: -4 }
        ]
      },
      {
        title: 'Bônus por bom desempenho!',
        desc: 'Seu chefe reconheceu sua dedicação nas entregas do mês.',
        badge: 'Boa Notícia',
        badgeClass: 'badge-success',
        choices: [
          { label: 'Receber bônus (+R$ 300)', cashDelta: 300, debtDelta: 0, wellbeingDelta: 6 }
        ]
      },
      {
        title: 'Consulta médica / Remédios',
        desc: 'Uma gripe forte exigiu consulta e medicamentos fora do orçamento.',
        badge: 'Saúde',
        badgeClass: 'badge-danger',
        choices: [
          { label: 'Pagar farmácia (-R$ 190)', cashDelta: -190, debtDelta: 0, wellbeingDelta: -4 }
        ]
      }
    ]
  };

  // Cole aqui a URL do seu Google Apps Script se quiser deixar fixo para todos os alunos:
  const DEFAULT_GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwPp_tsqA4FjTmxFu-35SBwbT410A5KVxkU2t-5wAVlXhcPnn7iE6HLxeY6MtZKKZtxKA/exec';
  const SHEET_STORAGE_KEY = 'simulador_financeiro_sheet_url';

  // Estado global da simulação
  let state = null;

  // Elementos DOM
  const setupScreen = document.getElementById('setup-screen');
  const simScreen = document.getElementById('sim-screen');
  const headerStatus = document.getElementById('header-status');
  const setupForm = document.getElementById('setup-form');
  const goalOptionsContainer = document.getElementById('goal-options');
  const monthForm = document.getElementById('month-form');

  const workSelect = document.getElementById('work-choice');
  const workHint = document.getElementById('work-hint');
  const leisureRange = document.getElementById('leisure-range');
  const extrasRange = document.getElementById('extras-range');
  const saveRange = document.getElementById('save-range');
  const repayRange = document.getElementById('repay-range');
  const debtRepayGroup = document.getElementById('debt-repay-group');

  const eventDialog = document.getElementById('event-dialog');
  const summaryDialog = document.getElementById('summary-dialog');

  const avSkin = document.getElementById('av-skin');
  const avHair = document.getElementById('av-hair');
  const avHairColor = document.getElementById('av-hair-color');
  const avShirt = document.getElementById('av-shirt');
  const avAccessory = document.getElementById('av-accessory');
  const avatarPreview = document.getElementById('avatar-preview');
  const headerAvatar = document.getElementById('header-avatar');

  function getAvatarConfig() {
    return {
      skin: avSkin.value,
      hair: avHair.value,
      hairColor: avHairColor.value,
      shirt: avShirt.value,
      accessory: avAccessory.value
    };
  }

  function buildAvatarSvg(cfg) {
    let hairSvg = '';
    if (cfg.hair === 'short') {
      hairSvg = `<path d="M32 48 C32 22, 88 22, 88 48 C80 34, 40 34, 32 48 Z" fill="${cfg.hairColor}" />`;
    } else if (cfg.hair === 'curly') {
      hairSvg = `
        <circle cx="40" cy="34" r="12" fill="${cfg.hairColor}" />
        <circle cx="60" cy="28" r="14" fill="${cfg.hairColor}" />
        <circle cx="80" cy="34" r="12" fill="${cfg.hairColor}" />
        <circle cx="32" cy="46" r="10" fill="${cfg.hairColor}" />
        <circle cx="88" cy="46" r="10" fill="${cfg.hairColor}" />
      `;
    } else if (cfg.hair === 'long') {
      hairSvg = `
        <path d="M28 48 C28 20, 92 20, 92 48 L95 88 L82 88 L82 52 C72 36, 48 36, 38 52 L38 88 L25 88 Z" fill="${cfg.hairColor}" />
      `;
    } else if (cfg.hair === 'spiky') {
      hairSvg = `
        <path d="M33 48 C33 24, 87 24, 87 48 L84 40 L78 18 L68 32 L60 13 L52 32 L42 18 L36 40 Z" fill="${cfg.hairColor}" />
        <polygon points="34,46 42,18 52,32 60,13 68,32 78,18 86,46 74,36 60,34 46,36" fill="${cfg.hairColor}" />
      `;
    }

    let accessorySvg = '';
    if (cfg.accessory === 'glasses') {
      accessorySvg = `
        <rect x="40" y="48" width="16" height="12" rx="3" fill="none" stroke="#0f172a" stroke-width="2.5" />
        <rect x="64" y="48" width="16" height="12" rx="3" fill="none" stroke="#0f172a" stroke-width="2.5" />
        <line x1="56" y1="54" x2="64" y2="54" stroke="#0f172a" stroke-width="2.5" />
      `;
    } else if (cfg.accessory === 'cap') {
      accessorySvg = `
        <path d="M31 42 C33 22, 87 22, 89 42 Z" fill="#dc2626" />
        <rect x="30" y="38" width="66" height="6" rx="3" fill="#991b1b" />
      `;
    } else if (cfg.accessory === 'headphones') {
      accessorySvg = `
        <path d="M30 56 C30 24, 90 24, 90 56" fill="none" stroke="#0f172a" stroke-width="4.5" />
        <rect x="24" y="48" width="9" height="18" rx="4" fill="#334155" />
        <rect x="87" y="48" width="9" height="18" rx="4" fill="#334155" />
      `;
    }

    return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <!-- Corpo / Camisa -->
        <path d="M20 120 C20 82, 100 82, 100 120 Z" fill="${cfg.shirt}" />
        <!-- Pescoço -->
        <rect x="52" y="74" width="16" height="24" rx="4" fill="${cfg.skin}" />
        <!-- Rosto -->
        <circle cx="60" cy="54" r="26" fill="${cfg.skin}" />
        <!-- Cabelo -->
        ${hairSvg}
        <!-- Olhos -->
        <circle cx="49" cy="54" r="3" fill="#0f172a" />
        <circle cx="71" cy="54" r="3" fill="#0f172a" />
        <!-- Sorriso -->
        <path d="M50 65 Q60 73 70 65" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
        <!-- Acessório -->
        ${accessorySvg}
      </svg>
    `;
  }

  function updateAvatarPreview() {
    avatarPreview.innerHTML = buildAvatarSvg(getAvatarConfig());
  }

  [avSkin, avHair, avHairColor, avShirt, avAccessory].forEach((sel) => {
    sel.addEventListener('change', updateAvatarPreview);
  });

  document.getElementById('btn-random-avatar').addEventListener('click', () => {
    [avSkin, avHair, avHairColor, avShirt, avAccessory].forEach((sel) => {
      sel.selectedIndex = Math.floor(Math.random() * sel.options.length);
    });
    updateAvatarPreview();
  });

  updateAvatarPreview();

  const fmt = (value) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

  function updateRangeProgressVar(input) {
    if (!CSS.supports('accent-color', 'auto')) {
      const min = Number(input.min) || 0;
      const max = Number(input.max) || 100;
      const pct = ((Number(input.value) - min) / (max - min)) * 100;
      input.style.setProperty('--progress', `${pct}%`);
    }
  }

  function renderGoalOptions(profileKey) {
    const profile = PROFILES[profileKey];
    goalOptionsContainer.innerHTML = profile.goals
      .map(
        (g, idx) => `
      <label class="goal-option">
        <input type="radio" name="goalId" value="${g.id}" ${idx === 0 ? 'checked' : ''}>
        <strong>${g.name} (${fmt(g.target)})</strong>
        <span>${g.desc}</span>
      </label>`
      )
      .join('');
  }

  // Atualiza metas ao trocar de perfil na tela inicial
  setupForm.querySelectorAll('input[name="profile"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      renderGoalOptions(e.target.value);
    });
  });

  renderGoalOptions('teen');

  function initSimulation(studentName, duration, profileKey, goalId) {
    const profile = PROFILES[profileKey];
    const goal = profile.goals.find((g) => g.id === goalId) || profile.goals[0];

    state = {
      studentName: studentName.trim() || 'Estudante',
      totalMonths: Number(duration),
      currentMonth: 1,
      profileKey,
      profile,
      baseIncome: profile.baseIncome,
      fixedExpense: profile.fixedExpense,
      cash: profile.startCash,
      invested: profile.startInvested,
      debt: 0,
      wellbeing: 80,
      goal: { ...goal, achieved: false },
      courseMonths: 0,
      monthsSinceEvent: 0,
      totals: {
        income: 0,
        fixed: 0,
        leisureExtras: 0,
        unexpectedNet: 0,
        interestPaid: 0,
        saved: 0,
        yieldEarned: 0
      },
      history: [
        {
          month: 0,
          label: 'Início',
          income: 0,
          fixed: 0,
          leisureExtras: 0,
          eventNet: 0,
          saved: profile.startInvested,
          cashEnd: profile.startCash,
          investedEnd: profile.startInvested,
          debtEnd: 0,
          netWorth: profile.startCash + profile.startInvested
        }
      ],
      finished: false
    };

    // Configurar sliders de acordo com o perfil
    leisureRange.max = profile.leisureMax;
    leisureRange.step = profile.step;
    leisureRange.value = profile.leisureDefault;

    extrasRange.max = profile.extrasMax;
    extrasRange.step = profile.step;
    extrasRange.value = profile.extrasDefault;

    saveRange.max = profile.saveMax;
    saveRange.step = profile.step;
    saveRange.value = profile.saveDefault;

    repayRange.step = profile.step;
    repayRange.value = 0;

    setupScreen.hidden = true;
    simScreen.hidden = false;
    headerStatus.hidden = false;

    document.getElementById('badge-student').textContent = state.studentName;
    document.getElementById('badge-profile').textContent = profile.label;
    headerAvatar.innerHTML = buildAvatarSvg(getAvatarConfig());

    renderAll();
  }

  function getMonthLabel(monthNum) {
    const year = Math.floor((monthNum - 1) / 12) + 1;
    const mName = MONTHS_PT[(monthNum - 1) % 12];
    return `Ano ${year} • ${mName}`;
  }

  function populateWorkOptions() {
    const prevValue = workSelect.value;
    const options = state.profile.workOptions.filter(
      (opt) => state.currentMonth >= opt.minMonth
    );

    workSelect.innerHTML = options
      .map((opt) => `<option value="${opt.id}">${opt.label}</option>`)
      .join('');

    if (options.some((o) => o.id === prevValue)) {
      workSelect.value = prevValue;
    }

    const selected = options.find((o) => o.id === workSelect.value) || options[0];
    workHint.textContent = selected ? selected.hint : '';
  }

  function getSelectedWorkOption() {
    return (
      state.profile.workOptions.find((o) => o.id === workSelect.value) ||
      state.profile.workOptions[0]
    );
  }

  function updatePreview() {
    if (!state) return;

    const work = getSelectedWorkOption();
    workHint.textContent = work.hint;

    const leisure = Number(leisureRange.value);
    const extras = Number(extrasRange.value);
    const save = Number(saveRange.value);
    const repay = state.debt > 0 ? Number(repayRange.value) : 0;

    document.getElementById('leisure-val-label').textContent = fmt(leisure);
    document.getElementById('extras-val-label').textContent = fmt(extras);
    document.getElementById('save-val-label').textContent = fmt(save);
    document.getElementById('repay-val-label').textContent = fmt(repay);

    [leisureRange, extrasRange, saveRange, repayRange].forEach(updateRangeProgressVar);

    const monthIn = state.baseIncome + work.incomeDelta;
    const monthOut = state.fixedExpense + leisure + extras + save + repay;
    const netCashFlow = monthIn - monthOut;
    const estimatedCash = state.cash + netCashFlow;

    const badge = document.getElementById('month-preview-badge');
    badge.textContent = `Fluxo: ${netCashFlow >= 0 ? '+' : ''}${fmt(netCashFlow)}`;
    badge.className = `badge ${netCashFlow >= 0 ? 'badge-success' : 'badge-danger'}`;

    const endCashEl = document.getElementById('preview-end-cash');
    endCashEl.textContent = fmt(estimatedCash);
    endCashEl.className = estimatedCash >= 0 ? 'text-success' : 'text-danger';

    const warnEl = document.getElementById('preview-warning');
    if (estimatedCash < 0) {
      warnEl.hidden = false;
      warnEl.textContent =
        'Atenção: seus gastos estão maiores que o dinheiro em conta. Se fechar negativo, vai virar dívida com juros!';
    } else if (leisure === 0 && extras === 0) {
      warnEl.hidden = false;
      warnEl.textContent =
        'Dica: cortar 100% do lazer reduz seu bem-estar. Tente equilibrar!';
    } else {
      warnEl.hidden = true;
    }
  }

  function renderKPIs() {
    const m = Math.min(state.currentMonth, state.totalMonths);
    const pct = Math.round(((state.finished ? state.totalMonths : m - 1) / state.totalMonths) * 100);

    document.getElementById('badge-time').textContent = state.finished
      ? `Concluído (${state.totalMonths} meses)`
      : `Mês ${m} de ${state.totalMonths}`;
    document.getElementById('timeline-label').textContent = state.finished
      ? `Simulação finalizada • ${state.totalMonths} meses`
      : `${getMonthLabel(m)} (Mês ${m} de ${state.totalMonths})`;
    document.getElementById('timeline-pct').textContent = `${pct}%`;

    const progressEl = document.getElementById('timeline-progress');
    progressEl.max = state.totalMonths;
    progressEl.value = state.finished ? state.totalMonths : m - 1;

    const cashEl = document.getElementById('kpi-cash');
    cashEl.textContent = fmt(state.cash);
    cashEl.className = `kpi-value ${state.cash < 50 ? 'text-warning' : ''}`;

    document.getElementById('kpi-invested').textContent = fmt(state.invested);
    document.getElementById('kpi-invested-note').textContent =
      `Rendimentos acumulados: ${fmt(state.totals.yieldEarned)}`;

    const debtEl = document.getElementById('kpi-debt');
    debtEl.textContent = fmt(state.debt);
    debtEl.className = `kpi-value ${state.debt > 0 ? 'text-danger' : ''}`;
    document.getElementById('kpi-debt-note').textContent =
      state.debt > 0
        ? 'Cobra 8% de juros ao mês!'
        : 'Sem dívidas no momento';

    document.getElementById('kpi-wellbeing').textContent = `${state.wellbeing}%`;
    document.getElementById('wellbeing-bar').value = state.wellbeing;

    // Objetivo
    document.getElementById('active-goal-name').textContent = state.goal.achieved
      ? `${state.goal.name} (Conquistado! 🏆)`
      : state.goal.name;
    document.getElementById('active-goal-progress-text').textContent =
      `${fmt(state.invested)} / ${fmt(state.goal.target)}`;

    const goalBar = document.getElementById('active-goal-bar');
    goalBar.max = state.goal.target;
    goalBar.value = Math.min(state.invested, state.goal.target);

    const achievedRow = document.getElementById('goal-achieved-row');
    achievedRow.hidden = !( !state.goal.achieved && state.invested >= state.goal.target );

    // Valores base
    document.getElementById('base-income-val').textContent = fmt(state.baseIncome);
    document.getElementById('fixed-expense-val').textContent = fmt(state.fixedExpense);

    // Mostrar opção de pagar dívida se houver dívida
    if (state.debt > 0) {
      debtRepayGroup.hidden = false;
      repayRange.max = Math.ceil(state.debt / state.profile.step) * state.profile.step;
      repayRange.value = Math.min(Number(repayRange.value), Number(repayRange.max));
    } else {
      debtRepayGroup.hidden = true;
      repayRange.value = 0;
    }

    const nextBtn = document.getElementById('btn-next-month');
    if (state.finished) {
      nextBtn.disabled = true;
      nextBtn.textContent = 'Simulação Concluída';
    } else {
      nextBtn.disabled = false;
      nextBtn.textContent =
        state.currentMonth === state.totalMonths
          ? 'Finalizar Último Mês 🏁'
          : 'Avançar 1 Mês →';
    }
  }

  function renderEvolutionChart() {
    const container = document.getElementById('evolution-chart');
    const data = state.history.map((h) => h.netWorth);
    const width = 520;
    const height = 190;
    const padLeft = 80;
    const padRight = 24;
    const padY = 20;

    const minVal = Math.min(0, ...data);
    const maxVal = Math.max(500, ...data);
    const span = maxVal - minVal || 1;

    const getX = (i) =>
      data.length === 1
        ? padLeft
        : padLeft + (i / (data.length - 1)) * (width - padLeft - padRight);
    const getY = (v) =>
      height - padY - ((v - minVal) / span) * (height - padY * 2);

    const points = data.map((v, i) => `${getX(i).toFixed(1)},${getY(v).toFixed(1)}`).join(' ');
    const zeroY = getY(0).toFixed(1);

    const areaPoints = `${getX(0).toFixed(1)},${zeroY} ${points} ${getX(data.length - 1).toFixed(1)},${zeroY}`;

    const dots = data
      .map(
        (v, i) =>
          `<circle cx="${getX(i).toFixed(1)}" cy="${getY(v).toFixed(1)}" r="3.5" fill="${v >= 0 ? '#2563eb' : '#dc2626'}">
            <title>${state.history[i].label}: ${fmt(v)}</title>
          </circle>`
      )
      .join('');

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" aria-hidden="true">
        <line x1="${padLeft}" y1="${zeroY}" x2="${width - padRight}" y2="${zeroY}" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1" />
        <polygon points="${areaPoints}" fill="rgba(37, 99, 235, 0.12)" />
        <polyline fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${points}" />
        ${dots}
        <text x="${padLeft - 8}" y="${padY + 4}" text-anchor="end" font-size="11" fill="#475569">${fmt(maxVal)}</text>
        <text x="${padLeft - 8}" y="${height - padY}" text-anchor="end" font-size="11" fill="#475569">${fmt(minVal)}</text>
        <text x="${padLeft}" y="${height - 4}" font-size="11" fill="#475569">Início</text>
        <text x="${width - padRight}" y="${height - 4}" text-anchor="end" font-size="11" fill="#475569">Mês ${state.history.length - 1}</text>
      </svg>
    `;
  }

  function renderExpensesChart() {
    const container = document.getElementById('expenses-chart');
    const t = state.totals;
    const items = [
      { label: 'Gastos Fixos (Essenciais)', value: t.fixed, color: '#64748b' },
      { label: 'Lazer, Lanches e Extras', value: t.leisureExtras, color: '#f59e0b' },
      { label: 'Guardado / Investido', value: t.saved, color: '#16a34a' },
      { label: 'Imprevistos pagos', value: Math.max(0, -t.unexpectedNet), color: '#ef4444' },
      { label: 'Juros de Dívidas', value: t.interestPaid, color: '#991b1b' }
    ];

    const total = items.reduce((acc, it) => acc + it.value, 0) || 1;

    container.innerHTML = items
      .map((it) => {
        const pct = Math.round((it.value / total) * 100);
        return `
          <div class="expense-bar-item">
            <div class="expense-bar-header">
              <span>${it.label}</span>
              <span>${fmt(it.value)} (${pct}%)</span>
            </div>
            <div class="expense-bar-track">
              <div class="expense-bar-fill" style="width: ${pct}%; background: ${it.color};"></div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderTips() {
    const list = document.getElementById('tips-list');
    const tips = [];

    if (state.history.length <= 1) {
      tips.push('Ajuste os controles ao lado e clique em <strong>Avançar 1 Mês</strong> para começar.');
      tips.push('Tente guardar pelo menos <strong>10% a 20%</strong> da sua renda todo mês para criar sua reserva.');
    } else {
      const saveRate = state.totals.income > 0
        ? Math.round((state.totals.saved / state.totals.income) * 100)
        : 0;

      if (state.debt > 0) {
        tips.push(`🚨 Você está com <strong>${fmt(state.debt)}</strong> em dívidas. Dívidas crescem 8% ao mês — priorize quitá-las antes de gastar com extras!`);
      } else {
        tips.push('✅ Parabéns por manter suas <strong>dívidas zeradas</strong>!');
      }

      if (saveRate < 10) {
        tips.push(`📉 Você guardou apenas <strong>${saveRate}%</strong> do que ganhou até agora. Reduzir um pouco os extras pode acelerar muito seu objetivo.`);
      } else if (saveRate >= 20) {
        tips.push(`🌟 Excelente! Você está guardando <strong>${saveRate}%</strong> da sua renda — acima da meta recomendada de 20%.`);
      } else {
        tips.push(`👍 Boa taxa de poupança: <strong>${saveRate}%</strong> da sua renda está sendo guardada.`);
      }

      if (state.wellbeing < 45) {
        tips.push('😓 Seu <strong>bem-estar</strong> está baixo! Trabalhar demais ou cortar todo o lazer pode causar cansaço e imprevistos.');
      }

      if (state.invested >= state.fixedExpense * 3) {
        tips.push('🛡️ Sua reserva já cobre pelo menos <strong>3 meses</strong> dos seus gastos fixos. Isso traz muita segurança!');
      }
    }

    list.innerHTML = tips.map((t) => `<li>${t}</li>`).join('');
  }

  function renderStatement() {
    const tbody = document.getElementById('statement-body');
    const rows = state.history
      .slice(1)
      .reverse()
      .map(
        (h) => `
      <tr>
        <th>${h.label}</th>
        <td class="text-success">+${fmt(h.income)}</td>
        <td>-${fmt(h.fixed)}</td>
        <td>-${fmt(h.leisureExtras)}</td>
        <td class="${h.eventNet < 0 ? 'text-danger' : h.eventNet > 0 ? 'text-success' : ''}">
          ${h.eventNet === 0 ? '—' : (h.eventNet > 0 ? '+' : '') + fmt(h.eventNet)}
        </td>
        <td class="text-success">${fmt(h.saved)}</td>
        <td><strong>${fmt(h.cashEnd)}</strong></td>
      </tr>`
      )
      .join('');

    tbody.innerHTML =
      rows ||
      '<tr><td colspan="7">Nenhum mês simulado ainda.</td></tr>';
  }

  function renderAll() {
    populateWorkOptions();
    renderKPIs();
    updatePreview();
    renderEvolutionChart();
    renderExpensesChart();
    renderTips();
    renderStatement();
  }

  function maybeTriggerEvent() {
    return new Promise((resolve) => {
      const stressChance = state.wellbeing < 35 ? 0.65 : 0.42;
      const shouldTrigger =
        state.monthsSinceEvent >= 3 || Math.random() < stressChance;

      if (!shouldTrigger) {
        state.monthsSinceEvent += 1;
        resolve({ cashDelta: 0, debtDelta: 0, wellbeingDelta: 0 });
        return;
      }

      state.monthsSinceEvent = 0;
      const pool = EVENTS_BY_PROFILE[state.profileKey];
      const event = pool[Math.floor(Math.random() * pool.length)];

      document.getElementById('event-badge').textContent = event.badge;
      document.getElementById('event-badge').className = `badge ${event.badgeClass}`;
      document.getElementById('event-dialog-title').textContent = event.title;
      document.getElementById('event-dialog-desc').textContent = event.desc;

      const impactBox = document.getElementById('event-impact-box');
      impactBox.textContent = `Saldo atual em conta antes da decisão: ${fmt(state.cash)}`;

      const actionsForm = document.getElementById('event-dialog-actions');
      actionsForm.innerHTML = event.choices
        .map(
          (c, idx) =>
            `<button type="submit" value="${idx}" class="btn ${idx === 0 ? 'btn-primary' : 'btn-ghost'}" ${idx === 0 ? 'autofocus' : ''}>${c.label}</button>`
        )
        .join('');

      const onClose = () => {
        const chosenIdx = Number(eventDialog.returnValue);
        eventDialog.returnValue = '';
        const choice = event.choices[chosenIdx] || event.choices[0];
        resolve(choice);
      };

      eventDialog.addEventListener('close', onClose, { once: true });
      eventDialog.showModal();
    });
  }

  function showFinalSummary() {
    const last = state.history[state.history.length - 1];
    const saveRate = state.totals.income > 0
      ? Math.round((state.totals.saved / state.totals.income) * 100)
      : 0;

    let grade = 'Em Evolução 🌱';
    if (state.debt === 0 && saveRate >= 18 && state.wellbeing >= 50) {
      grade = 'Mestre das Finanças 🏆';
    } else if (state.debt === 0 && saveRate >= 10) {
      grade = 'Planejador Equilibrado 👍';
    } else if (state.debt > 0) {
      grade = 'Alerta de Endividamento ⚠️';
    }

    document.getElementById('summary-content').innerHTML = `
      <p><strong>${state.studentName}</strong>, você completou <strong>${state.totalMonths} meses</strong> no perfil <em>${state.profile.label}</em>!</p>
      <p>Classificação final: <span class="badge badge-primary">${grade}</span></p>
      <div class="summary-stat-grid">
        <div class="summary-stat">
          <span>Patrimônio Final</span>
          <strong>${fmt(last.netWorth)}</strong>
        </div>
        <div class="summary-stat">
          <span>Total Investido</span>
          <strong class="text-success">${fmt(state.invested)}</strong>
        </div>
        <div class="summary-stat">
          <span>Rendimentos Ganhos</span>
          <strong class="text-success">+${fmt(state.totals.yieldEarned)}</strong>
        </div>
        <div class="summary-stat">
          <span>Juros Pagos em Dívidas</span>
          <strong class="text-danger">${fmt(state.totals.interestPaid)}</strong>
        </div>
      </div>
      <p>Você guardou <strong>${saveRate}%</strong> de tudo o que ganhou e terminou com <strong>${state.wellbeing}%</strong> de bem-estar.</p>
    `;

    summaryDialog.addEventListener(
      'close',
      () => {
        const val = summaryDialog.returnValue;
        summaryDialog.returnValue = '';
        if (val === 'restart') {
          resetToSetup();
        }
      },
      { once: true }
    );
    summaryDialog.showModal();
  }

  async function processMonth() {
    if (!state || state.finished) return;

    const work = getSelectedWorkOption();
    const leisure = Number(leisureRange.value);
    const extras = Number(extrasRange.value);
    const save = Number(saveRange.value);
    const repay = state.debt > 0 ? Math.min(state.debt, Number(repayRange.value)) : 0;
    const investType = monthForm.querySelector('input[name="investType"]:checked').value;
    const monthlyRate = investType === 'tesouro' ? 0.0085 : 0.005;

    // 1. Curso de qualificação (Jovem Adulto)
    if (work.id === 'curso') {
      state.courseMonths += 1;
      if (state.courseMonths === 3) {
        state.baseIncome += 300;
      }
    }

    // 2. Fluxo base do mês
    const income = state.baseIncome + Math.max(0, work.incomeDelta);
    const workCost = work.incomeDelta < 0 ? Math.abs(work.incomeDelta) : 0;
    const fixed = state.fixedExpense + workCost;
    const leisureExtras = leisure + extras;

    state.cash += income - fixed - leisureExtras - save - repay;
    state.invested += save;
    state.debt = Math.max(0, state.debt - repay);

    // 3. Bem-estar
    let wbDelta = work.wellbeingDelta;
    if (leisure === 0) wbDelta -= 5;
    else if (leisure >= state.profile.leisureDefault) wbDelta += 3;
    state.wellbeing = clamp(state.wellbeing + wbDelta, 5, 100);

    // 4. Imprevisto
    const eventOutcome = await maybeTriggerEvent();
    state.cash += eventOutcome.cashDelta;
    state.debt += eventOutcome.debtDelta;
    state.wellbeing = clamp(state.wellbeing + eventOutcome.wellbeingDelta, 5, 100);

    // 5. Rendimento dos investimentos
    const yieldMonth = Math.round(state.invested * monthlyRate);
    state.invested += yieldMonth;

    // 6. Se conta ficou negativa, vira dívida; dívida existente cobra 8% de juros
    if (state.cash < 0) {
      state.debt += Math.abs(state.cash);
      state.cash = 0;
    }

    let interestMonth = 0;
    if (state.debt > 0) {
      interestMonth = Math.round(state.debt * 0.08);
      state.debt += interestMonth;
    }

    // 7. Atualizar totais e histórico
    state.totals.income += income + Math.max(0, eventOutcome.cashDelta);
    state.totals.fixed += fixed;
    state.totals.leisureExtras += leisureExtras;
    state.totals.unexpectedNet += eventOutcome.cashDelta - eventOutcome.debtDelta;
    state.totals.interestPaid += interestMonth;
    state.totals.saved += save;
    state.totals.yieldEarned += yieldMonth;

    state.history.push({
      month: state.currentMonth,
      label: getMonthLabel(state.currentMonth),
      income,
      fixed,
      leisureExtras,
      eventNet: eventOutcome.cashDelta - eventOutcome.debtDelta,
      saved: save,
      cashEnd: state.cash,
      investedEnd: state.invested,
      debtEnd: state.debt,
      netWorth: state.cash + state.invested - state.debt
    });

    if (state.currentMonth >= state.totalMonths) {
      state.finished = true;
      renderAll();
      showFinalSummary();
    } else {
      state.currentMonth += 1;
      renderAll();
    }
  }

  function resetToSetup() {
    state = null;
    simScreen.hidden = true;
    headerStatus.hidden = true;
    setupScreen.hidden = false;
  }

  // Event Listeners
  setupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(setupForm);
    initSimulation(
      formData.get('studentName'),
      formData.get('duration'),
      formData.get('profile'),
      formData.get('goalId')
    );
  });

  [workSelect, leisureRange, extrasRange, saveRange, repayRange].forEach((el) => {
    el.addEventListener('input', updatePreview);
  });

  monthForm.addEventListener('submit', (e) => {
    e.preventDefault();
    processMonth();
  });

  document.getElementById('btn-buy-goal').addEventListener('click', () => {
    if (!state || state.goal.achieved || state.invested < state.goal.target) return;
    if (state.goal.id !== 'reserve') {
      state.invested -= state.goal.target;
    }
    state.goal.achieved = true;
    state.wellbeing = clamp(state.wellbeing + 15, 0, 100);
    renderAll();
  });

  document.getElementById('btn-reset').addEventListener('click', resetToSetup);

  function getConfiguredSheetUrl() {
    const params = new URLSearchParams(window.location.search);
    return (
      params.get('sheet') ||
      localStorage.getItem(SHEET_STORAGE_KEY) ||
      DEFAULT_GOOGLE_SCRIPT_URL
    ).trim();
  }

  const sheetUrlInput = document.getElementById('sheet-url-input');
  const submitStatusEl = document.getElementById('submit-status');

  if (sheetUrlInput) {
    sheetUrlInput.value = getConfiguredSheetUrl();
  }

  document.getElementById('btn-save-sheet-url').addEventListener('click', () => {
    const url = sheetUrlInput.value.trim();
    if (!url) {
      localStorage.removeItem(SHEET_STORAGE_KEY);
      submitStatusEl.hidden = false;
      submitStatusEl.className = 'submit-status text-warning';
      submitStatusEl.textContent = 'URL removida.';
      return;
    }
    localStorage.setItem(SHEET_STORAGE_KEY, url);
    submitStatusEl.hidden = false;
    submitStatusEl.className = 'submit-status text-success';
    submitStatusEl.textContent = 'URL da planilha salva neste navegador!';
  });

  document.getElementById('btn-send-sheet').addEventListener('click', async () => {
    if (!state) return;
    const url = getConfiguredSheetUrl();
    if (!url) {
      submitStatusEl.hidden = false;
      submitStatusEl.className = 'submit-status text-danger';
      submitStatusEl.textContent =
        'Nenhuma URL configurada. Peça ao professor para colar o link do Google Apps Script em "Configuração do professor" abaixo.';
      return;
    }

    const last = state.history[state.history.length - 1];
    const saveRate = state.totals.income > 0
      ? Math.round((state.totals.saved / state.totals.income) * 100)
      : 0;

    const payload = {
      dataHora: new Date().toLocaleString('pt-BR'),
      nome: state.studentName,
      turma: document.getElementById('student-class').value.trim() || 'Não informada',
      perfil: state.profile.label,
      duracaoMeses: state.totalMonths,
      patrimonioFinal: last.netWorth,
      totalInvestido: state.invested,
      rendimentos: state.totals.yieldEarned,
      jurosPagos: state.totals.interestPaid,
      taxaPoupancaPct: saveRate,
      bemEstarFinal: state.wellbeing,
      objetivo: state.goal.name,
      objetivoConquistado: state.goal.achieved ? 'Sim' : 'Não'
    };

    submitStatusEl.hidden = false;
    submitStatusEl.className = 'submit-status';
    submitStatusEl.textContent = 'Enviando resultado...';

    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      submitStatusEl.className = 'submit-status text-success';
      submitStatusEl.textContent = '✅ Resultado enviado para a planilha do professor!';
    } catch (err) {
      submitStatusEl.className = 'submit-status text-danger';
      submitStatusEl.textContent = '❌ Não foi possível enviar. Verifique a conexão ou use "Exportar CSV".';
    }
  });

  document.getElementById('btn-export-csv').addEventListener('click', () => {
    if (!state) return;
    const header = 'Mes;Entradas;Fixos;Lazer_Extras;Imprevisto;Guardado;Saldo_Conta;Investido;Divida;Patrimonio\n';
    const lines = state.history
      .slice(1)
      .map(
        (h) =>
          `${h.label};${h.income};${h.fixed};${h.leisureExtras};${h.eventNet};${h.saved};${h.cashEnd};${h.investedEnd};${h.debtEnd};${h.netWorth}`
      )
      .join('\n');

    const blob = new Blob(['\uFEFF' + header + lines], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `simulacao-financeira-${state.studentName.toLowerCase().replace(/\s+/g, '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  });

  // Modal de QR Code
  const qrDialog = document.getElementById('qr-dialog');
  const qrUrlInput = document.getElementById('qr-url-input');
  const qrImage = document.getElementById('qr-image');
  const GITHUB_PAGES_URL = 'https://felipefdo.github.io/Simula-vida-financia/';

  function refreshQrImage() {
    const targetUrl = (qrUrlInput.value || GITHUB_PAGES_URL).trim();
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(targetUrl)}`;
  }

  document.getElementById('btn-open-qr').addEventListener('click', () => {
    const isPublic = window.location.protocol === 'https:' || window.location.protocol === 'http:' && !window.location.hostname.includes('localhost') && window.location.hostname !== '127.0.0.1';
    qrUrlInput.value = isPublic ? window.location.href : GITHUB_PAGES_URL;
    refreshQrImage();
    if (!('commandForElement' in HTMLButtonElement.prototype) && !qrDialog.open) {
      qrDialog.showModal();
    }
  });

  document.getElementById('btn-update-qr').addEventListener('click', refreshQrImage);

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    qrDialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, qrDialog); });
    qrDialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e, qrDialog)) qrDialog.close(); });
  }
})();
