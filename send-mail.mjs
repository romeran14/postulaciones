import { readFileSync, existsSync, statSync } from "node:fs";
import { resolve, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import nodemailer from "nodemailer";

const __dirname = dirname(fileURLToPath(import.meta.url));

const USAGE = `Usage:
  node send-mail.mjs --to <EMAIL> --subject <SUBJECT> (--body <TEXT> | --body-file <PATH>)
                     [--attach <PATH> ...] [--cc <EMAILS>] [--bcc <EMAILS>] [--dry-run]

Options:
  --to          Recipient email address (required)
  --subject     Email subject (required)
  --body        Plain-text body (\\n for newlines)
  --body-file   Read body from a UTF-8 file
  --attach      Attachment path (repeatable)
  --cc, --bcc   Comma-separated addresses
  --dry-run     Print the message and exit WITHOUT sending (no credentials needed)

Exit codes: 0 ok | 1 send error | 2 missing credentials | 3 invalid arguments`;

function fail(code, msg) {
  console.error(`ERROR: ${msg}`);
  process.exit(code);
}

function parseArgs(argv) {
  const args = { attach: [] };
  const valueOf = (flag, i) => {
    const v = argv[i + 1];
    if (v === undefined) fail(3, `missing value for ${flag}`);
    return v;
  };
  for (let i = 0; i < argv.length; i++) {
    switch (argv[i]) {
      case "--to": args.to = valueOf("--to", i); i++; break;
      case "--subject": args.subject = valueOf("--subject", i); i++; break;
      case "--body": args.body = valueOf("--body", i); i++; break;
      case "--body-file": args.bodyFile = valueOf("--body-file", i); i++; break;
      case "--attach": args.attach.push(valueOf("--attach", i)); i++; break;
      case "--cc": args.cc = valueOf("--cc", i); i++; break;
      case "--bcc": args.bcc = valueOf("--bcc", i); i++; break;
      case "--dry-run": args.dryRun = true; break;
      case "--help": case "-h": console.log(USAGE); process.exit(0);
      default: fail(3, `unknown flag: ${argv[i]}\n\n${USAGE}`);
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));

// --- Validation ---
if (!args.to) fail(3, "--to is required\n\n" + USAGE);
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(args.to)) fail(3, `invalid --to address: ${args.to}`);
if (!args.subject) fail(3, "--subject is required");
if (args.body && args.bodyFile) fail(3, "use --body OR --body-file, not both");
if (!args.body && !args.bodyFile) fail(3, "one of --body / --body-file is required");
if (args.bodyFile && !existsSync(args.bodyFile)) fail(3, `body file not found: ${args.bodyFile}`);
for (const p of args.attach) {
  if (!existsSync(p)) fail(3, `attachment not found: ${p}`);
}

const body = args.bodyFile
  ? readFileSync(args.bodyFile, "utf-8")
  : args.body.replace(/\\n/g, "\n");

// --- Dry run: print and exit, no credentials involved ---
if (args.dryRun) {
  console.log("=== DRY RUN — nothing sent ===");
  console.log(`To:      ${args.to}`);
  if (args.cc) console.log(`Cc:      ${args.cc}`);
  if (args.bcc) console.log(`Bcc:     ${args.bcc}`);
  console.log(`Subject: ${args.subject}`);
  if (args.attach.length) {
    console.log("Attachments:");
    for (const p of args.attach) {
      console.log(`  - ${resolve(p)} (${(statSync(p).size / 1024).toFixed(1)} KB)`);
    }
  }
  console.log("--- Body ---");
  console.log(body);
  console.log("=== end dry run ===");
  process.exit(0);
}

// --- Real send: credentials required, loaded by the script only ---
try {
  process.loadEnvFile(resolve(__dirname, ".env"));
} catch {
  // .env missing — credentials may come from the real environment
}

const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
  fail(2, "GMAIL_USER / GMAIL_APP_PASSWORD not set (check your .env)");
}

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
});

try {
  const info = await transporter.sendMail({
    from: `"Romeran Rodriguez" <${GMAIL_USER}>`,
    to: args.to,
    cc: args.cc,
    bcc: args.bcc,
    subject: args.subject,
    text: body,
    attachments: args.attach.map((p) => ({ path: resolve(p), filename: basename(p) })),
  });
  console.log(`SENT messageId=${info.messageId} accepted=${info.accepted.join(",")}`);
} catch (err) {
  // Never log credentials; err.message from SMTP contains no secrets.
  fail(1, `send failed: ${err.message}`);
}
