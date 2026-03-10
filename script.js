const books = [];
const users = [];
const loans = [];

const bookForm = document.getElementById('bookForm');
const userForm = document.getElementById('userForm');
const loanForm = document.getElementById('loanForm');
const returnForm = document.getElementById('returnForm');

const loanBookSelect = document.getElementById('loanBook');
const loanUserSelect = document.getElementById('loanUser');
const returnLoanSelect = document.getElementById('returnLoan');
const bookTableBody = document.getElementById('bookTableBody');
const messages = document.getElementById('messages');

function showMessage(text) {
  messages.textContent = text;
}

function renderBooks() {
  bookTableBody.innerHTML = '';

  books.forEach((book) => {
    const row = document.createElement('tr');
    const statusClass = book.available ? 'status-disponivel' : 'status-emprestado';
    const statusText = book.available ? 'Disponível' : 'Emprestado';

    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.isbn}</td>
      <td class="${statusClass}">${statusText}</td>
    `;

    bookTableBody.appendChild(row);
  });
}

function renderLoanBookOptions() {
  loanBookSelect.innerHTML = '<option value="">Selecione um livro disponível</option>';

  books
    .filter((book) => book.available)
    .forEach((book) => {
      const option = document.createElement('option');
      option.value = book.id;
      option.textContent = `${book.title} (${book.isbn})`;
      loanBookSelect.appendChild(option);
    });
}

function renderLoanUserOptions() {
  loanUserSelect.innerHTML = '<option value="">Selecione um usuário</option>';

  users.forEach((user) => {
    const option = document.createElement('option');
    option.value = user.id;
    option.textContent = `${user.name} (${user.email})`;
    loanUserSelect.appendChild(option);
  });
}

function renderReturnOptions() {
  returnLoanSelect.innerHTML = '<option value="">Selecione um empréstimo ativo</option>';

  loans
    .filter((loan) => !loan.returnedAt)
    .forEach((loan) => {
      const book = books.find((item) => item.id === loan.bookId);
      const user = users.find((item) => item.id === loan.userId);

      const option = document.createElement('option');
      option.value = loan.id;
      option.textContent = `${book?.title ?? 'Livro'} - ${user?.name ?? 'Usuário'}`;
      returnLoanSelect.appendChild(option);
    });
}

function refreshUI() {
  renderBooks();
  renderLoanBookOptions();
  renderLoanUserOptions();
  renderReturnOptions();
}

bookForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = document.getElementById('bookTitle').value.trim();
  const author = document.getElementById('bookAuthor').value.trim();
  const isbn = document.getElementById('bookIsbn').value.trim();

  if (books.some((book) => book.isbn === isbn)) {
    showMessage('Já existe um livro cadastrado com esse ISBN.');
    return;
  }

  books.push({
    id: crypto.randomUUID(),
    title,
    author,
    isbn,
    available: true,
  });

  bookForm.reset();
  refreshUI();
  showMessage('Livro cadastrado com sucesso.');
});

userForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('userName').value.trim();
  const email = document.getElementById('userEmail').value.trim();

  if (users.some((user) => user.email === email)) {
    showMessage('Já existe um usuário cadastrado com esse e-mail.');
    return;
  }

  users.push({
    id: crypto.randomUUID(),
    name,
    email,
  });

  userForm.reset();
  refreshUI();
  showMessage('Usuário cadastrado com sucesso.');
});

loanForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const bookId = loanBookSelect.value;
  const userId = loanUserSelect.value;

  if (!bookId || !userId) {
    showMessage('Selecione um livro e um usuário para registrar o empréstimo.');
    return;
  }

  const book = books.find((item) => item.id === bookId);

  if (!book || !book.available) {
    showMessage('Livro indisponível para empréstimo.');
    return;
  }

  book.available = false;

  loans.push({
    id: crypto.randomUUID(),
    bookId,
    userId,
    borrowedAt: new Date().toISOString(),
    returnedAt: null,
  });

  loanForm.reset();
  refreshUI();
  showMessage('Empréstimo registrado com sucesso.');
});

returnForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const loanId = returnLoanSelect.value;

  if (!loanId) {
    showMessage('Selecione um empréstimo ativo para devolução.');
    return;
  }

  const loan = loans.find((item) => item.id === loanId && !item.returnedAt);

  if (!loan) {
    showMessage('Empréstimo não encontrado ou já devolvido.');
    return;
  }

  const book = books.find((item) => item.id === loan.bookId);

  if (book) {
    book.available = true;
  }

  loan.returnedAt = new Date().toISOString();

  returnForm.reset();
  refreshUI();
  showMessage('Devolução registrada com sucesso.');
});

refreshUI();
showMessage('Sistema pronto para uso.');
