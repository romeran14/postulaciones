# Job Application Assistant

An AI-powered job application assistant built with [OpenCode](https://opencode.ai). It manages CV generation, answers application forms, sends emails, and helps with interview preparation — all from a single conversational interface.

## What It Does

| Capability | Description |
|---|---|
| **CV Management** | Edit the source CV in Markdown (`cv/cv-base.md`), run `npm run cv` to generate a Harvard-style HTML and PDF |
| **Form Answers** | The agent reads your CV and experience to answer job application questions consistently |
| **Email Sending** | Draft and send application emails via Gmail SMTP with dry-run preview before sending |
| **Interview Prep** | Practice common questions with answers grounded in your actual experience |
| **Knowledge Base** | Approved Q&A pairs are saved and reused across applications |

## Project Structure

```
postulaciones/
├── .opencode/
│   ├── agents/
│   │   └── job-assistant.md      # Agent configuration & permissions
│   └── skills/
│       ├── enviar-mail/           # Email sending skill (SMTP)
│       └── respuestas-formularios/ # Form answering skill
├── base/
│   ├── perfil.md                  # Language, tone, and model settings
│   ├── experiencia.md             # Work experience details
│   ├── preguntas-recurrentes.md   # Common interview questions
│   ├── respuestas-base.md         # Approved Q&A pairs
│   ├── mails.md                   # Email templates
│   └── videos.md                  # Video transcripts
├── borradores/                    # Per-company postulation drafts
├── cv/
│   ├── cv-base.md                 # CV source of truth (Markdown)
│   ├── cv-out/                    # Generated HTML, PDF, and CSS
│   └── originales/                # Original CV files (read-only)
├── generate-cv.mjs                # CV generator (Markdown → HTML → PDF)
├── send-mail.mjs                  # Email sender (Nodemailer + Gmail SMTP)
├── opencode.json                  # OpenCode configuration
└── package.json
```

## How It Works

### 1. CV Pipeline

Edit `cv/cv-base.md` (Markdown with embedded HTML for styled sections), then:

```bash
npm run cv
```

This generates:
- `cv/cv-out/cv-Romeran-Rodriguez.html` — Harvard-style HTML
- `cv/cv-out/cv-Romeran-Rodriguez.pdf` — Print-ready PDF (Letter format)

The CSS (`cv/cv-out/cv-style.css`) controls all styling: serif fonts, centered header, section rules, and compact layout.

### 2. Email Sending

The agent can draft and send application emails via Gmail SMTP:

```bash
# Preview (no email sent)
npm run mail -- --to recruiter@company.com --subject "Full Stack Developer Application" \
  --body-file body.txt --attach cv/cv-out/cv-Romeran-Rodriguez.pdf --dry-run

# Send for real
npm run mail -- --to recruiter@company.com --subject "Full Stack Developer Application" \
  --body-file body.txt --attach cv/cv-out/cv-Romeran-Rodriguez.pdf
```

Requires a `.env` file with `GMAIL_USER` and `GMAIL_APP_PASSWORD` (never committed).

### 3. Agent Configuration

The agent (`job-assistant`) is configured in `.opencode/agents/job-assistant.md`:

- **Model**: Qwen 3.7 Plus (primary), DeepSeek V4 Pro (fallback)
- **Temperature**: 0.3 (consistent, factual answers)
- **Permissions**: Read-mostly, can edit CV and base files, restricted bash access
- **Language**: Matches the job posting language (English C1 / Spanish native)

### 4. Knowledge Base

| File | Purpose |
|---|---|
| `base/perfil.md` | Language level, tone, model preferences |
| `base/experiencia.md` | Detailed work experience |
| `base/respuestas-base.md` | Approved Q&A pairs for forms |
| `base/preguntas-recurrentes.md` | Common interview questions |
| `base/videos.md` | Video transcripts for media questions |

## Setup

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` with Gmail credentials:
   ```
   GMAIL_USER=your@email.com
   GMAIL_APP_PASSWORD=your-app-password
   ```
4. Install OpenCode and configure the agent
5. Start chatting with the assistant

## Security

- `.env` is gitignored — credentials never leave your machine
- The agent cannot read `.env` or any credential files
- Email preview (`--dry-run`) works without credentials
- CV originals are read-only

## Tech Stack

- **AI Framework**: [OpenCode](https://opencode.ai)
- **CV Generation**: Puppeteer + Marked (Markdown → HTML → PDF)
- **Email**: Nodemailer + Gmail SMTP
- **Styling**: Custom CSS (Harvard-style, ATS-safe)

## License

ISC
