const express = require("express");
const app = express();

app.use(express.json()); // To parse JSON request body
app.get("/", (req, res) => {
    res.send("Welcome to the Book API! Use /books to view the list.");
});
// 4. In-memory array to store books
let books = [
    { id: 1, title: "Book One", author: "Author A" },
    { id: 2, title: "Book Two", author: "Author B" }
];

// 5. GET /books - Return all books
app.get("/books", (req, res) => {
    res.json(books);
});

// 6. POST /books - Add new book
app.post("/books", (req, res) => {
    const { title, author } = req.body;

    const newBook = {
        id: books.length + 1,
        title,
        author
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

// 7. PUT /books/:id - Update book by ID
app.put("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { title, author } = req.body;

    const book = books.find(b => b.id === id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    book.title = title ?? book.title;
    book.author = author ?? book.author;

    res.json(book);
});

// 8. DELETE /books/:id - Delete book by ID
app.delete("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const bookIndex = books.findIndex(b => b.id === id);
    if (bookIndex === -1)
        return res.status(404).json({ message: "Book not found" });

    const deletedBook = books.splice(bookIndex, 1);
    res.json(deletedBook);
});

// 3. Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
