document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Language Toggle Logic (Mapping to /en/ or / root)
  const langToggleBtn = document.getElementById('langToggle');
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const currentPath = window.location.pathname;
      const isEnglish = currentPath.startsWith('/en/');
      
      let newPath = '';
      if (isEnglish) {
        // Switch to Arabic (remove /en/)
        newPath = currentPath.replace('/en/', '/');
      } else {
        // Switch to English (add /en/)
        // Handle root /
        if (currentPath === '/' || currentPath === '') {
          newPath = '/en/index.html';
        } else {
          newPath = '/en' + currentPath;
        }
      }
      window.location.href = newPath;
    });
  }

  // Active Link Highlighting
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') && currentPath.includes(link.getAttribute('href').replace('.html', ''))) {
      // Basic match, avoid highlighting "home" on every page
      if (link.getAttribute('href') !== 'index.html' && link.getAttribute('href') !== '/en/index.html') {
        link.classList.add('active');
      }
    }
  });
  // Highlight home if at root
  if (currentPath === '/' || currentPath === '/index.html' || currentPath === '/en/' || currentPath === '/en/index.html') {
    const homeLinks = document.querySelectorAll('.nav-links a[href="index.html"], .nav-links a[href="/en/index.html"]');
    homeLinks.forEach(link => link.classList.add('active'));
  }

  // Handle Form Submission Status Alerts
  const urlParams = new URLSearchParams(window.location.search);
  const status = urlParams.get('status');
  if (status === 'success') {
    alert(document.documentElement.lang === 'ar' ? 'تم إرسال طلبك بنجاح! سنتواصل معك قريباً.' : 'Your request has been submitted successfully! We will contact you soon.');
    // Clean the URL
    window.history.replaceState({}, document.title, window.location.pathname);
  } else if (status === 'error') {
    alert(document.documentElement.lang === 'ar' ? 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة لاحقاً أو مراسلتنا عبر الواتساب.' : 'An error occurred while submitting your request. Please try again later or contact us via WhatsApp.');
    window.history.replaceState({}, document.title, window.location.pathname);
  }
});
