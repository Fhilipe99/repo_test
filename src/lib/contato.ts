/** Utilitários de links de contato. Sem dependências e sem JavaScript no navegador. */

/** Link wa.me com mensagem pré-preenchida. Retorna null se o número não estiver configurado. */
export function linkWhatsapp(numero: string, mensagem = ''): string | null {
  const digitos = numero.replace(/\D/g, '');
  if (digitos.length < 12) return null; // DDI + DDD + número
  const texto = mensagem ? `?text=${encodeURIComponent(mensagem)}` : '';
  return `https://wa.me/${digitos}${texto}`;
}

/** Link tel: a partir do telefone exibido. Assume Brasil (+55) quando não há DDI. */
export function linkTelefone(telefone: string): string | null {
  let digitos = telefone.replace(/\D/g, '');
  if (digitos.length < 10) return null;
  if (!digitos.startsWith('55') || digitos.length <= 11) digitos = `55${digitos}`;
  return `tel:+${digitos}`;
}

/** Link de rota no Google Maps a partir do endereço (sem embed, sem cookies de terceiros). */
export function linkRota(endereco: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(endereco)}`;
}
