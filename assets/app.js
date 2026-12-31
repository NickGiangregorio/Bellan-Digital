document.addEventListener("DOMContentLoaded", () => {
  renderIcons(document);
  initNavScroll();
  initMobileDrawer();
  initReveal();
  initFaq();
  initCounters();
  initWaitlistForm();
});

/* ---------- Sticky nav background on scroll ---------- */
function initNavScroll() {
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Mobile drawer ---------- */
function initMobileDrawer() {
  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("mobileDrawer");
  toggle.addEventListener("click", () => {
    const open = drawer.classList.toggle("is-open");
    toggle.innerHTML = `<i data-icon="${open ? "x" : "menu"}"></i>`;
    renderIcons(toggle);
  });
  drawer.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      drawer.classList.remove("is-open");
      toggle.innerHTML = `<i data-icon="menu"></i>`;
      renderIcons(toggle);
    })
  );
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((item) => io.observe(item));
}

/* ---------- FAQ accordion ---------- */
function initFaq() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    q.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("is-open"));
      if (!wasOpen) item.classList.add("is-open");
    });
  });
}

/* ---------- Animated metric counters ---------- */
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((el) => io.observe(el));
}

function animateCount(el) {
  const target = Number(el.dataset.count);
  const duration = 1100;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------- Waitlist form (cosmetic, no backend) ---------- */
function initWaitlistForm() {
  const form = document.getElementById("waitlistForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("waitlistEmail").value;
    showToast(`You're on the list! We'll reach out at ${email}.`);
    form.reset();
  });
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}
