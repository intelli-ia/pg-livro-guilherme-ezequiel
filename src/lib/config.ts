export const BOOK_TITLE = "O Preço da Liderança";
export const AUTHOR = "Guilherme Ezequiel";

export const CHECKOUT_URL = "https://pay.hotmart.com/G108218108E?checkoutMode=10&_gl=1*1irqlu1*_gcl_aw*R0NMLjE3OTI1ODY1NDkuRUFJYUlRb2JDaE1JeVlIU3JaSExsd01WdEZSSUFCMWI0Q1liRUFBWUFTQUFFZ0pUUFBEX0J3RQ..*_gcl_au*MTQyMzA1NDY5Mi4xNzkyNTg2NTUw*FPAU*MTQyMzA1NDY5Mi4xNzkyNTg2NTUw*_ga*MTcwMzk0MDMyNi4xNzkyNTg2NTQ5*_ga_GQH2V1F11Q*czE3OTYxNTkxMjMkbzE3JGcxJHQxNzk2MTU5NTMxJGo1MCRsMSRoMjQyNDkyMzUx&bid=1796159542583";

// TODO: trocar pelo número real do WhatsApp do cliente (DDI + DDD + número, só dígitos)
const WHATSAPP_PHONE = "5500000000000";
export const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(
  "Olá! Tenho uma dúvida sobre o livro O Preço da Liderança",
)}`;

// Valor do livro: de R$ 147 por R$ 97 (confirmado pelo cliente em 01/12).
// Parcelamento: preencher quando o valor das parcelas de R$ 97 for definido na Hotmart (vazio = não exibe).
export const PRICE_FROM = "R$ 147";
export const PRICE_OFFER = "R$ 97";
export const PRICE_INSTALLMENTS = "";
export const PRICE_FAQ = "R$ 97";

// Imagens (public/). Sem capa, a página renderiza a capa em CSS; sem foto, mostra um espaço reservado.
export const IMAGES = {
  cover: "/capa.webp" as string | null,
  author: "/guilherme.webp" as string | null,
};
