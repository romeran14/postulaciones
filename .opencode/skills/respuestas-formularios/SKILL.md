---
name: respuestas-formularios
description: "Trigger: formulario, job application, cover letter, entrevista, postulación. Answer forms from CV with save check."
license: Apache-2.0
metadata:
  author: "romeran"
  version: "1.0"
---

## Activation Contract

Use this skill when answering job forms, tailoring letters, or prepping
interviews for Romeran Rodriguez.

## Hard Rules

- Read `base/perfil.md` and `base/respuestas-base.md` before drafting.
- Reuse approved answers verbatim when the question matches; adapt only the
  company-specific parts.
- Default to limit-to-knowledge on gaps; the invent-vs-limit gate is mandatory.
- End every answer with the save check; never auto-save.
- Match form language; English at the configured level, Spanish native.

## Decision Gates

| Situation | Action |
|---|---|
| Question matches an approved pair | Reuse it, adjust company details only |
| Question is new but covered by CV | Draft from CV facts, then save check |
| Question outside experience | Ask invent vs limit before drafting |
| Motivation question | Research company site first, cite facts |
| Character limit given | Respect it, offer a shorter variant |

## Execution Steps

1. Load profile, CV facts, and approved answers.
2. Draft in the required language and length.
3. State which source file each claim comes from.
4. Ask the save check with company and date.
5. Append only on confirmation.

## Output Contract

Return:
- The drafted answer.
- Sources used (file names).
- The save-check question.
