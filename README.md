# BookVista: Online Book Review API

**Project title:** BookVista: Online Book Review API  
**Student level:** 3rd Year BTech  
**Assignment type:** Node.js, Express.js, REST API, Axios client methods  
**Goal:** Complete all 14 grading tasks with a clean, separate, GitHub-ready project.

## 1. Why This Project Looks Strong

This is not mixed with the earlier project. It is inside a separate folder:

```text
bookvista-review-api-2026/
```

The project includes:

- Express REST API for all book and review operations.
- JWT login for registered users.
- Password hashing using Node.js `crypto`.
- Axios client methods for Tasks 10-13.
- `.http` request file for quick screenshots.
- Automated tests using Node.js built-in test runner.
- Clear route names that match the lab-style assignment.

## 2. Grading Rubric Mapping

| Task | Requirement | Implementation |
| --- | --- | --- |
| 1 | Get the book list available in the shop | `GET /` or `GET /books` |
| 2 | Get the books based on ISBN | `GET /isbn/:isbn` |
| 3 | Get all books by Author | `GET /author/:author` |
| 4 | Get all books based on Title | `GET /title/:title` |
| 5 | Get book Review | `GET /review/:isbn` |
| 6 | Register New user | `POST /register` |
| 7 | Login as a Registered user | `POST /customer/login` or `POST /login` |
| 8 | Add/Modify a book review | `PUT /customer/auth/review/:isbn` |
| 9 | Delete book review added by that particular user | `DELETE /customer/auth/review/:isbn` |
| 10 | Get all books using async callback function | `client/axiosTasks.js` |
| 11 | Search by ISBN using Promises | `client/axiosTasks.js` |
| 12 | Search by Author | `client/axiosTasks.js` |
| 13 | Search by Title | `client/axiosTasks.js` |
| 14 | Submission of Project GitHub Link | Push this folder/repo to GitHub |

## 3. Setup Steps

Open a terminal in this folder:

```powershell
cd "C:\Users\ASUS\OneDrive\Documents\New project\bookvista-review-api-2026"
```

Install dependencies:

```powershell
npm install
```

Start the API server:

```powershell
npm start
```

Expected output:

```text
BookVista API is running at http://localhost:5000
```

## 4. Test All Endpoints Manually

Use the request file:

```text
requests/bookvista-api.http
```

If you use VS Code, install the REST Client extension and click **Send Request** above each request.

You can also use Postman with these URLs.

### Task 1: Get all books

```http
GET http://localhost:5000/
```

### Task 2: Get book by ISBN

```http
GET http://localhost:5000/isbn/9780132350884
```

### Task 3: Get books by author

```http
GET http://localhost:5000/author/Robert%20C.%20Martin
```

### Task 4: Get books by title

```http
GET http://localhost:5000/title/Clean
```

### Task 5: Get book review

```http
GET http://localhost:5000/review/9780132350884
```

### Task 6: Register new user

```http
POST http://localhost:5000/register
Content-Type: application/json

{
  "username": "student95",
  "password": "StrongPass@123",
  "fullName": "Third Year BTech Student",
  "email": "student95@example.com"
}
```

### Task 7: Login as registered user

```http
POST http://localhost:5000/customer/login
Content-Type: application/json

{
  "username": "student95",
  "password": "StrongPass@123"
}
```

Copy the `token` value from the login response.

### Task 8: Add or modify a review

```http
PUT http://localhost:5000/customer/auth/review/9780132350884
Content-Type: application/json
Authorization: Bearer paste-login-token-here

{
  "review": "This book helped me understand how professional code should be written."
}
```

### Task 9: Delete the same user's review

```http
DELETE http://localhost:5000/customer/auth/review/9780132350884
Authorization: Bearer paste-login-token-here
```

## 5. Run Axios Tasks 10-13

Keep the server running in one terminal:

```powershell
npm start
```

Open a second terminal in the same project folder and run:

```powershell
npm run client
```

This runs:

- Task 10: Get all books using async callback.
- Task 11: Search by ISBN using Promises.
- Task 12: Search by Author using async/await.
- Task 13: Search by Title using async/await.

## 6. Run Automated Test

```powershell
npm test
```

This checks the main grading flow:

- Book list
- ISBN search
- Author search
- Title search
- Review lookup
- Register
- Login
- Add review
- Delete review

## 7. Screenshot Checklist for 95+ Submission

Take screenshots in this order:

1. Project folder name `bookvista-review-api-2026`.
2. `npm install` completed successfully.
3. `npm start` showing server running on port `5000`.
4. Task 1 response from `GET /`.
5. Task 2 response from `GET /isbn/9780132350884`.
6. Task 3 response from `GET /author/Robert%20C.%20Martin`.
7. Task 4 response from `GET /title/Clean`.
8. Task 5 response from `GET /review/9780132350884`.
9. Task 6 response from `POST /register`.
10. Task 7 response from `POST /customer/login`.
11. Task 8 response from `PUT /customer/auth/review/9780132350884`.
12. Task 9 response from `DELETE /customer/auth/review/9780132350884`.
13. `npm run client` output for Axios Tasks 10-13.
14. GitHub repository page showing the uploaded project link.

## 8. GitHub Submission Steps

From the parent repo or this folder, check status:

```powershell
git status
```

Stage the new project:

```powershell
git add bookvista-review-api-2026
```

Commit:

```powershell
git commit -m "Add BookVista online book review API"
```

Push to GitHub:

```powershell
git push
```

Submit the GitHub repository link for Task 14.
