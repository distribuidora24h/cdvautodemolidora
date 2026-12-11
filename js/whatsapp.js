/* Configurações do site e integração com WhatsApp.
   Preencha os campos abaixo quando os dados oficiais forem fornecidos. */
const SITE_CONFIG = {
  whatsappNumber: "",        // Formato internacional, só dígitos. Ex.: 5511900000000
  whatsappLabel: "",         // Texto exibido. Ex.: (11) 90000-0000
  phone: "",
  address: "",
  hours: "",
  mapEmbedUrl: "",           // URL de incorporação do Google Maps (iframe src)
  socials: [],               // Ex.: [{ label: "Instagram", url: "https://..." }]
  defaultMessage: "Olá! Gostaria de solicitar um orçamento na CDV Auto Demolidora."
};

function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(message || SITE_CONFIG.defaultMessage);
  const number = String(SITE_CONFIG.whatsappNumber).replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}

function openWhatsApp(message) {
  if (!SITE_CONFIG.whatsappNumber) {
    console.warn("CDV: defina SITE_CONFIG.whatsappNumber em js/whatsapp.js");
  }
  window.open(buildWhatsAppUrl(message), "_blank", "noopener");
}

function productMessage(name) {
  return `Olá! Encontrei a peça ${name} no catálogo da CDV Auto Demolidora e gostaria de consultar disponibilidade e valor.`;
}
