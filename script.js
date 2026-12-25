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

const SUBMIT_COOLDOWN_MS = 5000;

// Highlight current section link in header navigation
const navLinks = document.querySelectorAll('.nav-list a[href^="#"]');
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

let lastSubmitTime = 0;

function setFormStatus(text, stateClass = '') {
  if (!ideaStatus) return;
  ideaStatus.textContent = text;
  ideaStatus.className = stateClass ? `form-status ${stateClass}` : 'form-status';
}

if (ideaForm) {
  ideaForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const now = Date.now();
    if (now - lastSubmitTime < SUBMIT_COOLDOWN_MS) {
      setFormStatus('剛剛已送出過囉，請稍候幾秒再送下一則。', 'is-error');
      return;
    }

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
    payload.append(GOOGLE_FORM_FIELDS.name, (ideaName ? ideaName.value.trim() : '').slice(0, 50));
    payload.append(GOOGLE_FORM_FIELDS.reply, (ideaReply ? ideaReply.value.trim() : '').slice(0, 120));
    payload.append(GOOGLE_FORM_FIELDS.message, messageValue.slice(0, 2000));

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

      lastSubmitTime = Date.now();
      ideaForm.reset();
      setFormStatus('已送出你的好主意，謝謝分享！', 'is-success');
    } catch {
      setFormStatus('網路連線不穩定，請稍後再試，或點一旁的連結直接開啟 Google 表單填寫。', 'is-error');
    } finally {
      if (ideaSubmit) ideaSubmit.disabled = false;
    }
  });
}
