import './style.css';
import { createHeader } from './components/header';
import { createLandingPage } from './components/landingPage';
import { createAddTask } from './components/addTask';
import { ListOfTasks } from './components/tasks';
import { httpClient } from './lib/httpClient';

document.body.className =
  'bg-slate-50 text-slate-800 font-sans antialiased min-h-screen flex flex-col';

function renderApp(user, isLoading = false) {
  const app = document.querySelector('#app');
  app.innerHTML = '';

  if (isLoading) {
    app.innerHTML = `
      <div class="min-h-screen flex items-center justify-center">
        <div class="animate-spin rounded-full h-12 w-12 border-4 border-indigo-100 border-t-indigo-600"></div>
      </div>
    `;
    return;
  }

  createHeader(user);

  const mainWrapper = document.createElement('main');
  mainWrapper.id = 'main-wrapper';
  mainWrapper.className =
    'flex-grow w-full max-w-3xl mx-auto px-4 py-10 flex flex-col gap-8 animate-in fade-in duration-500';

  app.appendChild(mainWrapper);

  if (user) {
    createAddTask(mainWrapper);
    ListOfTasks(mainWrapper);
  } else {
    createLandingPage(mainWrapper);
  }
}

async function init() {
  renderApp(null, true);

  const user = await httpClient.getCurrentUser();

  renderApp(user, false);

  httpClient.client.auth.onAuthStateChange((event, session) => {
    renderApp(session?.user || null, false);
  });
}

init();
