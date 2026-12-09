// ============================================================================
// Configuração Comercial (Edite aqui o WhatsApp da sua equipe de vendas)
// ============================================================================
const COMMERCIAL_WHATSAPP = '5516996192224'; // Formato: DDI + DDD + Número (somente dígitos)

// ============================================================================
// Menu Mobile
// ============================================================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ============================================================================
// Prévia Interativa: Abas
// ============================================================================
const previewTabs = document.querySelectorAll('.preview-tab');
const previewPanels = document.querySelectorAll('.preview-panel');

previewTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    previewTabs.forEach((t) => {
      t.classList.toggle('active', t === tab);
      t.setAttribute('aria-selected', String(t === tab));
    });
    previewPanels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${target}`);
    });
  });
});

// ============================================================================
// Prévia Interativa: Agenda do Dia (ciclo de status ao clicar)
// ============================================================================
const statusFlow = [
  { key: 'agendado', label: 'Agendado' },
  { key: 'confirmado', label: 'Confirmado' },
  { key: 'em_atendimento', label: 'Em atendimento' },
  { key: 'concluido', label: 'Concluído' },
];

const demoAppointments = [
  {
    time: '09:00',
    patient: 'Maria Clara Souza',
    procedure: 'Avaliação e Anamnese Podológica',
    professional: 'Dra. Camila',
    statusIndex: 3,
  },
  {
    time: '10:00',
    patient: 'Roberto Almeida',
    procedure: 'Onicocriptose (Granuloma)',
    professional: 'Dra. Camila',
    statusIndex: 2,
  },
  {
    time: '11:15',
    patient: 'Fernanda Costa',
    procedure: 'Podoprofilaxia Completa',
    professional: 'Dr. Lucas',
    statusIndex: 1,
  },
  {
    time: '14:00',
    patient: 'José Henrique Lima',
    procedure: 'Pé Diabético — Preventivo',
    professional: 'Dra. Camila',
    statusIndex: 0,
  },
];

const agendaTableBody = document.getElementById('agendaTableBody');

function renderAgenda() {
  if (!agendaTableBody) return;
  agendaTableBody.innerHTML = '';

  demoAppointments.forEach((item, idx) => {
    const st = statusFlow[item.statusIndex];
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${item.time}</strong></td>
      <td>${item.patient}</td>
      <td>${item.procedure}</td>
      <td>${item.professional}</td>
      <td>
        <button
          type="button"
          class="status-pill status-${st.key} status-btn"
          data-idx="${idx}"
          title="Clique para avançar o status"
        >
          ${st.label}
        </button>
      </td>
    `;
    agendaTableBody.appendChild(tr);
  });

  agendaTableBody.querySelectorAll('.status-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      demoAppointments[idx].statusIndex =
        (demoAppointments[idx].statusIndex + 1) % statusFlow.length;
      renderAgenda();
    });
  });
}

renderAgenda();

// ============================================================================
// Prévia Interativa: Chips da Anamnese & Mapa Visual dos Pés
// ============================================================================
document.querySelectorAll('.toggle-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('active');
  });
});

const footMarkers = [];
const footMarksLog = document.getElementById('footMarksLog');
const clearFootMarksBtn = document.getElementById('clearFootMarks');

function renderFootMarksLog() {
  if (!footMarksLog) return;
  if (footMarkers.length === 0) {
    footMarksLog.innerHTML =
      '<span class="marks-empty">Clique em qualquer ponto dos pés acima para registrar uma marcação clínica.</span>';
    return;
  }

  footMarksLog.innerHTML = footMarkers
    .map((m) => `<span class="mark-badge">#${m.id} · ${m.foot}</span>`)
    .join('');
}

document.querySelectorAll('.foot-svg').forEach((svg) => {
  svg.addEventListener('click', (event) => {
    const rect = svg.getBoundingClientRect();
    const viewBox = svg.viewBox.baseVal;
    const x = ((event.clientX - rect.left) / rect.width) * viewBox.width;
    const y = ((event.clientY - rect.top) / rect.height) * viewBox.height;

    const id = footMarkers.length + 1;
    const footName = svg.dataset.foot || 'Pé';
    footMarkers.push({ id, foot: footName, x, y });

    const layer = svg.querySelector('.foot-markers-layer');
    if (layer) {
      const ns = 'http://www.w3.org/2000/svg';
      const circle = document.createElementNS(ns, 'circle');
      circle.setAttribute('cx', x.toFixed(1));
      circle.setAttribute('cy', y.toFixed(1));
      circle.setAttribute('r', '7');
      circle.setAttribute('fill', '#e11d48');
      circle.setAttribute('stroke', '#ffffff');
      circle.setAttribute('stroke-width', '2');

      const text = document.createElementNS(ns, 'text');
      text.setAttribute('x', x.toFixed(1));
      text.setAttribute('y', (y + 3).toFixed(1));
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('font-size', '8');
      text.setAttribute('font-weight', '700');
      text.setAttribute('fill', '#ffffff');
      text.textContent = String(id);

      layer.appendChild(circle);
      layer.appendChild(text);
    }

    renderFootMarksLog();
  });
});

if (clearFootMarksBtn) {
  clearFootMarksBtn.addEventListener('click', () => {
    footMarkers.length = 0;
    document.querySelectorAll('.foot-markers-layer').forEach((layer) => {
      layer.innerHTML = '';
    });
    renderFootMarksLog();
  });
}

// ============================================================================
// Prévia Interativa: Troca de Paleta da Clínica
// ============================================================================
const previewFrame = document.getElementById('previewFrame');
const themeDots = document.querySelectorAll('.theme-dot');

themeDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const theme = dot.dataset.theme;
    themeDots.forEach((d) => d.classList.toggle('active', d === dot));
    if (previewFrame) {
      if (theme === 'teal') {
        previewFrame.removeAttribute('data-theme');
      } else {
        previewFrame.setAttribute('data-theme', theme);
      }
    }
  });
});

// ============================================================================
// FAQ Acordeão
// ============================================================================
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    if (!item) return;
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});

// ============================================================================
// Modal de Contato Comercial
// ============================================================================
const contactModal = document.getElementById('contactModal');
const closeContactModal = document.getElementById('closeContactModal');
const contactForm = document.getElementById('contactForm');
const leadClinic = document.getElementById('leadClinic');
const leadPhone = document.getElementById('leadPhone');
const leadPlan = document.getElementById('leadPlan');
const copyLeadMsgBtn = document.getElementById('copyLeadMsg');
const formFeedback = document.getElementById('formFeedback');

function openModal(planValue) {
  if (!contactModal) return;
  if (planValue && leadPlan) {
    leadPlan.value = planValue;
  }
  contactModal.classList.add('open');
  contactModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  if (!contactModal) return;
  contactModal.classList.remove('open');
  contactModal.setAttribute('aria-hidden', 'true');
  if (formFeedback) formFeedback.textContent = '';
}

document.querySelectorAll('.open-contact-modal').forEach((btn) => {
  btn.addEventListener('click', () => {
    openModal(btn.dataset.plan || '');
  });
});

if (closeContactModal) {
  closeContactModal.addEventListener('click', closeModal);
}

if (contactModal) {
  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) closeModal();
  });
}

function buildLeadMessage() {
  const clinic = (leadClinic?.value || '').trim() || 'Minha Clínica';
  const phone = (leadPhone?.value || '').trim() || 'Não informado';
  const plan = leadPlan?.value || 'PodoClínica';
  return `Olá! Tenho interesse no *PodoClínica*.\nClínica/Profissional: ${clinic}\nWhatsApp: ${phone}\nInteresse: ${plan}`;
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = encodeURIComponent(buildLeadMessage());
    const url = `https://wa.me/${COMMERCIAL_WHATSAPP}?text=${message}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    if (formFeedback) {
      formFeedback.textContent = 'Abrindo WhatsApp com a sua solicitação...';
    }
  });
}

if (copyLeadMsgBtn) {
  copyLeadMsgBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(buildLeadMessage());
      if (formFeedback) {
        formFeedback.textContent = 'Mensagem copiada para a área de transferência!';
      }
    } catch {
      if (formFeedback) {
        formFeedback.textContent = 'Não foi possível copiar automaticamente.';
      }
    }
  });
}
