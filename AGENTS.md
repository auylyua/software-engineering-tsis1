# Agent instructions
- Read docs/requirements.md, backlog.md, content.md, privacy-review.md, asset-inventory.md, design-decisions.md and diagrams before editing.
- Scope: static portfolio, no backend, authentication, forms, tracking, remote dependencies or invented achievements. English/Russian/Kazakh (en/ru/kk). Preserve factual content and stable requirement IDs.
- Use semantic HTML, CSS, JS, separate translations; system fonts supporting Cyrillic/Kazakh. Accessible keyboard navigation, focus, alt text, reduced motion; responsive 320–1920px.
- Do not read or publish private-assets/ or private-evidence/ unless owner explicitly asks for local preview preparation. Do not copy private images into public files. Use labeled placeholders pending approval. No secrets or grade/ID details.
- Keep Git changes small; report actual commands and outcomes. Never fabricate test passes, approvals, timestamps, evidence or commits. Do not deploy or push without owner action.
- Local run after implementation: python -m http.server 8000 --bind 127.0.0.1 (local only, preferably serve only public files). Check JS syntax with node --check if available; execute tests only if tools exist. Log limitations.
- Acceptance: AC-01–08 in requirements; review against all FR/NFR and tests/test-plan.md. Preserve first usable output before improving.
