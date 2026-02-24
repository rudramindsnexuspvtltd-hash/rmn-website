const header = document.getElementById('header') || document.querySelector('.header');

window.addEventListener('scroll', () => {
  if (!header) {
    return;
  }
  header.classList.toggle('scrolled', window.scrollY > 50);
  header.classList.toggle('shrink', window.scrollY > 80);
});

const companyModal = document.getElementById('companyProfileModal');
const companyBtn = document.getElementById('companyProfileBtn');
const companyClose = document.querySelector('.company-modal-close');
const companyOverlay = document.querySelector('.company-modal-overlay');

function openCompanyModal() {
  if (!companyModal) {
    return;
  }
  companyModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCompanyModal() {
  if (!companyModal) {
    return;
  }
  companyModal.classList.remove('active');
  document.body.style.overflow = '';
}

window.openCompanyModal = openCompanyModal;
window.closeCompanyModal = closeCompanyModal;

if (companyBtn) {
  companyBtn.addEventListener('click', openCompanyModal);
}

if (companyClose) {
  companyClose.addEventListener('click', closeCompanyModal);
}

if (companyOverlay) {
  companyOverlay.addEventListener('click', closeCompanyModal);
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && companyModal && companyModal.classList.contains('active')) {
    closeCompanyModal();
  }
});
