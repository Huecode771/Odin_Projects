const myLibrary = [];

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
  displayBooks();
}

function removeBook(id) {
  const index = myLibrary.findIndex((book) => book.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
    displayBooks();
  }
}

function displayBooks() {
  const library = document.getElementById("library");
  library.innerHTML = "";

  myLibrary.forEach((book) => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.dataset.id = book.id;

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Pages:</strong> ${book.pages}</p>
      <p><strong>Read:</strong> ${book.read ? "Yes" : "No"}</p>
    `;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");
    removeBtn.onclick = () => removeBook(book.id);

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle Read";
    toggleBtn.classList.add("toggle-read-btn");
    toggleBtn.onclick = () => {
      book.toggleRead();
      displayBooks();
    };

    card.appendChild(removeBtn);
    card.appendChild(toggleBtn);

    library.appendChild(card);
  });
}

const newBookBtn = document.getElementById("new-book-btn");
const bookFormDialog = document.getElementById("book-form-dialog");
const bookForm = document.getElementById("book-form");
const closeFormBtn = document.getElementById("close-form");

newBookBtn.addEventListener("click", () => {
  bookFormDialog.showModal();
});

closeFormBtn.addEventListener("click", () => {
  bookFormDialog.close();
});

bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const pages = parseInt(document.getElementById("pages").value);
  const read = document.getElementById("read").checked;

  if (title && author && pages > 0) {
    addBookToLibrary(title, author, pages, read);
    bookForm.reset();
    bookFormDialog.close();
  }
});
