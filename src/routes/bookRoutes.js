import express from "express";
import {
  books,
  getAllBooks,
  getBookByIsbn,
  getBooksByAuthor,
  getBooksByTitle
} from "../data/books.js";
import { createToken, authenticateToken } from "../middleware/auth.js";
import { createUser, validateUser } from "../data/users.js";

export const router = express.Router();

router.get("/", (_req, res) => {
  return res.json({
    project: "BookVista: Online Book Review API",
    totalBooks: getAllBooks().length,
    books: getAllBooks()
  });
});

router.get("/books", (_req, res) => {
  return res.json({
    totalBooks: getAllBooks().length,
    books: getAllBooks()
  });
});

router.get("/isbn/:isbn", (req, res) => {
  const book = getBookByIsbn(req.params.isbn);

  if (!book) {
    return res.status(404).json({
      message: `No book found with ISBN ${req.params.isbn}.`
    });
  }

  return res.json(book);
});

router.get("/author/:author", (req, res) => {
  const matchedBooks = getBooksByAuthor(req.params.author);

  return res.json({
    searchBy: "author",
    query: req.params.author,
    totalMatches: matchedBooks.length,
    books: matchedBooks
  });
});

router.get("/title/:title", (req, res) => {
  const matchedBooks = getBooksByTitle(req.params.title);

  return res.json({
    searchBy: "title",
    query: req.params.title,
    totalMatches: matchedBooks.length,
    books: matchedBooks
  });
});

router.get("/review/:isbn", (req, res) => {
  const book = getBookByIsbn(req.params.isbn);

  if (!book) {
    return res.status(404).json({
      message: `No book found with ISBN ${req.params.isbn}.`
    });
  }

  return res.json({
    isbn: book.isbn,
    title: book.title,
    reviews: book.reviews
  });
});

router.post("/register", (req, res) => {
  try {
    const user = createUser(req.body);

    return res.status(201).json({
      message: "User registered successfully.",
      user
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
});

router.post(["/login", "/customer/login"], (req, res) => {
  const { username, password } = req.body;
  const user = validateUser(username, password);

  if (!user) {
    return res.status(401).json({
      message: "Invalid username or password."
    });
  }

  return res.json({
    message: "Login successful.",
    token: createToken(user),
    user
  });
});

router.put(
  ["/auth/review/:isbn", "/customer/auth/review/:isbn"],
  authenticateToken,
  (req, res) => {
    const { isbn } = req.params;
    const { review } = req.body;
    const book = books[isbn];

    if (!book) {
      return res.status(404).json({
        message: `No book found with ISBN ${isbn}.`
      });
    }

    if (!review || !review.toString().trim()) {
      return res.status(400).json({
        message: "Review text is required."
      });
    }

    book.reviews[req.user.username] = review.toString().trim();

    return res.json({
      message: "Review added or modified successfully.",
      isbn,
      title: book.title,
      reviews: book.reviews
    });
  }
);

router.delete(
  ["/auth/review/:isbn", "/customer/auth/review/:isbn"],
  authenticateToken,
  (req, res) => {
    const { isbn } = req.params;
    const book = books[isbn];

    if (!book) {
      return res.status(404).json({
        message: `No book found with ISBN ${isbn}.`
      });
    }

    if (!book.reviews[req.user.username]) {
      return res.status(404).json({
        message: "This user has not added a review for this book."
      });
    }

    delete book.reviews[req.user.username];

    return res.json({
      message: "Review deleted successfully.",
      isbn,
      title: book.title,
      reviews: book.reviews
    });
  }
);
