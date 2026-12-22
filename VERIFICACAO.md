# Verificação

- `npm ci`, `npm run build` e `npm run typecheck` executados localmente sem erros (22/12/2026).
- Hero inspecionado em prints desktop (1440×900) e mobile (390×844): nav limpo, sem sombra/gradiente escuro atrás do header, rosto livre e CTA visível.
- Busca textual no projeto sem nomes, números ou cidade de profissionais anteriores nem da referência do template.
- Workflow `.github/workflows/verify.yml` valida build, typecheck e interface (Chromium + axe, contraste do hero, menu, teclado e movimento reduzido) a cada push.
- Pendência conhecida: número de WhatsApp não confirmado (ver README); CTAs apontam para o link público da bio.
