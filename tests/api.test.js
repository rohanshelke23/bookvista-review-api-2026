import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/server.js";
import { resetUsersForTest } from "../src/data/users.js";

const app = createApp();
let server;
let baseUrl;

test.before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test.beforeEach(() => {
  resetUsersForTest();
});

test("returns all books and supports ISBN, author, title, and review search", async () => {
  const allBooks = await getJson("/");
  assert.equal(allBooks.totalBooks, 6);

  const isbnResult = await getJson("/isbn/9780132350884");
  assert.equal(isbnResult.title, "Clean Code");

  const authorResult = await getJson("/author/Robert%20C.%20Martin");
  assert.equal(authorResult.totalMatches, 2);

  const titleResult = await getJson("/title/Clean");
  assert.equal(titleResult.totalMatches, 2);

  const reviewResult = await getJson("/review/9780132350884");
  assert.equal(reviewResult.title, "Clean Code");
});

test("registers a user, logs in, adds a review, and deletes only that user's review", async () => {
  const registerResponse = await fetch(`${baseUrl}/register`, {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify({
      username: "student95",
      password: "StrongPass@123",
      fullName: "Third Year BTech Student",
      email: "student95@example.com"
    })
  });

  assert.equal(registerResponse.status, 201);

  const loginResponse = await fetch(`${baseUrl}/customer/login`, {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify({
      username: "student95",
      password: "StrongPass@123"
    })
  });

  assert.equal(loginResponse.status, 200);
  const loginResult = await loginResponse.json();
  assert.ok(loginResult.token);

  const addReviewResponse = await fetch(
    `${baseUrl}/customer/auth/review/9780132350884`,
    {
      method: "PUT",
      headers: {
        authorization: `Bearer ${loginResult.token}`,
        "content-type": "application/json"
      },
      body: JSON.stringify({
        review: "Excellent book for learning clean coding habits."
      })
    }
  );

  assert.equal(addReviewResponse.status, 200);
  const addReviewResult = await addReviewResponse.json();
  assert.equal(
    addReviewResult.reviews.student95,
    "Excellent book for learning clean coding habits."
  );

  const deleteReviewResponse = await fetch(
    `${baseUrl}/customer/auth/review/9780132350884`,
    {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${loginResult.token}`
      }
    }
  );

  assert.equal(deleteReviewResponse.status, 200);
  const deleteReviewResult = await deleteReviewResponse.json();
  assert.equal(deleteReviewResult.reviews.student95, undefined);
});

async function getJson(path) {
  const response = await fetch(`${baseUrl}${path}`);
  assert.equal(response.status, 200);
  return response.json();
}
