export const site = {
  name: "Pousada Recanto na Mata",
  domain: "https://recantonamata.com.br",
  locale: "pt-BR",
  description:
    "Pousada em Costa Dourada, Mucuri - BA. Suítes com café da manhã e chalé equipado para até 8 pessoas. Consulte disponibilidade pelo WhatsApp.",
  location: {
    street: "Carolina Venâncio de Sousa, n° 10",
    district: "Costa Dourada",
    city: "Mucuri",
    state: "Bahia",
    stateCode: "BA",
    region: "Costa Dourada",
    country: "Brasil",
    postalCode: "45930-000",
    fullAddress:
      "Carolina Venâncio de Sousa, n° 10 - Costa Dourada, Mucuri - BA, 45930-000",
    mapsUrl: "https://maps.app.goo.gl/HdnWyYgFtgaXMwo77",
    mapsEmbed:
      "https://www.google.com/maps?q=Carolina+Venancio+de+Sousa+10+Costa+Dourada+Mucuri+BA+45930-000&output=embed",
  },
  contact: {
    // Número informado na especificação (plan.md). Confirmar antes da publicação.
    whatsappNumber: "5531999763333",
    whatsappDisplay: "+55 (31) 99976-3333",
    instagramUrl: "https://www.instagram.com/recantonamata.praia/",
    instagramHandle: "@recantonamata.praia",
  },
} as const;

export type WhatsAppContext = "geral" | "suites" | "chale" | "localizacao";

const messages: Record<WhatsAppContext, string> = {
  geral:
    "Olá! Gostaria de consultar disponibilidade e valores na Pousada Recanto na Mata.",
  suites:
    "Olá! Gostaria de consultar disponibilidade e valores das suítes da Pousada Recanto na Mata.",
  chale:
    "Olá! Gostaria de consultar disponibilidade e valores do chalé da Pousada Recanto na Mata.",
  localizacao:
    "Olá! Gostaria de saber como chegar na Pousada Recanto na Mata.",
};

export function getWhatsAppUrl(context: WhatsAppContext = "geral"): string {
  const text = encodeURIComponent(messages[context]);
  return `https://wa.me/${site.contact.whatsappNumber}?text=${text}`;
}
