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
- `cv_html`: `cv/cv-out/fullstack/cv-Romeran-Rodriguez.html`
- `cv_css`: `cv/cv-out/cv-style.css`
- `cv_pdf_workflow`: run `npm run cv` from postulaciones/ (generates HTML + PDF via puppeteer)
- `cv_frontend_source`: `cv/cv-base-frontend.md`
- `cv_frontend_pdf`: `cv/cv-out/frontend/cv-Romeran-Rodriguez.pdf`
- `cv_es_source`: `cv/cv-base-es.md`
- `cv_es_pdf`: `cv/cv-out/es/cv-Romeran-Rodriguez.pdf`
- `cv_default`: `cv/cv-out/fullstack/cv-Romeran-Rodriguez.pdf` (inglés, fullstack)
- `cv_mobile_source`: `cv/cv-base-mobile.md`
- `cv_mobile_pdf`: `cv/cv-out/mobile/cv-Romeran-Rodriguez.pdf`
- `cv_selection_rule`: usar `cv/cv-out/frontend/cv-Romeran-Rodriguez.pdf` para postulaciones de frontend puro o WordPress. Usar `cv/cv-out/es/cv-Romeran-Rodriguez.pdf` solo cuando se pida explícitamente en español. Usar `cv/cv-out/mobile/cv-Romeran-Rodriguez.pdf` para roles mobile. Por defecto siempre el CV en inglés fullstack.

## Per-postulation override

Any folder under `borradores/<company>-<role>/` may contain a `perfil-override.md`
with a different `english_level` or tone. Overrides never change this file.
