# Security Architecture & OWASP Controls

| OWASP Control Area | Implementation in StackCraft LMS | Verification |
|---|---|---|
| **Password Storage** | Node `crypto.scryptSync` (64-byte derived key) + unique 16-byte random salt per user + `crypto.timingSafeEqual` verification. Zero plaintext or MD5/SHA1 passwords. | Automated unit test #2 |
| **Session Management** | 32-byte cryptographically random token; only its SHA-256 hash is stored in `sessions`. Delivered via `HttpOnly`, `SameSite=Lax`, `Path=/`, `Secure` (prod) cookie. Password reset revokes all active sessions transactionally. | Automated test #3 |
| **RBAC & Broken Access Control (IDOR)** | `roles` table (`student`, `instructor`, `admin`). Every admin endpoint checks `401` then `403`. Every personal mutation (`notes`, `goals`, `progress`, `bookmarks`) derives `user_id` strictly from the server session and filters `WHERE user_id = ?`. | Automated tests #3 & #5 |
| **SQL Injection Prevention** | 100% parameterized prepared statements (`db.prepare(...).run/get/all(...)`) across every query in `src/lib/auth.ts`, `src/lib/lms-service.ts`, and `src/lib/content-importer.ts`. Zero string-concatenated user input in SQL. | Code audit + tests #4–#7 |
| **XSS & Unsafe URL Protection** | React auto-escaping everywhere (zero `dangerouslySetInnerHTML`). `sanitizeUrl()` rejects `javascript:`, `data:`, and non-HTTP(S) schemes on external resources, video embeds, and project repo/demo URLs. | Automated tests #2 & #6 |
| **CSRF Defense** | `SameSite=Lax` session cookies + `verifySameOrigin()` origin/host check on all mutating `POST`/`PATCH`/`DELETE` routes. | Enforced on all mutation routes |
| **Rate Limiting** | In-memory sliding-window rate limiter on `/api/auth/register`, `/api/auth/login`, `/api/auth/reset-password`, and `/api/practice/submit`. | Automated test #2 |
| **Safe Practice Execution** | Coding exercises use isolated code-review & rubric self-assessment mode rather than unsafe `eval()` or unsandboxed `child_process` execution on the app server. | Architectural control |
| **HTTP Security Headers** | `next.config.ts` sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`. | Configured in `next.config.ts` |
