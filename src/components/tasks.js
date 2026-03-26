import { httpClient } from '../lib/httpClient';

export async function ListOfTasks() {
  const app = document.querySelector('#app');

  const container = document.createElement('div');
  container.id = 'todo-list-container';
  container.className =
    'max-w-2xl mx-auto mt-6 p-8 bg-white rounded-2xl shadow-xl border border-gray-100';

  const title = document.createElement('h3');
  title.className = 'text-xl font-bold text-gray-800 mb-4 border-b pb-2';
  title.textContent = 'Your Tasks';

  const ul = document.createElement('ul');
  ul.id = 'todo-ul';
  ul.className = 'divide-y divide-gray-100';

  container.append(title, ul);
  app.appendChild(container);

  async function refreshList() {
    ul.innerHTML =
      '<p class="text-gray-500 py-4 text-center">Loading tasks...</p>';

    const { data: tasks, error } = await httpClient.getTasks();

    if (error) {
      ul.innerHTML = `<p class="text-red-500 py-4">Error: ${error.message}</p>`;
      return;
    }

    if (tasks.length === 0) {
      ul.innerHTML =
        '<p class="text-gray-400 py-10 text-center italic">No tasks yet. Add one above!</p>';
      return;
    }

    ul.innerHTML = '';

    tasks.forEach((task) => {
      const li = document.createElement('li');
      li.className =
        'flex justify-between items-center py-4 group animate-in fade-in slide-in-from-left-2 duration-300';

      const taskText = document.createElement('span');
      taskText.className = `cursor-pointer transition-all ${task.is_completed ? 'line-through text-gray-400' : 'text-gray-700 font-medium'}`;
      taskText.textContent = task.title;

      taskText.addEventListener('click', async () => {
        await httpClient.toggleTask(task.id, task.is_completed);
        refreshList();
      });

      // Delete Button
      const deleteBtn = document.createElement('button');
      deleteBtn.innerHTML = '🗑️';
      deleteBtn.className =
        'opacity-0 group-hover:opacity-100 p-2 hover:bg-red-50 rounded-lg transition-all';

      deleteBtn.addEventListener('click', async () => {
        const confirmed = confirm('Delete this task?');
        if (confirmed) {
          await httpClient.deleteTask(task.id);
          refreshList();
        }
      });

      li.append(taskText, deleteBtn);
      ul.appendChild(li);
    });
  }

  refreshList();

  window.addEventListener('taskAdded', () => refreshList());
}
