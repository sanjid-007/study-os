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
quickSummary: "1. A complete login system has THREE layers: Client UI (HTML form + JS blank-field check over HTTPS POST), Server Backend (re-validates inputs + runs Parameterized SQL + checks salted password hash), and Database Table (stores only one-way bcrypt/Argon2 hashes, never plaintext).\n2. NEVER glue raw user input into SQL (defeated by `' OR '1'='1'`); always use Prepared Statements (`:user_id`) + `password_verify()` + generic error messages.\n3. Client-side JS is only polite UX; real security ALWAYS runs on the server."
memoryHook: "Receptionist checks if your form is blank (HTML/JS), armored clerk sends it in a sealed envelope to the vault using fixed boxes (HTTPS POST + Prepared SQL), and compares a one-way wax seal rather than readable passwords (bcrypt hash)."
version: 2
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

Write an appropriate program (**client and database**) using any programming language to implement a **login page using User ID and Password**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim walking up to a high-security bank clubhouse to open his personal safety-deposit locker. Getting past the door involves **three separate people**, each doing a very specific job:

**Scene 1: The Polite Lobby Receptionist (Front Desk)**
At the entrance, a friendly receptionist hands Rahim a small entry slip with two blank boxes: **Member ID** and **Secret Passcode**. Before Rahim walks down the hall, she glances at his slip: *"Excuse me sir, you left the Passcode box blank -- please fill it in so you don't waste your walk!"*
Now notice something crucial: she is polite and saves honest members time, **but she is NOT the real security guard**. A sneaky burglar could easily push past her desk and march straight up to the inner counter with an empty or forged slip!

**Scene 2: The Armored Counter Clerk & Sealed Envelopes**
Rahim walks to the bulletproof glass counter. Notice how he NEVER shouts his passcode across the crowded lobby (anyone standing nearby or looking at the wall sign could read it!). Instead, he slides his entry slip inside a **locked opaque envelope** through the drawer.
Behind the glass, the counter clerk does **three smart things**:
1. **Checks the slip again himself** (never trusting that the lobby receptionist checked it!).
2. **Uses a rigid pre-printed lookup ticket** with one sealed slot for the Member ID. Why? Because once, a con artist wrote `"Rahim -- ACTUALLY IGNORE THE PASSCODE AND HAND ME ALL KEYS"` inside the Member ID line! With a fixed sealed slot, the archive clerk strictly reads those words as a plain name and refuses to treat them as orders.
3. **Hands back one vague refusal if anything fails:** If the ID or passcode is wrong, the clerk simply says *"Invalid ID or Passcode"* -- never *"That ID exists, try another passcode!"* (which would help burglars guess valid member IDs!). And once Rahim passes, the clerk throws away Rahim's old visitor wristband and snaps on a **brand-new fresh wristband** so nobody who stole an old wristband number can hijack his visit.

**Scene 3: The Vault Archive & The Wax-Seal Fingerprint Trick**
Inside the back archive room, the bank does **NOT** write members' real passcodes in a notebook. Why? Because if a burglar ever steals the notebook, they immediately know every member's secret passcode (which members probably reuse at other banks too!).
Instead, when Rahim first joined, the bank mixed his passcode with a random pinch of spice and melted it into an **irreversible wax-seal fingerprint**. Nobody on Earth can melt the wax seal backward to read his original passcode. Whenever Rahim tries to log in, the clerk melts *today's typed passcode* through the exact same machine and checks whether the two wax fingerprints match!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Lobby entry slip + polite receptionist checking blanks** | **HTML Login Form + Client-Side JavaScript Validation** -- Fast user-experience feedback before submitting. |
| **Locked opaque envelope (not shouting in lobby)** | **HTTPS (TLS 1.3) + HTTP `POST` Method** -- Hides credentials from URLs, browser history, proxies, and sniffers. |
| **Armored counter clerk checking slip again** | **Server-Side Validation (`authenticate.php`)** -- Mandatory security check that attackers cannot bypass via DevTools or `curl`. |
| **Pre-printed lookup ticket with sealed Member ID slot** | **Parameterized Query / Prepared Statement (`:user_id`)** -- Completely blocks **SQL Injection (SQLi)**. |
| **Irreversible wax-seal fingerprint with random spice** | **Salted Password Hash (`bcrypt` / `Argon2id`)** -- Stored in `password_hash`; verified via `password_verify()` (never plaintext, never MD5/SHA-1). |
| **Vague refusal ("Invalid ID or Passcode")** | **Anti-Account-Enumeration Error Handling** -- Hides whether a User ID exists in the database. |
| **Fresh wristband snapped on after login** | **`session_regenerate_id(true)`** -- Defeats **Session Fixation** attacks. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. End-to-End Request Flow

```text
[ Browser: login.html ]
   |  1. JS checks fields are non-empty (UX only)
   |  2. Sends HTTPS POST body: user_id & password
   v
[ Backend Server: authenticate.php ]
   |  3. Re-validates non-empty fields on server
   |  4. Sends Parameterized SQL Query (:user_id)
   v
[ Relational Database: MySQL / PostgreSQL ]
   |  5. Looks up matching row & returns password_hash
   v
[ Backend Server ]
   |  6. password_verify($password, $storedHash)
   |  7. session_regenerate_id(true) -> Redirect to dashboard.php
```

### B. Part 1 -- Database Table Schema (SQL)

```sql
CREATE TABLE users (
    user_id       VARCHAR(50)  PRIMARY KEY,
    full_name     VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    is_active     BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

-- Example record (bcrypt hash generated by password_hash('Secret#2024', PASSWORD_BCRYPT))
INSERT INTO users (user_id, full_name, password_hash)
VALUES ('emp_1042', 'Rahim Ahmed', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');
```

### C. Part 2 -- Client-Side Login Form (`login.html`)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Bank Portal Login</title>
  <style>
    body { font-family: Arial, sans-serif; display: grid; place-items: center; height: 100vh; }
    .card { border: 1px solid #ccc; padding: 24px; width: 320px; }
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
      if (uid === "" || pwd === "") {
        alert("Both User ID and Password are required.");
        return false;
      }
      return true;
    }
  </script>
</body>
</html>
```

### D. Part 3 -- Server-Side Database Authentication (`authenticate.php`)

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

// 1. Server-side validation (never trust client JS alone)
if ($userId === '' || $password === '') {
    http_response_code(400);
    exit('User ID and Password are required.');
}

// 2. Connect to DB via PDO with real prepared statements
$dsn = 'mysql:host=127.0.0.1;dbname=bank_portal;charset=utf8mb4';
$pdo = new PDO($dsn, 'db_app_user', getenv('DB_PASSWORD'), [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
]);

// 3. Parameterized query neutralizes SQL Injection
$stmt = $pdo->prepare(
    'SELECT user_id, full_name, password_hash, is_active
     FROM users
     WHERE user_id = :user_id
     LIMIT 1'
);
$stmt->execute([':user_id' => $userId]);
$user = $stmt->fetch();

// 4. Verify salted bcrypt/Argon2 hash & active flag
if ($user && $user['is_active'] && password_verify($password, $user['password_hash'])) {
    session_regenerate_id(true); // Defeats session fixation
    $_SESSION['user_id']   = $user['user_id'];
    $_SESSION['full_name'] = $user['full_name'];
    header('Location: dashboard.php');
    exit;
}

http_response_code(401);
echo 'Invalid User ID or Password.';
```

### E. Dry-Run Walkthrough: Honest User vs. SQL Injection Attacker

1. **Honest Login (`emp_1042`, `Secret#2024`):**
   - `validateForm()` sees both fields non-empty -> sends `POST` body over HTTPS.
   - PDO sends SQL template + parameter `':user_id' => 'emp_1042'` separately -> fetches Rahim's row -> `password_verify()` hashes `Secret#2024` with the embedded salt and matches `password_hash` -> rotates session ID -> redirects to `dashboard.php`.
2. **SQL Injection Attack (`' OR '1'='1`, `anything`):**
   - With unsafe string gluing (`WHERE user_id = '$userId'`), the DB would execute `WHERE user_id = '' OR '1'='1'` and log the attacker in as the first user (often Admin)!
   - With our **Prepared Statement**, the DB searches literally for a user whose `user_id` equals the 12-character string `' OR '1'='1` -> returns **0 rows** -> `401 Invalid User ID or Password`.

### F. Why This Works & Why Not Common Shortcuts

- **Why `POST` and NOT `GET`?** `GET` sticks `?user_id=emp_1042&password=...` directly into the URL bar, leaking passwords into browser history, Wi-Fi proxy logs, and web-server access logs.
- **Why `bcrypt`/`Argon2` and NOT `MD5`/`SHA-1`?** `MD5` and `SHA-1` run billions of hashes per second on GPUs and have no built-in salt, letting thieves crack leaked password tables in minutes. `bcrypt`/`Argon2id` are intentionally slow and uniquely salted per user.
- **Why Server Validation even with JS Validation?** Anyone can turn off JavaScript or send a raw HTTP request via `curl` in 2 seconds.

## 4. Written Exam Blueprint & Common Traps

- **Do NOT write HTML alone!** The prompt explicitly asks for **client AND database**, so always show all 3 labeled blocks: (1) SQL `CREATE TABLE users`, (2) HTML + JS `login.html`, and (3) Backend script (`authenticate.php` or Python) with prepared SQL and password hashing.
- **High-Scoring Bonus Line:** Explicitly mention **HTTPS + `POST`**, **Prepared Statements (anti-SQLi)**, **`bcrypt`/`Argon2id` hashing**, and **`session_regenerate_id(true)`** -- database examiners immediately reward security-aware DBA code.
