import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  getAllBooksUsingAsyncCallback,
  searchByISBNUsingPromise,
  searchByAuthorUsingAsyncAwait
} from "../client/axiosTasks.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const outputDir = path.join(projectRoot, "artifacts", "screenshots");
const apiBaseUrl = process.env.API_URL || "http://localhost:5000";

async function main() {
  await fs.mkdir(outputDir, { recursive: true });

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const username = `student_${Date.now()}`;
  const password = "StrongPass@123";
  const reviewText =
    "This review was added only for the graded assignment screenshot flow.";

  const registerResponse = await fetchJson(`${apiBaseUrl}/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      username,
      password,
      fullName: "Third Year BTech Student",
      email: `${username}@example.com`
    })
  });

  const loginResponse = await fetchJson(`${apiBaseUrl}/customer/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      username,
      password
    })
  });

  await fetchJson(`${apiBaseUrl}/customer/auth/review/9780132350884`, {
    method: "PUT",
    headers: {
      authorization: `Bearer ${loginResponse.token}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      review: reviewText
    })
  });

  const task9 = await fetchJson(
    `${apiBaseUrl}/customer/auth/review/9780132350884`,
    {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${loginResponse.token}`
      }
    }
  );

  const task10 = await new Promise((resolve, reject) => {
    getAllBooksUsingAsyncCallback((error, data) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(data);
    });
  });

  const task11 = await searchByISBNUsingPromise("9780132350884");
  const task12 = await searchByAuthorUsingAsyncAwait("Robert C. Martin");

  const pages = [
    {
      fileName: "task-9-delete-review.html",
      title: "Task 9: Delete Review Added By That Particular User",
      subtitle: `DELETE ${apiBaseUrl}/customer/auth/review/9780132350884`,
      body: task9
    },
    {
      fileName: "task-10-async-callback.html",
      title: "Task 10: Get All Books Using Async Callback Function",
      subtitle: "Source: client/axiosTasks.js -> getAllBooksUsingAsyncCallback()",
      body: task10
    },
    {
      fileName: "task-11-search-isbn.html",
      title: "Task 11: Search By ISBN Using Promises",
      subtitle: "Source: client/axiosTasks.js -> searchByISBNUsingPromise()",
      body: task11
    },
    {
      fileName: "task-12-search-author.html",
      title: "Task 12: Search By Author",
      subtitle: "Source: client/axiosTasks.js -> searchByAuthorUsingAsyncAwait()",
      body: task12
    }
  ];

  for (const page of pages) {
    const html = renderHtml(page.title, page.subtitle, page.body, timestamp);
    await fs.writeFile(path.join(outputDir, page.fileName), html, "utf8");
  }

  console.log(
    JSON.stringify(
      {
        outputDir,
        generatedAt: timestamp,
        files: pages.map((page) => path.join(outputDir, page.fileName))
      },
      null,
      2
    )
  );
}

async function fetchJson(url, options) {
  const response = await fetch(url, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}: ${JSON.stringify(data)}`);
  }

  return data;
}

function renderHtml(title, subtitle, body, timestamp) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <style>
      :root {
        color-scheme: light;
      }
      * {
        box-sizing: border-box;
      }
      body {
        margin: 0;
        font-family: Arial, Helvetica, sans-serif;
        background: #f4f7fb;
        color: #1a2a3a;
      }
      .page {
        max-width: 1280px;
        margin: 0 auto;
        padding: 32px;
      }
      .card {
        background: #ffffff;
        border: 1px solid #d7e2f0;
        border-radius: 8px;
        padding: 24px;
        box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
      }
      .meta {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 12px;
        font-size: 14px;
        color: #52657a;
      }
      h1 {
        margin: 0 0 8px 0;
        font-size: 28px;
        line-height: 1.25;
      }
      p {
        margin: 0 0 18px 0;
        color: #314458;
        font-size: 16px;
      }
      pre {
        margin: 0;
        padding: 18px;
        border-radius: 8px;
        background: #0f172a;
        color: #e2e8f0;
        font-size: 14px;
        line-height: 1.5;
        white-space: pre-wrap;
        word-break: break-word;
      }
    </style>
  </head>
  <body>
    <main class="page">
      <section class="card">
        <div class="meta">
          <span>BookVista: Online Book Review API</span>
          <span>${escapeHtml(timestamp)}</span>
        </div>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(subtitle)}</p>
        <pre>${escapeHtml(JSON.stringify(body, null, 2))}</pre>
      </section>
    </main>
  </body>
</html>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
