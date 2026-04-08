export const books = {
  "9780132350884": {
    isbn: "9780132350884",
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Software Engineering",
    publishedYear: 2008,
    rating: 4.7,
    summary:
      "A practical guide to writing readable, maintainable, and professional software.",
    reviews: {
      faculty: "Excellent reference for students learning software craftsmanship."
    }
  },
  "9781491950296": {
    isbn: "9781491950296",
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    category: "Distributed Systems",
    publishedYear: 2017,
    rating: 4.8,
    summary:
      "A deep introduction to reliable, scalable, and maintainable data systems.",
    reviews: {
      mentor: "Highly recommended for understanding real-world backend systems."
    }
  },
  "9780134494166": {
    isbn: "9780134494166",
    title: "Clean Architecture",
    author: "Robert C. Martin",
    category: "Software Architecture",
    publishedYear: 2017,
    rating: 4.6,
    summary:
      "Explains how to structure software systems that can survive changing requirements.",
    reviews: {}
  },
  "9780262033848": {
    isbn: "9780262033848",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein",
    category: "Algorithms",
    publishedYear: 2009,
    rating: 4.5,
    summary:
      "A comprehensive algorithms textbook covering analysis, design, and data structures.",
    reviews: {
      library: "Best suited for serious algorithm practice and interview preparation."
    }
  },
  "9780131103627": {
    isbn: "9780131103627",
    title: "The C Programming Language",
    author: "Brian W. Kernighan, Dennis M. Ritchie",
    category: "Programming",
    publishedYear: 1988,
    rating: 4.4,
    summary:
      "Classic programming book that teaches C with concise explanations and examples.",
    reviews: {}
  },
  "9781449331818": {
    isbn: "9781449331818",
    title: "Learning JavaScript Design Patterns",
    author: "Addy Osmani",
    category: "Web Development",
    publishedYear: 2012,
    rating: 4.3,
    summary:
      "Explains reusable JavaScript design patterns for better frontend and backend code.",
    reviews: {
      reviewer01: "Useful for connecting JavaScript theory with project code."
    }
  }
};

export function getAllBooks() {
  return Object.values(books);
}

export function getBookByIsbn(isbn) {
  return books[isbn] ?? null;
}

export function getBooksByAuthor(authorSearchText) {
  const searchText = normalize(authorSearchText);

  return getAllBooks().filter((book) => normalize(book.author).includes(searchText));
}

export function getBooksByTitle(titleSearchText) {
  const searchText = normalize(titleSearchText);

  return getAllBooks().filter((book) => normalize(book.title).includes(searchText));
}

function normalize(value = "") {
  return value.toString().trim().toLowerCase();
}
