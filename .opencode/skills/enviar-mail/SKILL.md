---
name: enviar-mail
description: "Trigger: enviar mail, send email, contact recruiter, correo postulación, follow-up email. Send job-application emails via SMTP with dry-run preview and approval gate."
license: Apache-2.0
metadata:
  author: "romeran"
  version: "1.0"
---

## Activation Contract

Use this skill when the user wants to send a job-application email, follow-up,
cover letter, or any recruiter-contact email.

## Prerequisites

- `gws` is NOT used. Email goes through `send-mail.mjs` (nodemailer + Gmail SMTP).
- Credentials live in `.env` (GMAIL_USER + GMAIL_APP_PASSWORD). NEVER read or
  print them.

## Workflow

1. **Extract the recipient** from the image, text, or posting the user provides.
   NEVER invent an address. If it is unclear, ask.
2. **Draft subject + body** from the knowledge base, in the posting's language,
   at the configured English level (see `base/perfil.md`).
3. If `cv/cv-base.md` changed since the last PDF, regenerate with `npm run cv`
   first.
4. **Write the body to a temp file** — this avoids shell argument parsing
   breaking on newlines (PowerShell truncates `--body` at the first `\n`):
   ```bash
   # Write body to a temp file (UTF-8)
   $bodyFile = "$env:TEMP\email-body-$(Get-Random).txt"
   Set-Content -Path $bodyFile -Value @"
   <BODY CONTENT HERE>
   "@ -Encoding UTF8
5. **Preview with `--dry-run`** — no credentials involved, nothing sent:
   ```bash
   npm run mail -- --to <EMAIL> --subject "<SUBJECT>" --body "<BODY>" \
     --attach cv/cv-out/fullstack/cv-Romeran-Rodriguez.pdf --dry-run
   ```
6. Show the user: recipient, subject, body, and attachment. **Ask for explicit
   approval.**
7. Only after a clear yes, run the **real send** (same command, without
   `--dry-run`):
   ```bash
   npm run mail -- --to <EMAIL> --subject "<SUBJECT>" --body "<BODY>" \
     --attach cv/cv-out/fullstack/cv-Romeran-Rodriguez.pdf
   ```

## Decision Gates

| Situation | Action |
|---|---|
| Recipient is clear from the posting | Use it directly, confirm out loud |
| Recipient is missing or ambiguous | Ask the user before drafting |
| Character limit given | Respect it, offer a shorter variant |
| User says "borrador" or "draft" | Use `--dry-run` + show, then real send on approval |
| User says "envía ya" with full details | Still show summary + ask yes/no |

## Pre-Send Validation Gate (MANDATORY)

Before executing the real send command (without `--dry-run`), verify ALL of these:

| Check | Action if FAIL |
|---|---|
| User requested changes to the body | ABORT send. Update body-file first, show new dry-run, wait for explicit approval. |
| Body-file was modified since last dry-run | Re-run dry-run, show updated preview, wait for approval. |
| User said "yes" / "send it" but file is stale | ABORT. Say: "The file still has the old text. Let me update it first and show you the corrected draft." |
| No dry-run was shown for current body-file | Run dry-run first, never send blind. |

**Hard rule:** If the user asked to remove/change something and you haven't updated the body-file and shown the new dry-run, NEVER execute the real send command — even if the user says "send it". Always say: "Let me update the file with your changes first, then I'll show you the corrected draft before sending."

## Output Contract

Return:
- The proposed subject and body.
- The attachment path.
- The `--dry-run` output.
- The explicit "send?" question.

## Security rules

- NEVER read, print, or mention `.env` contents. The script loads credentials.
- Attach ONLY `cv/cv-out/fullstack/cv-Romeran-Rodriguez.pdf` (or the appropriate variant: `frontend/`, `es/`, or `mobile/`). No other files.
- If auth fails, tell the user to check 2FA / app password — do NOT retry in
  a loop or touch credentials.
