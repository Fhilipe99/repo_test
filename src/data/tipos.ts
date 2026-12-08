/**
 * Tipos do arquivo de configuração do cliente (src/data/site.ts).
 * Eles fazem o `npm run check` acusar erro se algum campo obrigatório faltar.
 */

export type DiaSemana =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface Horario {
  /** Dias com o mesmo horário, em inglês (exigência do Schema.org). */
  dias: DiaSemana[];
  /** Formato 24h "HH:MM". */
  abre: string;
  fecha: string;
}

export interface Endereco {
  rua: string; // "Rua Exemplo, 123 - Sala 4"
  bairro?: string;
  cidade: string;
  uf: string; // "SP"
  cep: string; // "00000-000"
  pais: string; // "BR"
}

export interface Servico {
  titulo: string;
  descricao: string;
}

export interface Pergunta {
  pergunta: string;
  resposta: string;
}

export interface Depoimento {
  texto: string;
  autor: string;
  /** Registre onde está a autorização escrita do cliente final. */
  autorizacao: string;
}

export interface ConfigSite {
  negocio: {
    nome: string;
    /** Tipo Schema.org: LocalBusiness ou subtipo válido (AutoRepair, HairSalon, Dentist, Restaurant...). */
    tipoSchema: string;
    descricaoCurta: string;
    telefone: string; // formato exibido: "(11) 3333-4444"
    /** Só dígitos com DDI, ex.: "5511999998888". Deixe vazio para ocultar o WhatsApp. */
    whatsapp: string;
    mensagemWhatsapp: string;
    email?: string;
    /** Omitir quando a empresa atende só em domicílio e não quer expor endereço. */
    endereco?: Endereco;
    /** Coordenadas reais do estabelecimento (opcional). */
    geo?: { latitude: number; longitude: number };
    horarios: Horario[];
    /** Cidades/bairros realmente atendidos. */
    areaAtendida: string[];
    /** Perfis oficiais: Perfil da Empresa no Google, Instagram, Facebook... */
    perfisOficiais: string[];
    faixaPreco?: string; // "$$" — só se confirmado
  };
  seo: {
    /** <title> da página inicial (50–60 caracteres é um bom alvo). */
    titulo: string;
    /** Meta description (até ~155 caracteres), específica e honesta. */
    descricao: string;
    /** Imagem de compartilhamento em /public, 1200x630. */
    imagemOg: string;
    idioma: string; // "pt-BR"
  };
  conteudo: {
    hero: {
      titulo: string; // vira o H1
      subtitulo: string;
      ctaPrincipal: string;
      /** Texto alternativo da imagem do hero; vazio = imagem decorativa. */
      altImagem: string;
    };
    servicos: { titulo: string; intro: string; itens: Servico[] };
    diferenciais: { titulo: string; itens: Servico[] };
    processo: { titulo: string; passos: Servico[] };
    faq: { titulo: string; itens: Pergunta[] };
    /** Deixe vazio se não houver depoimentos reais e autorizados. */
    depoimentos: Depoimento[];
    ctaFinal: { titulo: string; texto: string };
  };
  legal: {
    razaoSocial?: string;
    cnpj?: string;
    /** Contato para pedidos de titulares (LGPD). */
    emailPrivacidade: string;
    /** Data da última revisão do aviso de privacidade, AAAA-MM-DD. */
    privacidadeAtualizadaEm: string;
  };
}
