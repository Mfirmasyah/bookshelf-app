// Do your work here...
const books = [];
const RENDER_EVENT = 'render-book';
const STORAGE_KEY = 'BOOKSHELF_APPS';

function isStorageExists() {
  if (typeof Storage === 'undefined') {
    alert('Browser kamu tidak mendukung local storage');
    return false;
  }
  return true;
}

function saveToLocalStorage() {
  if (isStorageExists()) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }
}

function loadFromLocalStorage() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    const parsed = JSON.parse(data);
    books.push(...parsed);
    document.dispatchEvent(new Event(RENDER_EVENT));
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('bookForm');
  const searchForm = document.getElementById('searchBook');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    addBook();
    form.reset();
  });

  searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const searchTitle = document.getElementById('searchBookTitle').value.toLowerCase();
    const filteredBooks = books.filter(book => book.title.toLowerCase().includes(searchTitle));
    renderFilteredBooks(filteredBooks);
  });

  document.addEventListener(RENDER_EVENT, renderBooks);

  if (isStorageExists()) {
    loadFromLocalStorage();
  }
});

function generateId() {
  return +new Date();
}

function addBook() {
  const title = document.getElementById('bookFormTitle').value;
  const author = document.getElementById('bookFormAuthor').value;
  const year = parseInt(document.getElementById('bookFormYear').value);
  const isComplete = document.getElementById('bookFormIsComplete').checked;

  const book = {
    id: generateId(),
    title,
    author,
    year,
    isComplete,
  };

  books.push(book);
  saveToLocalStorage();
  document.dispatchEvent(new Event(RENDER_EVENT));
}

function renderBooks() {
  const incompleteBookList = document.getElementById('incompleteBookList');
  const completeBookList = document.getElementById('completeBookList');

  incompleteBookList.innerHTML = '';
  completeBookList.innerHTML = '';

  for (const book of books) {
    const bookElement = makeBookElement(book);
    if (book.isComplete) {
      completeBookList.append(bookElement);
    } else {
      incompleteBookList.append(bookElement);
    }
  }
}

function renderFilteredBooks(filteredBooks) {
  const incompleteBookList = document.getElementById('incompleteBookList');
  const completeBookList = document.getElementById('completeBookList');

  incompleteBookList.innerHTML = '';
  completeBookList.innerHTML = '';

  for (const book of filteredBooks) {
    const bookElement = makeBookElement(book);
    if (book.isComplete) {
      completeBookList.append(bookElement);
    } else {
      incompleteBookList.append(bookElement);
    }
  }
}

function makeBookElement(book) {
  const title = document.createElement('h3');
  title.innerText = book.title;
  title.setAttribute('data-testid', 'bookItemTitle');

  const author = document.createElement('p');
  author.innerText = `Penulis: ${book.author}`;
  author.setAttribute('data-testid', 'bookItemAuthor');

  const year = document.createElement('p');
  year.innerText = `Tahun: ${book.year}`;
  year.setAttribute('data-testid', 'bookItemYear');

  const container = document.createElement('div');
  container.setAttribute('data-bookid', book.id);
  container.setAttribute('data-testid', 'bookItem');
  container.append(title, author, year);

  const buttonContainer = document.createElement('div');

  const toggleButton = document.createElement('button');
  toggleButton.innerText = book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca';
  toggleButton.setAttribute('data-testid', 'bookItemIsCompleteButton');
  toggleButton.addEventListener('click', function () {
    book.isComplete = !book.isComplete;
    saveToLocalStorage();
    document.dispatchEvent(new Event(RENDER_EVENT));
  });

  const deleteButton = document.createElement('button');
  deleteButton.innerText = 'Hapus Buku';
  deleteButton.setAttribute('data-testid', 'bookItemDeleteButton');
  deleteButton.addEventListener('click', function () {
    const index = books.findIndex(b => b.id === book.id);
    if (index !== -1) {
      books.splice(index, 1);
      saveToLocalStorage();
      document.dispatchEvent(new Event(RENDER_EVENT));
    }
  });

  const editButton = document.createElement('button');
  editButton.innerText = 'Edit Buku';
  editButton.setAttribute('data-testid', 'bookItemEditButton');
  editButton.addEventListener('click', function () {
    const newTitle = prompt('Masukkan judul baru:', book.title);
    const newAuthor = prompt('Masukkan penulis baru:', book.author);
    const newYear = prompt('Masukkan tahun baru:', book.year);
    if (newTitle && newAuthor && newYear) {
      book.title = newTitle;
      book.author = newAuthor;
      book.year = parseInt(newYear);
      saveToLocalStorage();
      document.dispatchEvent(new Event(RENDER_EVENT));
    }
  });

  buttonContainer.append(toggleButton, deleteButton, editButton);
  container.append(buttonContainer);
  return container;
}


console.log('Hello, world!');
