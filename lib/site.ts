export const site = {
  name: "Tatiana Silveira",
  profession: "Nutricionista",
  title: "Tatiana Silveira | Nutricionista em Aracaju e on-line",
  // TODO: confirmar o número de WhatsApp com a profissional. O link público
  // da bio do Instagram (bio.site/nutritatisilveira) leva a um botão
  // "Fale Comigo | WhatsApp" (api.whatsapp.com/message/...) que não expõe
  // o número. Enquanto isso, os CTAs apontam para o link real da bio.
  phone: "",
  displayPhone: "WhatsApp pelo link da bio",
  contactUrl: "https://bio.site/nutritatisilveira",
  instagram: "https://www.instagram.com/nutritatisilveira/",
  instagramHandle: "@nutritatisilveira",
  description:
    "Tatiana Silveira, nutricionista em Aracaju/SE com atendimento on-line. Hipertrofia, emagrecimento e estética com planos alimentares individuais. Agendamento pelo link da bio.",
};

export function whatsappLink(
  message = "Olá, Tatiana! Gostaria de agendar uma consulta de nutrição. Quais horários estão disponíveis?",
) {
  if (!site.phone) return site.contactUrl;
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}
