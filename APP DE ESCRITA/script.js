document.addEventListener('DOMContentLoaded', () => {
  // Elementos do DOM - Login
  const loginForm = document.getElementById('login-form');
  const loginScreen = document.getElementById('login-screen');
  const appScreen = document.getElementById('app-screen');
  const authorNameSpan = document.getElementById('author-name');
  const logoutBtn = document.getElementById('logout-btn');

  // Elementos do DOM - Editor
  const docTitle = document.getElementById('doc-title');
  const docCategory = document.getElementById('doc-category');
  const docContent = document.getElementById('doc-content');
  const wordCountSpan = document.getElementById('word-count');
  const saveBtn = document.getElementById('save-btn');
  const savedList = document.getElementById('saved-list');

  // Estado da aplicação
  let currentUser = localStorage.getItem('vintage_writer_user') || null;
  let writings = JSON.parse(localStorage.getItem('vintage_writings')) || [];

  // --- LÓGICA DE LOGIN ---
  if (currentUser) {
    showApp();
  }

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    if (username) {
      currentUser = username;
      localStorage.setItem('vintage_writer_user', currentUser);
      showApp();
    }
  });

  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('vintage_writer_user');
    currentUser = null;
    appScreen.classList.add('hidden');
    loginScreen.classList.remove('hidden');
  });

  function showApp() {
    loginScreen.classList.add('hidden');
    appScreen.classList.remove('hidden');
    authorNameSpan.textContent = currentUser;
    renderSavedList();
  }

  // --- CONTADOR DE PALAVRAS ---
  docContent.addEventListener('input', () => {
    const text = docContent.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    wordCountSpan.textContent = `${words} palavra${words === 1 ? '' : 's'}`;
  });

  // --- SALVAR TEXTO ---
  saveBtn.addEventListener('click', () => {
    const title = docTitle.value.trim() || 'Sem Título';
    const category = docCategory.value;
    const content = docContent.value.trim();

    if (!content) {
      alert('Escreva algo antes de salvar!');
      return;
    }

    const newWriting = {
      id: Date.now(),
      author: currentUser,
      title: title,
      category: category,
      content: content,
      date: new Date().toLocaleDateString('pt-BR')
    };

    writings.unshift(newWriting);
    localStorage.setItem('vintage_writings', JSON.stringify(writings));
    
    // Limpar campos
    docTitle.value = '';
    docContent.value = '';
    wordCountSpan.textContent = '0 palavras';

    renderSavedList();
  });

  // --- EXIBIR TEXTOS SALVOS ---
  function renderSavedList() {
    savedList.innerHTML = '';
    
    // Filtra apenas os textos do usuário atual
    const userWritings = writings.filter(w => w.author === currentUser);

    if (userWritings.length === 0) {
      savedList.innerHTML = '<li><small>Nenhum texto salvo ainda.</small></li>';
      return;
    }

    userWritings.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `
        <strong>${item.title}</strong>
        <small>[${item.category}] - ${item.date}</small>
      `;
      
      // Ao clicar na lista, carrega o texto de volta no editor
      li.addEventListener('click', () => {
        docTitle.value = item.title;
        docCategory.value = item.category;
        docContent.value = item.content;
        docContent.dispatchEvent(new Event('input')); // Atualiza o contador
      });

      savedList.appendChild(li);
    });
  }
});

