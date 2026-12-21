---
id: sb-adba-2024-q22
title: Client & Database Login Program (HTML Frontend + Secure Backend Auth)
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Web Application Authentication & Parameterized SQL
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 22
hasErrata: false
inMistakeVault: true
quickSummary: "1. A complete login system needs THREE layers: Client UI (HTML + JS empty-field validation over POST/HTTPS), Server-Side Script (PHP/PDO or Python with prepared statements), and Database Table (storing bcrypt/Argon2 password hashes, never plaintext).\n2. NEVER concatenate raw user input into SQL (causes SQL Injection like `' OR '1'='1'`); always use Parameterized Queries (`?` or `:user_id`) + `password_verify()`.\n3. Client-side JavaScript validation is only for UX convenience; real authentication and validation MUST always run on the server."
memoryHook: "Client HTML/JS = polite receptionist checking if the form is blank; Server + Prepared SQL + Hash Verify = vault guard checking ID against a tamper-proof database."
version: 1
tags:
  - dbms
  - sql-injection
  - authentication
  - web-login
  - php
  - html
  - sonali-bank
  - written
---

## Problem Statement

**Write an appropriate program (client and database) using any programming language to implement a login page using User ID and Password.**

## Story Analogy: The Bank Receptionist vs. the Vault Guard

Imagine walking into a bank vault:
1. **The Client (HTML + JavaScript) is the polite receptionist at the front door.** She gives you a form with two boxes (`User ID` and `Password`) and checks that you did not hand in a blank sheet. Helpful for user experience -- but a determined burglar can walk right past her!
2. **The Server Backend (PHP / Python) is the armored glass booth.** It takes your filled slip over a sealed envelope (**HTTPS `POST`**), locks your input into safe compartments (**Prepared Statement** so you cannot sneak malicious instructions into the database), and asks the vault archive for your stored secret hash.
3. **The Database (SQL Table) is the sealed archive.** Instead of writing your actual password on paper (where a thief who steals the sheet learns everything), it stores only a **one-way cryptographic hash** (`bcrypt`/`Argon2`). The server hashes what you typed and checks if the fingerprints match!

## Architecture Flow

```
[ Browser (login.html) ]
   |  1. JS checks non-empty fields
   |  2. Sends HTTP POST (over HTTPS): user_id & password
   v
[ Backend Server (authenticate.php) ]
   |  3. Executes Parameterized SQL Query (prevents SQL Injection)
   v
[ Relational Database (MySQL / PostgreSQL) ]
   |  4. Returns password_hash for matching user_id
   v
[ Backend Server ]
   |  5. password_verify($inputPassword, $storedHash)
   |  6. Regenerates Session ID -> Redirects to Dashboard (or Error)
```

## Part 1: Database Schema (SQL)

Create a `users` table storing a unique `user_id` and a **hashed** password (never plaintext):

```sql
CREATE TABLE users (
    user_id       VARCHAR(50) PRIMARY KEY,
    full_name     VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    is_active     BOOLEAN NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Example user record (password_hash generated via bcrypt, e.g., PHP password_hash())
INSERT INTO users (user_id, full_name, password_hash)
VALUES ('emp_1042', 'Rahim Ahmed', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');
```

## Part 2: Client-Side Login Page (`login.html`)

Uses `method="POST"` (so credentials never appear in browser URL history) and lightweight JavaScript validation for immediate UX feedback:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Bank Portal Login</title>
  <style>
    body { font-family: Arial, sans-serif; display: grid; place-items: center; height: 100vh; }
    .card { border: 1px solid #ccc; padding: 24px; border-radius: 8px; width: 320px; }
    label, input { display: block; width: 100%; margin-bottom: 10px; }
    button { width: 100%; padding: 8px; cursor: pointer; }
  </style>
</head>
<body>
  <div class="card">
    <h2>User Login</h2>
    <form id="loginForm" action="authenticate.php" method="POST" onsubmit="return validateForm()">
      <label for="user_id">User ID:</label>
      <input type="text" id="user_id" name="user_id" autocomplete="username" required />

      <label for="password">Password:</label>
      <input type="password" id="password" name="password" autocomplete="current-password" required />

      <button type="submit">Login</button>
    </form>
  </div>

  <script>
    function validateForm() {
      const uid = document.getElementById("user_id").value.trim();
      const pwd = document.getElementById("password").value;

      if (uid === "" && pwd === "") {
        alert("User ID and Password fields cannot be empty.");
        return false;
      }
      if (uid === "") {
        alert("User ID is required.");
        return false;
      }
      if (pwd === "") {
        alert("Password is required.");
        return false;
      }
      return true;
    }
  </script>
</body>
</html>
```

## Part 3: Server-Side Database Verification (`authenticate.php`)

Connects via **PDO** using **prepared statements** (immune to SQL injection) and verifies the salted hash securely:

```php
<?php
declare(strict_types=1);
session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method Not Allowed');
}

$userId   = trim($_POST['user_id'] ?? '');
$password = $_POST['password'] ?? '';

// 1. Server-side validation (never rely on client JS alone)
if ($userId === '' || $password === '') {
    http_response_code(400);
    exit('User ID and Password are required.');
}

// 2. Database connection via PDO
$dsn = 'mysql:host=127.0.0.1;dbname=bank_portal;charset=utf8mb4';
$pdo = new PDO($dsn, 'db_app_user', getenv('DB_PASSWORD'), [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
]);

// 3. Parameterized query prevents SQL Injection
$stmt = $pdo->prepare(
    'SELECT user_id, full_name, password_hash, is_active
     FROM users
     WHERE user_id = :user_id
     LIMIT 1'
);
$stmt->execute([':user_id' => $userId]);
$user = $stmt->fetch();

// 4. Verify hash & active status using generic error message (prevents user enumeration)
if ($user && $user['is_active'] && password_verify($password, $user['password_hash'])) {
    session_regenerate_id(true); // Prevents Session Fixation
    $_SESSION['user_id']   = $user['user_id'];
    $_SESSION['full_name'] = $user['full_name'];
    header('Location: dashboard.php');
    exit;
}

http_response_code(401);
echo 'Invalid User ID or Password.';
```

## Why Every Security Detail Matters

| Design Choice | Security Vulnerability It Prevents |
|---|---|
| `method="POST"` over **HTTPS/TLS** | Prevents passwords leaking into browser history, server access logs, or network sniffers (`GET` exposes credentials in the URL). |
| **Prepared Statements (`:user_id`)** | Completely neutralizes **SQL Injection** (e.g., typing `' OR '1'='1` is treated as a literal username string, never executable SQL). |
| **`password_hash()` / `password_verify()`** | Protects user passwords with salted **bcrypt/Argon2** hashing if the database dump is ever stolen. |
| **Generic error message** (`Invalid User ID or Password`) | Prevents **Account Enumeration** (attackers cannot probe which User IDs exist). |
| **`session_regenerate_id(true)`** | Prevents **Session Fixation** attacks right after login. |

## Written Exam Angle (Full-Marks Structure)

1. Notice the question explicitly asks for **both client AND database** -- writing only an HTML form leaves half the marks on the table!
2. Always include three clearly labeled parts: **(1) SQL `CREATE TABLE users`**, **(2) HTML + JS `login.html`**, and **(3) Backend Database Auth (`authenticate.php` or Python Flask/SQLite)** using a **prepared statement** and **password hashing**.
3. Add a 3-bullet security note at the end (HTTPS + `POST`, Prepared Statements against SQLi, Hashed Passwords). Examiners for DBA posts love seeing security-first database code.

## Exam Tips & Common MCQ Traps

- **Never use `GET` for login forms:** `GET` appends `?user_id=...&password=...` directly into the URL, exposing credentials in browser history, proxies, and server logs.
- **Client-side validation is NOT security:** An attacker can bypass JavaScript instantly using `curl` or DevTools -- the backend must always re-validate inputs.
- **Never hash passwords with plain MD5 or SHA-1:** Fast unsalted hashes can be cracked in seconds with GPUs/rainbow tables; always cite **bcrypt**, **Argon2id**, or **scrypt**.
