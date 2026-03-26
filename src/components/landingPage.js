export function createLandingPage() {
  const app = document.querySelector('#app');

  const section = document.createElement('section');
  section.className =
    'flex flex-col items-center justify-center mt-20 text-center px-4';
  section.id = 'main-content';

  section.innerHTML = `
    <h1 class="text-5xl font-extrabold text-gray-900 mb-4">Organize your life, <span class="text-indigo-600">simply.</span></h1>
    <p class="text-xl text-gray-600 max-w-lg mb-8">The most efficient way to manage your daily tasks. Sign up today to start your journey.</p>
    <div class="flex gap-4">
       <div class="p-4 bg-indigo-50 rounded-xl border border-indigo-100 text-indigo-700 font-medium">✅ Free Forever</div>
       <div class="p-4 bg-indigo-50 rounded-xl border border-indigo-100 text-indigo-700 font-medium">☁️ Cloud Sync</div>
    </div>
  `;

  app.appendChild(section);
}
