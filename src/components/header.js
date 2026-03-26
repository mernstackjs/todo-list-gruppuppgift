import { httpClient } from '../lib/httpClient';

export function createHeader(user = null) {
  const app = document.querySelector('#app');
  const existingHeader = document.querySelector('.main-header');
  if (existingHeader) existingHeader.remove();

  const header = document.createElement('header');
  header.className =
    'main-header flex justify-between items-center px-8 py-4 bg-white shadow-sm sticky top-0 z-40';

  // --- Logo ---
  const logoLink = document.createElement('a');
  logoLink.href = '/';
  const logoImg = document.createElement('img');
  logoImg.src = '/todolist-logo.png';
  logoImg.className = 'h-10 hover:opacity-80 transition-all';
  logoImg.alt = 'ToDo List logo';
  logoLink.appendChild(logoImg);

  // --- Search ---
  const searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.placeholder = 'Search tasks...';
  searchInput.className =
    'hidden md:block w-64 px-4 py-2 rounded-full border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 transition-all';

  // --- User Section ---
  const userSection = document.createElement('div');
  userSection.className = 'flex items-center gap-4 relative';

  if (user) {
    const profileIcon = document.createElement('div');
    profileIcon.className =
      'w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center text-lg cursor-pointer hover:bg-indigo-700 transition-colors shadow-md';

    profileIcon.textContent = user.email.charAt(0).toUpperCase();

    profileIcon.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleProfileMenu(user, userSection);
    });

    userSection.appendChild(profileIcon);
  } else {
    const getStartedBtn = document.createElement('button');
    getStartedBtn.className =
      'bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-5 rounded-lg transition-all shadow-md active:scale-95';
    getStartedBtn.textContent = 'Get Started';
    getStartedBtn.addEventListener('click', createAuthModal);
    userSection.appendChild(getStartedBtn);
  }

  header.append(logoLink, searchInput, userSection);
  app.prepend(header);
}

function toggleProfileMenu(user, container) {
  const existingMenu = document.querySelector('.profile-menu');
  if (existingMenu) {
    existingMenu.remove();
    return;
  }

  const menu = document.createElement('div');
  menu.className =
    'profile-menu absolute right-0 top-12 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 p-4 flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200 z-50';

  // User Info
  menu.innerHTML = `
    <div class="border-bottom pb-2 mb-1">
      <p class="text-xs text-gray-500 font-semibold uppercase tracking-wider">User Info</p>
      <p class="text-sm font-medium text-gray-800 truncate">${user.email}</p>
      <p class="text-[10px] text-gray-400 mt-1">ID: ${user.id.substring(0, 15)}...</p>
    </div>
  `;

  // Logout Button
  const logoutBtn = document.createElement('button');
  logoutBtn.className =
    'w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium';
  logoutBtn.textContent = 'Sign Out';
  logoutBtn.addEventListener('click', async () => {
    await httpClient.signOut();
  });

  menu.appendChild(logoutBtn);
  container.appendChild(menu);

  const closeMenu = (e) => {
    if (!menu.contains(e.target)) {
      menu.remove();
      document.removeEventListener('click', closeMenu);
    }
  };
  setTimeout(() => document.addEventListener('click', closeMenu), 0);
}

function createAuthModal() {
  let isLoginMode = true;

  const modalOverlay = document.createElement('div');
  modalOverlay.className =
    'fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4';

  const modalContent = document.createElement('div');
  modalContent.className =
    'bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md flex flex-col gap-5 relative border border-gray-100';

  const title = document.createElement('h2');
  title.className = 'text-3xl font-extrabold text-gray-900 text-center';

  const emailInput = document.createElement('input');
  emailInput.placeholder = 'Email Address';
  emailInput.className =
    'w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all';

  const passInput = document.createElement('input');
  passInput.placeholder = 'Password';
  passInput.type = 'password';
  passInput.className =
    'w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all';

  const submitBtn = document.createElement('button');
  submitBtn.className =
    'w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg active:scale-[0.98]';

  const toggleText = document.createElement('p');
  toggleText.className =
    'text-center text-sm text-gray-500 cursor-pointer hover:text-indigo-600 transition-colors font-medium';

  const updateModalUI = () => {
    title.textContent = isLoginMode ? 'Welcome Back' : 'Join Us';
    submitBtn.textContent = isLoginMode ? 'Sign In' : 'Create Account';
    toggleText.textContent = isLoginMode
      ? 'New here? Create an account'
      : 'Have an account? Sign in instead';
  };

  updateModalUI();

  toggleText.addEventListener('click', () => {
    isLoginMode = !isLoginMode;
    updateModalUI();
  });

  submitBtn.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passInput.value;

    if (!email || !password) return alert('Please fill in everything!');

    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';

    const result = isLoginMode
      ? await httpClient.signInWithEmail(email, password)
      : await httpClient.signUp(email, password);

    if (result.error) {
      alert(result.error.message);
      submitBtn.disabled = false;
      updateModalUI();
    } else {
      modalOverlay.classList.add('opacity-0');
      setTimeout(() => modalOverlay.remove(), 200);
    }
  });

  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '&times;';
  closeBtn.className =
    'absolute top-4 right-5 text-gray-400 hover:text-gray-800 text-2xl';
  closeBtn.addEventListener('click', () => modalOverlay.remove());

  modalContent.append(
    title,
    emailInput,
    passInput,
    submitBtn,
    toggleText,
    closeBtn,
  );
  modalOverlay.appendChild(modalContent);
  document.body.appendChild(modalOverlay);
}
