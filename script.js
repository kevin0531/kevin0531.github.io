// ---------------------------------------------------------------------------
// Google 表單背景送出設定（完全不公開作者信箱）
// 表單名稱：小凱的 Vibe Coding 好主意信箱
// ---------------------------------------------------------------------------
const GOOGLE_FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLSe5E5j9mW0DPhihaKrdmXcr6aEk2EMwaduSEGDUat71N0pM_g/formResponse';

const GOOGLE_FORM_FIELDS = {
  name: 'entry.885149167',
  reply: 'entry.627940452',
  message: 'entry.1422446131',
};

const filterButtons = document.querySelectorAll('.filter-btn');
const platformItems = document.querySelectorAll('.platform-item');
const platformsSection = document.getElementById('platforms');
const toolsSection = document.getElementById('tools');
const labSection = document.getElementById('lab');
const filterStatus = document.getElementById('filter-status');

const CATEGORY_LABELS = {
  all: '全部',
  party: '聚會互動',
  utility: '本機影像',
  tools: '輔助小工具',
  lab: '實驗記錄',
};

let activeFilter = 'all';

function applyFilter(category) {
  activeFilter = category;
  let visibleCount = 0;

  const showPlatforms = category === 'all' || category === 'party' || category === 'utility';
  const showTools = category === 'all' || category === 'tools';
  const showLab = category === 'all' || category === 'lab';

  if (platformsSection) platformsSection.hidden = !showPlatforms;
  if (toolsSection) toolsSection.hidden = !showTools;
  if (labSection) labSection.hidden = !showLab;

  platformItems.forEach((item) => {
    const matches = showPlatforms && (category === 'all' || item.dataset.category === category);
    item.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  if (showTools) visibleCount += document.querySelectorAll('#tools .tool-item').length;
  if (showLab) visibleCount += document.querySelectorAll('#lab .lab-card').length;

  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === category;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (filterStatus) {
    const label = CATEGORY_LABELS[category] ?? '全部';
    filterStatus.textContent = `目前顯示「${label}」分類，共 ${visibleCount} 個作品。`;
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    applyFilter(btn.dataset.filter || 'all');
  });
});

// Highlight current section link in header navigation & unhide target if filtered out
const navLinks = document.querySelectorAll('.nav-list a[href^="#"]');
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const targetId = link.getAttribute('href');
    const targetEl = targetId ? document.querySelector(targetId) : null;
    if (targetEl && targetEl.hidden && activeFilter !== 'all') {
      applyFilter('all');
    }
  });
});

const observedSections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && observedSections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('is-current', link.getAttribute('href') === id);
        });
      });
    },
    { rootMargin: '-25% 0px -60% 0px' }
  );

  observedSections.forEach((section) => observer.observe(section));
}

// Idea submission form -> Google Forms (email stays 100% private)
const ideaForm = document.getElementById('idea-form');
const ideaSubmit = document.getElementById('idea-submit');
const ideaStatus = document.getElementById('form-status');
const ideaName = document.getElementById('idea-name');
const ideaReply = document.getElementById('idea-reply');
const ideaMessage = document.getElementById('idea-message');

function setFormStatus(text, stateClass = '') {
  if (!ideaStatus) return;
  ideaStatus.textContent = text;
  ideaStatus.className = stateClass ? `form-status ${stateClass}` : 'form-status';
}

if (ideaForm) {
  ideaForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const messageValue = ideaMessage ? ideaMessage.value.trim() : '';
    if (!messageValue) {
      setFormStatus('請先寫下你想分享的好主意再送出。', 'is-error');
      ideaMessage?.focus();
      return;
    }

    const honeypot = ideaForm.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value) {
      return;
    }

    const payload = new URLSearchParams();
    payload.append(GOOGLE_FORM_FIELDS.name, ideaName ? ideaName.value.trim() : '');
    payload.append(GOOGLE_FORM_FIELDS.reply, ideaReply ? ideaReply.value.trim() : '');
    payload.append(GOOGLE_FORM_FIELDS.message, messageValue);

    if (ideaSubmit) ideaSubmit.disabled = true;
    setFormStatus('正在送出你的好主意…');

    try {
      await fetch(GOOGLE_FORM_ACTION, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: payload.toString(),
      });

      ideaForm.reset();
      setFormStatus('已送出你的好主意，謝謝分享！', 'is-success');
    } catch {
      setFormStatus('網路連線不穩定，請稍後再試，或點左側連結直接開啟 Google 表單填寫。', 'is-error');
    } finally {
      if (ideaSubmit) ideaSubmit.disabled = false;
    }
  });
}
