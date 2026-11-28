export type JobOpening = {
  slug: string;
  title: string;
  location: string;
  activities: string[];
  benefits: string[];
  email: string;
};

const hrEmail = "rh-matriz@magral.com.br";

const standardBenefits = [
  "Vale refeição",
  "Vale transporte",
  "Convênio médico enfermaria",
  "Convênio odontológico",
  "Seguro de vida",
];

export const jobOpenings: JobOpening[] = [
  {
    slug: "assistente-administrativo",
    title: "Assistente Administrativo",
    location: "São Paulo — Região Mooca",
    activities: [
      "Follow-up de cotações e pedidos",
      "Atendimento a fornecedores",
      "Acompanhamento de cadastro de itens via ERP e qualificação de fornecedores",
      "Demais atividades referentes ao processo de compras",
    ],
    benefits: standardBenefits,
    email: hrEmail,
  },
  {
    slug: "analista-fiscal",
    title: "Analista Fiscal",
    location: "São Paulo — Região Mooca",
    activities: [
      "Emissão e conferência de notas e documentos fiscais (venda, devolução, serviço, aluguel, entre outros)",
      "Controle e arquivamento de documentos pertinentes",
      "Apuração de impostos e escrituras fiscais",
      "Controle de logística de remessas",
      "Cadastros em sistema",
      "Controle e processamento de pedidos e contratos",
      "Monitoramento de prazos",
      "Colaboração e apoio com TI e contabilidade",
      "Assegurar conformidade com a legislação e acompanhar alterações tributárias",
    ],
    benefits: standardBenefits,
    email: hrEmail,
  },
  {
    slug: "analista-de-qualidade",
    title: "Analista de Qualidade",
    location: "São Paulo — Região Mooca",
    activities: [
      "Elaboração e revisão de procedimentos e instruções",
      "Controlar documentos e ocorrências relacionadas à qualidade",
      "Elaboração de relatórios com estatísticas e atas",
      "Analisar, identificar e aferir reclamações e eventos de não conformidade, nos processos e na cadeia de produtos",
      "Relacionamento com clientes internos e externos e com fornecedores (cadastros e homologações)",
      "Promover planos corretivos e de melhorias",
      "Participar de auditorias internas e externas",
      "Disseminar a cultura de qualidade e excelência e desenvolver material de apoio",
      "Apoio interno e ponto focal de TI e infraestrutura (abertura de chamados e acompanhamento)",
    ],
    benefits: standardBenefits,
    email: hrEmail,
  },
];
