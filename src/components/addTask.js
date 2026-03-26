import { httpClient } from '../lib/httpClient';

export function createAddTask() {
  const app = document.querySelector('#app');

  const container = document.createElement('div');
  container.id = 'main-content';
  container.className =
    'max-w-2xl mx-auto mt-12 p-8 bg-white rounded-2xl shadow-xl border border-gray-100';

  container.innerHTML = `
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Create New Task</h2>
    <div class="flex flex-col gap-4">
      <input id="todo-input" type="text" placeholder="What needs to be done?" 
             class="w-full p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-lg transition-all">
      <button id="add-task-btn" 
              class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95">
        Add Task
      </button>
    </div>
  `;

  app.appendChild(container);

  const input = container.querySelector('#todo-input');
  const btn = container.querySelector('#add-task-btn');

  btn.addEventListener('click', async () => {
    const title = input.value.trim();
    if (title) {
      btn.disabled = true;
      btn.textContent = 'Saving...';

      const { error } = await httpClient.addTask(title);

      if (error) {
        alert(error.message);
      } else {
        input.value = '';
        input.value = '';
        window.dispatchEvent(new Event('taskAdded'));
        alert('Task added successfully!');
      }

      btn.disabled = false;
      btn.textContent = 'Add Task';
    }
  });
}
