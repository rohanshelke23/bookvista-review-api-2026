import axios from "axios";
import { fileURLToPath } from "node:url";

const api = axios.create({
  baseURL: process.env.API_URL || "http://localhost:5000",
  timeout: 5000
});

// Task 10: Get all books by using an async callback function.
export async function getAllBooksUsingAsyncCallback(callback) {
  try {
    const response = await api.get("/");
    callback(null, response.data);
  } catch (error) {
    callback(error);
  }
}

// Task 11: Search by ISBN using Promises.
export function searchByISBNUsingPromise(isbn) {
  return api.get(`/isbn/${isbn}`).then((response) => response.data);
}

// Task 12: Search by Author using async/await with Axios.
export async function searchByAuthorUsingAsyncAwait(author) {
  const response = await api.get(`/author/${encodeURIComponent(author)}`);
  return response.data;
}

// Task 13: Search by Title using async/await with Axios.
export async function searchByTitleUsingAsyncAwait(title) {
  const response = await api.get(`/title/${encodeURIComponent(title)}`);
  return response.data;
}

async function runDemo() {
  getAllBooksUsingAsyncCallback((error, data) => {
    if (error) {
      console.error("Task 10 failed:", error.message);
      return;
    }

    console.log("Task 10 - All Books:");
    console.log(JSON.stringify(data, null, 2));
  });

  try {
    const [isbnResult, authorResult, titleResult] = await Promise.all([
      searchByISBNUsingPromise("9780132350884"),
      searchByAuthorUsingAsyncAwait("Robert C. Martin"),
      searchByTitleUsingAsyncAwait("Clean")
    ]);

    console.log("Task 11 - Search by ISBN:");
    console.log(JSON.stringify(isbnResult, null, 2));
    console.log("Task 12 - Search by Author:");
    console.log(JSON.stringify(authorResult, null, 2));
    console.log("Task 13 - Search by Title:");
    console.log(JSON.stringify(titleResult, null, 2));
  } catch (error) {
    console.error("Axios task failed:", error.message);
  }
}

const currentFilePath = fileURLToPath(import.meta.url);

if (process.argv[1] === currentFilePath) {
  runDemo();
}
