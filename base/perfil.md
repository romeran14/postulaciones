# Perfil — Romeran Rodriguez

> Single source of truth for language and tone. Edit this file to change defaults.

- `english_level`: C1
- `spanish`: nativo (no level applies)
- `default_answer_language`: match the job posting or form language
- `tone`: professional, direct, no filler
- `seniority`: Senior
- `salary_expectation`: 1000–3000 USD brutos (varía según exigencias de la postulación y ubicación geográfica)
- `remote_policy`: siempre remoto si la vacante es fuera de Venezuela
- `primary_model`: `opencode-go/qwen3.7-plus`
- `fallback_model`: `opencode-go/deepseek-v4-pro`
- `mechanical_model`: `opencode-go/deepseek-v4-flash` (classifying, saving Q&A)
- `cv_source`: `cv/cv-base.md`
- `cv_html`: `cv/cv-out/cv-Romeran-Rodriguez.html`
- `cv_css`: `cv/cv-out/cv-style.css`
- `cv_pdf_workflow`: run `npm run cv` from postulaciones/ (generates HTML + PDF via puppeteer)

## Per-postulation override

Any folder under `borradores/<company>-<role>/` may contain a `perfil-override.md`
with a different `english_level` or tone. Overrides never change this file.
