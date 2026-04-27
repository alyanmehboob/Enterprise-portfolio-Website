/* =====================================================
   NexaCore Solutions — main.js
   Author: Alyan Mehboob | alyanmehboob.dev8@gmail.com
   ===================================================== */

/**
 * Switch the visible page and update active nav link.
 * @param {string} name - 'home' | 'about' | 'contact'
 */
function showPage(name) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(function (p) {
    p.classList.remove('active');
  });

  // Remove active state from all nav links
  document.querySelectorAll('.nav-link-custom').forEach(function (l) {
    l.classList.remove('active');
  });

  // Show the requested page
  var page = document.getElementById('page-' + name);
  if (page) page.classList.add('active');

  // Activate the matching nav link
  var navEl = document.getElementById('nav-' + name);
  if (navEl) navEl.classList.add('active');

  // Scroll to top smoothly
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Re-run fade-in observer for newly visible elements
  setTimeout(initFade, 100);
}

/**
 * Attach an IntersectionObserver to all un-revealed .fade-in elements
 * so they animate into view as the user scrolls.
 */
function initFade() {
  var els = document.querySelectorAll('.fade-in:not(.visible)');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(function (el) {
    observer.observe(el);
  });
}

/**
 * Show a temporary success toast notification.
 */
function showToast() {
  var toast = document.getElementById('toast');
  if (!toast) return;
  toast.style.display = 'flex';
  setTimeout(function () {
    toast.style.display = 'none';
  }, 4000);
}

/**
 * Clear all contact form fields.
 */
function resetForm() {
  var fieldIds = ['fname', 'lname', 'email', 'phone', 'service', 'budget', 'message'];
  fieldIds.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.value = '';
  });
}

/**
 * Validate and submit the contact form.
 * In a real Laravel backend this would POST to /contact via fetch/axios.
 */
function submitForm() {
  var fname   = document.getElementById('fname')   ? document.getElementById('fname').value.trim()   : '';
  var email   = document.getElementById('email')   ? document.getElementById('email').value.trim()   : '';
  var message = document.getElementById('message') ? document.getElementById('message').value.trim() : '';

  // Basic validation
  if (!fname || !email || !message) {
    alert('Please fill in at least your name, email, and project description.');
    return;
  }

  // Email format check
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  /*
   * --- Laravel Integration Point ---
   * Replace the block below with a real fetch() to your Laravel route, e.g.:
   *
   * fetch('/api/contact', {
   *   method: 'POST',
   *   headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrfToken },
   *   body: JSON.stringify({ fname, email, message })
   * })
   * .then(res => res.json())
   * .then(data => { showToast(); resetForm(); })
   * .catch(err => alert('Something went wrong. Please try again.'));
   */

  showToast();
  resetForm();
}

/* ======= Boot ======= */
document.addEventListener('DOMContentLoaded', function () {
  initFade();
});