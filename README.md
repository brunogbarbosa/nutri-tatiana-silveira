# Tatiana Silveira | Nutricionista em Aracaju e on-line

Site editorial de Tatiana Silveira (@nutritatisilveira), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta os focos do atendimento — hipertrofia, emagrecimento e estética, com planos alimentares individuais —, o processo de agendamento, respostas a dúvidas e o contato. Atendimento on-line, nutricionista em Aracaju/SE, conforme o perfil público dela.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- **WhatsApp não confirmado**: o link público da bio do Instagram (bio.site/nutritatisilveira) leva a um botão "Fale Comigo | WhatsApp" (api.whatsapp.com/message/...) que não expõe o número. Os CTAs apontam para o link real da bio; confirmar o número com a profissional e preencher `phone`/`displayPhone` em `lib/site.ts` (TODO marcado no arquivo).
- Aracaju/SE, atendimento on-line, hipertrofia, emagrecimento, estética e planos individuais conforme nome e bio do perfil público.
- CRN, endereço do consultório, atendimento presencial e valores não confirmados — não afirmados no site.
- Paleta extraída das fotos públicas dela (verde profundo #143327/#1f4a38, blush #e3a7b8 e creme) — interpretação visual.
- Monograma "TS" vetorial criado para este site (não é logo oficial); substituir pelo arquivo oficial se ela fornecer.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: WhatsApp, CRN, endereço, valores e textos antes da divulgação oficial.
