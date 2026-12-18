/**
 * Simulador de Traje (#494): monta um ou mais trajes por NT, qualidade do
 * traje, qualidades e defeitos, e apresenta no topo o PV mínimo exigido,
 * com o acúmulo entre trajes de mesmo custo. Não há escolha de PV do
 * personagem nem perdas por queda de PV (ajuste do Roque, 2026-12-16).
 *
 * Economia de traços (decisão do Roque, 2026-12-17, #554 a partir da
 * #498): Improvisado sem qualidade e com mais defeitos que qualidades
 * (ao menos um defeito, inválido sem defeito); Comum sem traços;
 * Superior saldo zero, cada qualidade comprada com um defeito; apenas
 * Extraordinário permite mais qualidades que defeitos, e cada qualidade
 * a mais exige 1 Qualidade de Fortuna, mostrada ao lado do PV mínimo
 * exigido. Trocar para Improvisado/Comum remove os traços incompatíveis.
 *
 * Durabilidade (decisão do Roque, 2026-12-17, #554): igual à tabela QA
 * de Combate para a qualidade do traje (6/12/15/21); só com o defeito
 * Frágil é metade, arredondada para baixo. Exibida no cartão e no
 * resumo copiado, sem afetar PV.
 *
 * Valores da wiki conferidos ao vivo em 2026-12-16 nas páginas
 * "Sistema de Trajes" (NT 0–5 com PV 2–7; qualidade do traje ajusta o PV
 * requisito em −1/0/+1/+2) e "Qualidades e Defeitos de Traje" (PV mínimo
 * e requisito de NT de cada qualidade; Resistente a [Tipo de Dano] custa PV mínimo
 * 4 nas duas primeiras compras e +1 a cada duas compras seguintes;
 * defeitos Sem Elmo e Frágil têm modificador de PV −1).
 * Se a wiki mudar um valor, atualizar as constantes *_WIKI abaixo.
 *
 * Regra (Sistema de Trajes, "Vários trajes"): o custo de um traje é o
 * maior PV mínimo entre o NT já ajustado pela qualidade e pelos defeitos
 * do traje e as qualidades dele; para cada 2 trajes com o mesmo custo,
 * aumenta-se 1 de PV para sustentar os dois.
 *
 * PV mínimo editado no painel "Valores da simulação" vale só para a
 * simulação, nunca é apresentado como regra aprovada e não altera a wiki.
 *
 * Frente Simulador da #498 (#530): máscara básica selecionável sozinha
 * (1 qualidade, sem PV publicado inventado; com nível, segue a #500 sem
 * duplicar), tooltips com o efeito mecânico publicado em "Qualidades e
 * Defeitos de Traje", botão de copiar o resumo em texto, layout
 * responsivo dos avisos/valores e pluralização sem "(s)". Economia
 * Economia Improvisado/Comum e Durabilidade entraram depois, na #554
 * (decisão do Roque registrada na #498).
 *
 * Computador Portátil (#527, correção do Roque em 2026-12-17): traje
 * Extraordinário, PV mínimo 6, Volume +3 −1 para cada 4 PV (mínimo 0) —
 * sem PV do personagem na simulação, o cartão mostra a fórmula e o Volume
 * exibido soma o traje sem esse acréscimo. Integrações são compras
 * adicionais que exigem o computador (bloqueadas sem ele, removidas
 * junto): Comando de voz, Descriptografia, Mira Assistida (transferida
 * do catálogo avulso, NT 2+), Câmera, Projetor e GPS.
 *
 * Cinto de Utilidades (#526, correção do Roque em 2026-12-17): compra
 * única, qualquer NT, PV mínimo 3; numa única ação de SAQUE RÁPIDO saca
 * um item de Volume 0 a mais.
 *
 * Ajustes do Roque em 2026-12-16 (#524): checkbox marcado é um X
 * estilizado de X-Men (CSS em custom.scss); opção que não pode ser
 * escolhida neste NT ou por incompatibilidade fica vermelha e
 * desabilitada, sem aviso inline — o motivo aparece em tooltip no hover e
 * no foco de teclado — e, se estava marcada, é desmarcada recalculando
 * PV, Fortuna e VA/Volume (ver sanearTraje).
 */

type QualidadeTraje = "improvisado" | "comum" | "superior" | "extraordinario";

interface QualidadeCatalogo {
  id: string;
  nome: string;
  grupo?: string;
  pvWiki: number;
  requisito: string;
  /** Efeito mecânico curto, do texto publicado da qualidade (#530). */
  efeito: string;
  ntMin?: number;
  ntMax?: number;
  /** Compra que exige outra qualidade do catálogo antes (#527: integração exige o computador). */
  exigeId?: string;
  /** Qualidade que exige traje Extraordinário (#527: Computador Portátil). */
  exigeExtraordinario?: boolean;
  /** Qualidade que exige Volume 0 calculado do traje (#562: Sobreroupa). */
  exigeVolumeZero?: boolean;
}

interface QualidadePersonalizada {
  nome: string;
  pv: number;
}

interface DefeitoCatalogo {
  id: string;
  nome: string;
  pvModWiki: number;
  requisito: string;
  /** Efeito mecânico curto, do texto publicado do defeito (#530). */
  efeito: string;
  ntMin?: number;
  ntMax?: number;
}

interface TrajeSim {
  id: number;
  nome: string;
  nt: number;
  qualidade: QualidadeTraje;
  qualidades: string[];
  defeitos: string[];
  /** Compra básica da Máscara escolhida sozinha, sem nível (#530). */
  mascaraBasica: boolean;
  comprasResistente: number;
  tiposResistente: string[];
  comprasVulneravel: number;
  tiposVulneravel: string[];
  personalizadas: QualidadePersonalizada[];
  defeitosPersonalizados: string[];
}

interface ValoresSim {
  ntPv: number[];
  ajuste: Record<QualidadeTraje, number>;
  qualidadePv: Record<string, number>;
  defeitoPvMod: Record<string, number>;
}

const NT_NOMES_WIKI = [
  "Leve",
  "Acolchoado",
  "Reforçado",
  "Armadurado",
  "Blindado",
  "Pesado",
];
const NT_PV_WIKI = [2, 3, 4, 5, 6, 7];
const NT_VA_WIKI = [0, 6, 12, 18, 24, 30];
const NT_VOLUME_WIKI = [0, 1, 2, 3, 4, 5];
const ORDEM_QUALIDADE: QualidadeTraje[] = [
  "improvisado",
  "comum",
  "superior",
  "extraordinario",
];
const VA_FATOR_QA: Record<QualidadeTraje, number> = {
  improvisado: -1 / 3,
  comum: 0,
  superior: 1 / 3,
  extraordinario: 2 / 3,
};
const VOLUME_MOD_QA: Record<QualidadeTraje, number> = {
  improvisado: 1,
  comum: 0,
  superior: -1,
  extraordinario: -2,
};
const SUBCAMADA_VA: Record<QualidadeTraje, number> = {
  improvisado: 2,
  comum: 3,
  superior: 4,
  extraordinario: 5,
};

const DURABILIDADE_QA: Record<QualidadeTraje, number> = {
  improvisado: 6,
  comum: 12,
  superior: 15,
  extraordinario: 21,
};

const QUALIDADES_TRAJE: Array<{
  id: QualidadeTraje;
  nome: string;
  ajusteWiki: number;
}> = [
  { id: "improvisado", nome: "Improvisado", ajusteWiki: -1 },
  { id: "comum", nome: "Comum", ajusteWiki: 0 },
  { id: "superior", nome: "Superior", ajusteWiki: 1 },
  { id: "extraordinario", nome: "Extraordinário", ajusteWiki: 2 },
];

const CATALOGO_WIKI: QualidadeCatalogo[] = [
  {
    id: "camuflado",
    nome: "Camuflado",
    pvWiki: 2,
    requisito: "qualquer NT",
    efeito:
      "Não dá B: conta como Modificador Situacional para Furtividade / Notar da AÇÃO FURTIVA, pelo visual. Pode ser comprado separadamente de Silencioso.",
  },
  {
    id: "silencioso",
    nome: "Silencioso",
    pvWiki: 3,
    requisito: "NT 0 a 2",
    efeito:
      "Não dá B: conta como Modificador Situacional para Furtividade / Notar da AÇÃO FURTIVA, pelo som. Pode ser comprado separadamente de Camuflado.",
    ntMax: 2,
  },
  {
    id: "intimidador",
    nome: "Intimidador",
    pvWiki: 5,
    requisito: "NT 2 ou mais",
    efeito:
      "Permite rolar Coagir com Status + Reputação. Só isso.",
    ntMin: 2,
  },
  {
    id: "mascara-cobertura-total",
    nome: "Cobertura total",
    grupo: "Máscara",
    pvWiki: 3,
    requisito: "qualquer NT",
    efeito:
      "Nível de Ocultação da Máscara: esconde cabelo e cor de pele.",
  },
  {
    id: "mascara-androgino",
    nome: "Andrógino",
    grupo: "Máscara",
    pvWiki: 3,
    requisito: "qualquer NT",
    efeito:
      "Nível de Ocultação da Máscara: esconde o gênero.",
  },
  {
    id: "mascara-modulador-de-voz",
    nome: "Modulador de voz",
    grupo: "Máscara",
    pvWiki: 5,
    requisito: "qualquer NT",
    efeito:
      "Nível de Ocultação da Máscara: altera a voz.",
  },
  {
    id: "mascara-anti-escaneamento",
    nome: "Anti-Escaneamento biométrico",
    grupo: "Máscara",
    pvWiki: 6,
    requisito: "qualquer NT",
    efeito:
      "Nível de Ocultação da Máscara: protege contra raio-X, escaneamento, biometria e tecnologias de identificação.",
  },
  {
    id: "garras",
    nome: "Garras",
    pvWiki: 4,
    requisito: "NT 1 ou mais",
    efeito:
      "Adiciona a arma garras, 3 de dano A, na qualidade do traje; recebe Cruel igual a 2× NT; permite causar dano B mesmo sacrificando todos os GS ao agarrar.",
    ntMin: 1,
  },
  {
    id: "laminas-retrateis",
    nome: "Lâminas Retráteis",
    pvWiki: 4,
    requisito: "NT 1 ou mais",
    efeito:
      "Não compra uma arma: integra até duas armas brancas ao traje de forma discreta, e elas se retraem.",
    ntMin: 1,
  },
  {
    id: "escorregadio",
    nome: "Escorregadio",
    pvWiki: 3,
    requisito: "NT 2 ou menos",
    efeito:
      "Pode usar Libertar-se como Reação sempre que a VA reduzir todo o dano de um Agarrar.",
    ntMax: 2,
  },
  {
    id: "visao-longinqua",
    nome: "Longínqua",
    grupo: "Visões Especiais",
    pvWiki: 4,
    requisito: "qualquer NT",
    efeito:
      "Visão Especial: enxerga detalhes a grande distância, como um binóculo integrado ao traje.",
  },
  {
    id: "visao-noturna",
    nome: "Noturna",
    grupo: "Visões Especiais",
    pvWiki: 5,
    requisito: "qualquer NT",
    efeito:
      "Visão Especial: enxerga na escuridão como se fosse penumbra.",
  },
  {
    id: "visao-infravermelha",
    nome: "Infravermelha",
    grupo: "Visões Especiais",
    pvWiki: 5,
    requisito: "qualquer NT",
    efeito:
      "Visão Especial: enxerga o calor — corpos e objetos quentes mesmo sem luz, e através de fumaça ou neblina — sem cor nem detalhe fino.",
  },
  {
    id: "visao-raio-x",
    nome: "Raio X",
    grupo: "Visões Especiais",
    pvWiki: 6,
    requisito: "qualquer NT",
    efeito:
      "Visão Especial: enxerga através de materiais opacos comuns. Blindagem e chumbo bloqueiam.",
  },
  {
    id: "visao-scanner-de-frequencias",
    nome: "Scanner de frequências",
    grupo: "Visões Especiais",
    pvWiki: 6,
    requisito: "qualquer NT",
    efeito:
      "Visão Especial: detecta transmissões, escutas e câmeras ativas.",
  },
  {
    id: "visao-sensores-biometricos",
    nome: "Sensores biométricos",
    grupo: "Visões Especiais",
    pvWiki: 6,
    requisito: "qualquer NT",
    efeito:
      "Visão Especial: lê sinais vitais ao alcance da visão.",
  },
  {
    id: "subcamada-de-protecao",
    nome: "Subcamada de Proteção",
    pvWiki: 4,
    requisito: "NT 2 a 4",
    efeito:
      "+3 VA (Comum), modificado pela qualidade do traje (de +2 até +5).",
    ntMin: 2,
    ntMax: 4,
  },
  {
    id: "resistente-a-tipo",
    nome: "Resistente a [Tipo de Dano]",
    pvWiki: 4,
    requisito: "qualquer NT",
    efeito:
      "Só contra o tipo escolhido, o VA é calculado como se o traje tivesse +1 NT e +1 Nível de Qualidade de Material; Volume e os demais valores não mudam. Pode ser comprada mais de uma vez, uma para cada tipo.",
  },
  {
    id: "cinto-de-utilidades",
    nome: "Cinto de Utilidades",
    pvWiki: 3,
    requisito: "qualquer NT",
    efeito:
      "Numa única ação de SAQUE RÁPIDO, saca um item de Volume 0 a mais. Compra única.",
  },
  {
    id: "computador-portatil",
    nome: "Computador Portátil",
    pvWiki: 6,
    requisito: "traje Extraordinário",
    efeito:
      "Usar o computador é Ação Primária de Foco para teste de Conhecimento com Educação, 1D para cada 2 PV. Vem com Plug para acessar outro terminal a alcance 0 e Criptografia com passivo de Decifrar igual a 3×PV. Adiciona Volume 3 ao traje, −1 para cada 4 PV (mínimo 0).",
    exigeExtraordinario: true,
  },
  {
    id: "computador-comando-de-voz",
    nome: "Comando de voz",
    grupo: "Computador Portátil",
    pvWiki: 6,
    requisito: "com Computador Portátil",
    efeito:
      "Integração: usar o computador passa a ser fala curta, Ação Secundária de Intriga.",
    exigeId: "computador-portatil",
  },
  {
    id: "computador-descriptografia",
    nome: "Descriptografia",
    grupo: "Computador Portátil",
    pvWiki: 6,
    requisito: "com Computador Portátil",
    efeito:
      "Integração: pelo Plug, teste de Astúcia com Decifrar com 2D + 1B para cada 2 PV para acessar o terminal conectado.",
    exigeId: "computador-portatil",
  },
  {
    id: "mira-assistida",
    nome: "Mira Assistida",
    grupo: "Computador Portátil",
    pvWiki: 5,
    requisito: "NT 2 ou mais, com Computador Portátil",
    efeito:
      "Integração: sensores e mira integrada ao traje, +1B para Tiro Longo.",
    ntMin: 2,
    exigeId: "computador-portatil",
  },
  {
    id: "computador-camera",
    nome: "Câmera",
    grupo: "Computador Portátil",
    pvWiki: 6,
    requisito: "com Computador Portátil",
    efeito:
      "Integração: grava imagem, som e os recursos das Visões Especiais do traje.",
    exigeId: "computador-portatil",
  },
  {
    id: "computador-projetor",
    nome: "Projetor",
    grupo: "Computador Portátil",
    pvWiki: 7,
    requisito: "com Computador Portátil",
    efeito:
      "Integração: exibe os dados do computador e adiciona Modificador Situacional em testes de Convencer.",
    exigeId: "computador-portatil",
  },
  {
    id: "computador-gps",
    nome: "GPS",
    grupo: "Computador Portátil",
    pvWiki: 7,
    requisito: "com Computador Portátil",
    efeito:
      "Integração: +1D em testes de Sobrevivência com Orientar para cada 3 PV.",
    exigeId: "computador-portatil",
  },
  {
    id: "camuflagem-termica",
    nome: "Camuflagem Térmica",
    pvWiki: 6,
    requisito: "qualquer NT",
    efeito:
      "A assinatura de calor do traje se mistura ao ambiente para Infravermelha e Sensores Biométricos.",
  },
  {
    id: "camuflagem-eletromagnetica",
    nome: "Camuflagem Eletromagnética",
    pvWiki: 6,
    requisito: "qualquer NT",
    efeito:
      "As emissões do traje se misturam ao ruído eletromagnético ambiente para Scanner de Frequências.",
  },
  {
    id: "rapido-para-vestir",
    nome: "Rápido para Vestir",
    pvWiki: 3,
    requisito: "qualquer NT",
    efeito: "Vestir o traje completo é uma Ação Primária.",
  },
  {
    id: "sobreroupa",
    nome: "Sobreroupa",
    pvWiki: 3,
    requisito: "Volume 0 do traje",
    efeito:
      "O traje veste por baixo de roupa comum, ficando oculto sob ela.",
    exigeVolumeZero: true,
  },
];

const DEFEITOS_WIKI: DefeitoCatalogo[] = [
  {
    id: "chamativo",
    nome: "Chamativo",
    pvModWiki: 0,
    requisito: "qualquer NT",
    efeito:
      "−1B na iniciativa de surpreender quando pode ser visto, independente dos modificadores situacionais.",
  },
  {
    id: "ruidoso",
    nome: "Ruidoso",
    pvModWiki: 0,
    requisito: "NT 3 a 5",
    efeito:
      "−1B na iniciativa de surpreender quando pode ser ouvido, independente dos modificadores situacionais.",
    ntMin: 3,
    ntMax: 5,
  },
  {
    id: "com-pegada",
    nome: "Com Pegada",
    pvModWiki: 0,
    requisito: "qualquer NT",
    efeito:
      "Atacantes podem sacrificar também o dano B para ter mais um grau de Efeito na manobra Agarrar. Não pode ser adquirido junto com Escorregadio.",
  },
  {
    id: "sem-elmo",
    nome: "Sem Elmo",
    pvModWiki: -1,
    requisito: "qualquer NT",
    efeito:
      "Efeito permanente de SOLTAR PARTE DE ARMADURA sobre a cabeça: −6 de VA permanente e reduz 1 de Volume.",
  },
  {
    id: "brechas",
    nome: "Brechas",
    pvModWiki: 0,
    requisito: "NT 1 a 5",
    efeito: "−3 VA.",
    ntMin: 1,
    ntMax: 5,
  },
  {
    id: "fragil",
    nome: "Frágil",
    pvModWiki: -1,
    requisito: "qualquer NT",
    efeito:
      "A Durabilidade do traje é metade da indicada na tabela QA para a qualidade dele, arredondada para baixo.",
  },
  {
    id: "vulneravel-a-tipo",
    nome: "Vulnerável a [Tipo de Dano]",
    pvModWiki: 0,
    requisito: "qualquer NT",
    efeito:
      "Só contra o tipo escolhido, o VA é calculado como se o traje tivesse −1 NT e −1 Nível de Qualidade de Material. Uma compra para cada tipo comum na campanha; o mesmo tipo fica fora de Resistente a [Tipo de Dano] neste traje.",
  },
  {
    id: "sem-bolsos",
    nome: "Sem Bolsos",
    pvModWiki: 0,
    requisito: "qualquer NT",
    efeito:
      "Sacar ou guardar item no traje custa uma ação a mais que o normal.",
  },
  {
    id: "visor-estreito",
    nome: "Visor Estreito",
    pvModWiki: 0,
    requisito: "qualquer NT",
    efeito:
      "−1B em Percepção para notar fora do campo frontal. Mesmo defeito de Audição Abafada, uma compra por sentido.",
  },
  {
    id: "audicao-abafada",
    nome: "Audição Abafada",
    pvModWiki: 0,
    requisito: "qualquer NT",
    efeito:
      "−1B em testes de ouvir. Mesmo defeito de Visor Estreito, uma compra por sentido.",
  },
  {
    id: "volumoso",
    nome: "Volumoso",
    pvModWiki: 0,
    requisito: "qualquer NT",
    efeito: "+2 de Volume, somados depois do ajuste da qualidade do traje.",
  },
  {
    id: "suporte-para-vestir",
    nome: "Suporte para Vestir",
    pvModWiki: 0,
    requisito: "qualquer NT",
    efeito: "Vestir e tirar o traje exige ajuda de outra pessoa.",
  },
];

function valoresDaWiki(): ValoresSim {
  return {
    ntPv: [...NT_PV_WIKI],
    ajuste: Object.fromEntries(
      QUALIDADES_TRAJE.map((q) => [q.id, q.ajusteWiki]),
    ) as Record<QualidadeTraje, number>,
    qualidadePv: Object.fromEntries(CATALOGO_WIKI.map((q) => [q.id, q.pvWiki])),
    defeitoPvMod: Object.fromEntries(
      DEFEITOS_WIKI.map((d) => [d.id, d.pvModWiki]),
    ),
  };
}

/** PV mínimo do Resistente a [Tipo de Dano]: base nas duas primeiras compras, +1 a cada duas seguintes. */
function pvResistente(base: number, compras: number): number {
  return base + Math.floor(Math.max(0, compras - 1) / 2);
}

interface ItemQualidade {
  nome: string;
  pv: number | null;
  requisitoOk: boolean;
  requisito: string;
}

interface ItemDefeito {
  nome: string;
  pvMod: number;
  requisitoOk: boolean;
  requisito: string;
}

interface TrajeCalculado {
  traje: TrajeSim;
  ntAjustado: number;
  itens: ItemQualidade[];
  defeitosItens: ItemDefeito[];
  custo: number;
  totalQualidades: number;
  totalDefeitos: number;
  fortunaNecessarias: number;
  invalido: boolean;
  motivosInvalidos: string[];
  va: number;
  volume: number;
  durabilidade: number;
  vaDetalhe: string[];
  vaContraTipos: Array<{ tipo: string; va: number; origem: string }>;
}

const IDS_MASCARA = [
  "mascara-cobertura-total",
  "mascara-androgino",
  "mascara-modulador-de-voz",
  "mascara-anti-escaneamento",
];

function temNivelMascara(traje: TrajeSim): boolean {
  return traje.qualidades.some((id) => IDS_MASCARA.includes(id));
}

/** Efeito publicado da compra básica da Máscara (tooltip, #530). */
const EFEITO_MASCARA_BASICA =
  "Primeira compra da Máscara: protege a identidade sem esconder gênero, cor de pele nem cabelo. Cria o Teste de Identificação (Percepção com Memória contra o passivo de Disfarce + X por compra, conforme a qualidade do traje), só rolável se um Nível de Ocultação não coberto for exposto em cena. Sem PV mínimo publicado.";

/** A básica conta se escolhida sozinha ou se algum nível a inclui (#500). */
function temMascaraBasica(traje: TrajeSim): boolean {
  return traje.mascaraBasica || temNivelMascara(traje);
}

/**
 * Cada compra conta como uma qualidade: Resistente conta pelas compras, a
 * máscara básica sozinha conta 1 (#530) e o primeiro Nível de Ocultação
 * conta a compra básica + o nível (2 qualidades), sem duplicar a básica
 * se ela já estava escolhida; níveis seguintes somam 1 cada (#500).
 */
function contarQualidades(traje: TrajeSim): number {
  const catalogo = traje.qualidades.reduce(
    (total, id) =>
      total + (id === "resistente-a-tipo" ? traje.comprasResistente : 1),
    0,
  );
  const mascaraBasica = temMascaraBasica(traje) ? 1 : 0;
  return catalogo + mascaraBasica + traje.personalizadas.length;
}

/** Quantas vagas da economia uma qualidade nova ocupa ao ser escolhida. */
function vagasDaQualidade(traje: TrajeSim, id: string): number {
  if (
    IDS_MASCARA.includes(id) &&
    !temNivelMascara(traje) &&
    !traje.mascaraBasica
  )
    return 2;
  return 1;
}

/** Pluralização correta sem "(s)"/"(es)" (#530). */
function plural(n: number, singular: string, pluralForma: string): string {
  return `${n} ${n === 1 ? singular : pluralForma}`;
}

function contarDefeitos(traje: TrajeSim): number {
  const vulneravelExtra = traje.defeitos.includes("vulneravel-a-tipo")
    ? traje.comprasVulneravel - 1
    : 0;
  return (
    traje.defeitos.length + vulneravelExtra + traje.defeitosPersonalizados.length
  );
}

/** Volume calculado do traje (#562): NT, qualidade, Sem Elmo, Volumoso e
 * o acréscimo do Computador Portátil pela fórmula publicada, usando o PV
 * de referência informado. Nunca abaixo de zero. */
function volumeCalculado(traje: TrajeSim, pvReferencia: number): number {
  const computador = traje.qualidades.includes("computador-portatil")
    ? Math.max(0, 3 - Math.floor(pvReferencia / 4))
    : 0;
  // Volumoso soma +2 depois do ajuste da qualidade do traje (#562):
  // a qualidade não reduz esse acréscimo.
  return (
    Math.max(
      0,
      NT_VOLUME_WIKI[traje.nt] +
        VOLUME_MOD_QA[traje.qualidade] -
        (traje.defeitos.includes("sem-elmo") ? 1 : 0) +
        computador,
    ) + (traje.defeitos.includes("volumoso") ? 2 : 0)
  );
}

/** Só Extraordinário passa dos defeitos: 1 Qualidade de Fortuna por qualidade a mais. */
function fortunaNecessarias(traje: TrajeSim): number {
  if (traje.qualidade !== "extraordinario") return 0;
  return Math.max(0, contarQualidades(traje) - contarDefeitos(traje));
}

function podeAdicionarQualidade(traje: TrajeSim, vagas = 1): boolean {
  if (traje.qualidade === "improvisado" || traje.qualidade === "comum")
    return false;
  return (
    traje.qualidade === "extraordinario" ||
    contarQualidades(traje) + vagas <= contarDefeitos(traje)
  );
}

/** Motivo do bloqueio de economia para uma qualidade nova, ou null. */
function motivoEconomiaQualidade(traje: TrajeSim, vagas = 1): string | null {
  if (traje.qualidade === "improvisado")
    return "Improvisado não tem qualidade: precisa ter mais defeitos que qualidades.";
  if (traje.qualidade === "comum") return "Comum não tem traços.";
  if (podeAdicionarQualidade(traje, vagas)) return null;
  return vagas === 2
    ? "O primeiro Nível de Ocultação conta a compra básica + o nível: em Superior, escolha 2 defeitos livres antes (ou Extraordinário)."
    : "Em Superior, escolha um defeito antes de outra qualidade.";
}

/** Defeito que sustenta a economia não pode sair. */
function defeitoNaoPodeSair(traje: TrajeSim): string | null {
  if (traje.qualidade === "improvisado" && contarDefeitos(traje) <= 1)
    return "Improvisado precisa ter ao menos um defeito.";
  if (
    traje.qualidade === "superior" &&
    contarQualidades(traje) > contarDefeitos(traje) - 1
  )
    return "Remova uma qualidade antes de tirar este defeito.";
  return null;
}

function requisitoNtOk(
  cat: { ntMin?: number; ntMax?: number },
  nt: number,
): boolean {
  return (
    (cat.ntMin === undefined || nt >= cat.ntMin) &&
    (cat.ntMax === undefined || nt <= cat.ntMax)
  );
}

/**
 * Motivo pelo qual uma opção do catálogo não pode ser escolhida agora
 * (#524), ou null se ela pode. A opção bloqueada fica vermelha e
 * desabilitada, sem aviso inline: o motivo aparece em tooltip no hover e
 * no foco de teclado. Prioridade: requisito de NT, incompatibilidade
 * (Escorregadio × Com Pegada) e economia de traços.
 */
function motivoBloqueioQualidade(
  traje: TrajeSim,
  cat: QualidadeCatalogo,
): string | null {
  if (traje.qualidades.includes(cat.id)) return null;
  if (!requisitoNtOk(cat, traje.nt))
    return `Não pode ser escolhida neste NT: requisito ${cat.requisito} (NT atual ${traje.nt}).`;
  if (cat.id === "escorregadio" && traje.defeitos.includes("com-pegada"))
    return "Não pode ser escolhida junto com Com Pegada.";
  if (cat.exigeExtraordinario && traje.qualidade !== "extraordinario")
    return "Exige traje Extraordinário.";
  if (cat.exigeId && !traje.qualidades.includes(cat.exigeId))
    return "Exige Computador Portátil: escolha ele antes desta compra.";
  if (cat.exigeVolumeZero && volumeCalculado(traje, 6) > 0)
    return `Exige Volume 0 do traje (Volume calculado ${volumeCalculado(traje, 6)}).`;
  return motivoEconomiaQualidade(traje, vagasDaQualidade(traje, cat.id));
}

function motivoBloqueioDefeito(
  traje: TrajeSim,
  cat: DefeitoCatalogo,
): string | null {
  if (traje.defeitos.includes(cat.id)) return null;
  if (traje.qualidade === "comum") return "Comum não tem traços.";
  if (!requisitoNtOk(cat, traje.nt))
    return `Não pode ser escolhido neste NT: requisito ${cat.requisito} (NT atual ${traje.nt}).`;
  if (cat.id === "com-pegada" && traje.qualidades.includes("escorregadio"))
    return "Não pode ser escolhido junto com Escorregadio.";
  return null;
}

/**
 * Opção que se torna incompatível já marcada é desmarcada (#524), em vez
 * de invalidar a simulação: mudar o NT tira qualidade/defeito fora do
 * requisito e Escorregadio sai se Com Pegada estiver presente. Se a saída
 * de um defeito quebra a economia até Superior, o excedente de qualidades
 * sai também — primeiro reduzindo compras de Resistente, depois a última
 * qualidade do catálogo escolhida, por fim a última personalizada. Roda no
 * início de cada render (idempotente), então vale para NT, qualidade do
 * traje, duplicar, exemplo e simulação restaurada do navegador; o render
 * seguinte já recalcula PV, Fortuna e VA/Volume sem a opção removida.
 */
function sanearTraje(traje: TrajeSim): void {
  traje.qualidades = traje.qualidades.filter((id) => {
    const cat = CATALOGO_WIKI.find((q) => q.id === id);
    if (!cat || !requisitoNtOk(cat, traje.nt)) return false;
    if (cat.exigeExtraordinario && traje.qualidade !== "extraordinario")
      return false;
    if (id === "escorregadio" && traje.defeitos.includes("com-pegada"))
      return false;
    if (cat.exigeId && !traje.qualidades.includes(cat.exigeId)) return false;
    if (cat.exigeVolumeZero && volumeCalculado(traje, 6) > 0) return false;
    return true;
  });
  traje.defeitos = traje.defeitos.filter((id) => {
    const cat = DEFEITOS_WIKI.find((d) => d.id === id);
    return cat !== undefined && requisitoNtOk(cat, traje.nt);
  });
  // Bloqueios Improvisado/Comum (#554): traço incompatível sai, como
  // opção que se torna incompatível já marcada (#524).
  if (traje.qualidade === "improvisado" || traje.qualidade === "comum") {
    traje.qualidades = [];
    traje.mascaraBasica = false;
    traje.personalizadas = [];
    traje.comprasResistente = 1;
    traje.tiposResistente = [""];
    traje.comprasVulneravel = 1;
    traje.tiposVulneravel = [""];
    if (traje.qualidade === "comum") {
      traje.defeitos = [];
      traje.defeitosPersonalizados = [];
    }
    return;
  }
  if (traje.qualidade === "extraordinario") return;
  while (contarQualidades(traje) > contarDefeitos(traje)) {
    if (
      traje.qualidades.includes("resistente-a-tipo") &&
      traje.comprasResistente > 1
    ) {
      traje.comprasResistente -= 1;
      traje.tiposResistente = traje.tiposResistente.slice(
        0,
        traje.comprasResistente,
      );
    } else if (traje.qualidades.length > 0) {
      traje.qualidades.pop();
    } else if (traje.mascaraBasica) {
      traje.mascaraBasica = false;
    } else if (traje.personalizadas.length > 0) {
      traje.personalizadas.pop();
    } else break;
  }
  // Se a economia tirou a compra exigida, a dependente sai junto (#527).
  traje.qualidades = traje.qualidades.filter((id) => {
    const cat = CATALOGO_WIKI.find((q) => q.id === id);
    return !cat?.exigeId || traje.qualidades.includes(cat.exigeId);
  });
}

function calcularTraje(traje: TrajeSim, valores: ValoresSim): TrajeCalculado {
  const defeitosItens: ItemDefeito[] = [];
  for (const id of traje.defeitos) {
    const cat = DEFEITOS_WIKI.find((d) => d.id === id);
    if (!cat) continue;
    const tiposVuln =
      id === "vulneravel-a-tipo"
        ? traje.tiposVulneravel
            .slice(0, traje.comprasVulneravel)
            .map((tipo, i) => tipo.trim() || `tipo ${i + 1} não nomeado`)
            .join(", ")
        : "";
    defeitosItens.push({
      nome:
        id === "vulneravel-a-tipo"
          ? `Vulnerável a [Tipo de Dano]: ${tiposVuln}`
          : cat.nome,
      pvMod: valores.defeitoPvMod[id] ?? cat.pvModWiki,
      requisitoOk:
        (cat.ntMin === undefined || traje.nt >= cat.ntMin) &&
        (cat.ntMax === undefined || traje.nt <= cat.ntMax),
      requisito: cat.requisito,
    });
  }
  for (const nome of traje.defeitosPersonalizados) {
    defeitosItens.push({
      nome,
      pvMod: 0,
      requisitoOk: true,
      requisito: "personalizado",
    });
  }
  const ntAjustado = Math.max(
    1,
    valores.ntPv[traje.nt] +
      valores.ajuste[traje.qualidade] +
      defeitosItens.reduce((total, d) => total + d.pvMod, 0),
  );
  const itens: ItemQualidade[] = [];
  if (temMascaraBasica(traje)) {
    itens.push({
      nome: "Máscara: básica (1ª compra)",
      pv: null,
      requisitoOk: true,
      requisito: "qualquer NT",
    });
  }
  for (const id of traje.qualidades) {
    const cat = CATALOGO_WIKI.find((q) => q.id === id);
    if (!cat) continue;
    const base = valores.qualidadePv[id] ?? cat.pvWiki;
    const tipos =
      id === "resistente-a-tipo"
        ? traje.tiposResistente
            .slice(0, traje.comprasResistente)
            .map((tipo, i) => tipo.trim() || `tipo ${i + 1} não nomeado`)
            .join(", ")
        : "";
    itens.push({
      nome:
        id === "resistente-a-tipo"
          ? `Resistente a [Tipo de Dano]: ${tipos}`
          : cat.grupo
            ? `${cat.grupo}: ${cat.nome}`
            : cat.nome,
      pv:
        id === "resistente-a-tipo"
          ? pvResistente(base, traje.comprasResistente)
          : base,
      requisitoOk:
        (cat.ntMin === undefined || traje.nt >= cat.ntMin) &&
        (cat.ntMax === undefined || traje.nt <= cat.ntMax),
      requisito: cat.requisito,
    });
  }
  for (const p of traje.personalizadas) {
    itens.push({
      nome: p.nome,
      pv: p.pv,
      requisitoOk: true,
      requisito: "personalizada",
    });
  }
  const custo = Math.max(
    1,
    ntAjustado,
    ...itens.map((i) => i.pv).filter((pv): pv is number => pv !== null),
  );
  const vaBase = (nt: number, qualidade: QualidadeTraje): number =>
    Math.round(
      NT_VA_WIKI[Math.min(5, Math.max(0, nt))] * (1 + VA_FATOR_QA[qualidade]),
    );
  const qualidadeAcima = (qualidade: QualidadeTraje): QualidadeTraje =>
    ORDEM_QUALIDADE[
      Math.min(
        ORDEM_QUALIDADE.length - 1,
        ORDEM_QUALIDADE.indexOf(qualidade) + 1,
      )
    ];
  const temSubcamada = traje.qualidades.includes("subcamada-de-protecao");
  const temBrechas = traje.defeitos.includes("brechas");
  const temSemElmo = traje.defeitos.includes("sem-elmo");
  const vaDetalhe: string[] = [
    `NT ${traje.nt} com qualidade ${traje.qualidade}: VA ${vaBase(traje.nt, traje.qualidade)}`,
  ];
  let va = vaBase(traje.nt, traje.qualidade);
  if (temSubcamada) {
    va += SUBCAMADA_VA[traje.qualidade];
    vaDetalhe.push(
      `Subcamada de Proteção +${SUBCAMADA_VA[traje.qualidade]} VA`,
    );
  }
  if (temBrechas) {
    va -= 3;
    vaDetalhe.push("Brechas −3 VA");
  }
  if (temSemElmo) {
    va -= 6;
    vaDetalhe.push("Sem Elmo −6 VA e −1 Volume");
  }
  va = Math.max(0, va);
  const volume = volumeCalculado(traje, custo);
  const vaContraTipos = traje.qualidades.includes("resistente-a-tipo")
    ? Array.from({ length: traje.comprasResistente }, (_, i) => {
        const qualidadeAcimaAtual = qualidadeAcima(traje.qualidade);
        let vaTipo = vaBase(traje.nt + 1, qualidadeAcimaAtual);
        if (temSubcamada) vaTipo += SUBCAMADA_VA[qualidadeAcimaAtual];
        if (temBrechas) vaTipo -= 3;
        if (temSemElmo) vaTipo -= 6;
        return {
          tipo: traje.tiposResistente[i]?.trim() || `tipo ${i + 1} não nomeado`,
          va: Math.max(0, vaTipo),
          origem: "Resistente a [Tipo de Dano]",
        };
      })
    : [];
  const qualidadeAbaixo = (qualidade: QualidadeTraje): QualidadeTraje =>
    ORDEM_QUALIDADE[Math.max(0, ORDEM_QUALIDADE.indexOf(qualidade) - 1)];
  if (traje.defeitos.includes("vulneravel-a-tipo")) {
    for (let i = 0; i < traje.comprasVulneravel; i++) {
      const qualidadeAbaixoAtual = qualidadeAbaixo(traje.qualidade);
      let vaTipo = vaBase(traje.nt - 1, qualidadeAbaixoAtual);
      if (temSubcamada) vaTipo += SUBCAMADA_VA[qualidadeAbaixoAtual];
      if (temBrechas) vaTipo -= 3;
      if (temSemElmo) vaTipo -= 6;
      vaContraTipos.push({
        tipo: traje.tiposVulneravel[i]?.trim() || `tipo ${i + 1} não nomeado`,
        va: Math.max(0, vaTipo),
        origem: "Vulnerável a [Tipo de Dano]",
      });
    }
  }
  const durabilidadeBase = DURABILIDADE_QA[traje.qualidade];
  const durabilidade = traje.defeitos.includes("fragil")
    ? Math.floor(durabilidadeBase / 2)
    : durabilidadeBase;
  const motivosInvalidos: string[] = [];
  if (traje.qualidade === "improvisado" && contarDefeitos(traje) === 0)
    motivosInvalidos.push(
      "Improvisado precisa ter mais defeitos que qualidades: escolha ao menos um defeito",
    );
  for (const i of itens)
    if (!i.requisitoOk)
      motivosInvalidos.push(
        `${i.nome} exige ${i.requisito} (NT atual ${traje.nt})`,
      );
  for (const d of defeitosItens)
    if (!d.requisitoOk)
      motivosInvalidos.push(
        `${d.nome} exige ${d.requisito} (NT atual ${traje.nt})`,
      );
  if (
    traje.qualidades.includes("escorregadio") &&
    traje.defeitos.includes("com-pegada")
  )
    motivosInvalidos.push("Escorregadio e Com Pegada não podem coexistir");
  if (traje.qualidades.includes("sobreroupa") && volume > 0)
    motivosInvalidos.push(
      `Sobreroupa exige Volume 0 do traje (Volume calculado ${volume})`,
    );
  const tiposResistentes = new Set(
    traje.tiposResistente
      .slice(0, traje.comprasResistente)
      .map((tipo) => normalizarNome(tipo))
      .filter(Boolean),
  );
  const tipoConflitante = traje.tiposVulneravel
    .slice(0, traje.comprasVulneravel)
    .find(
      (tipo) =>
        tipo.trim() && tiposResistentes.has(normalizarNome(tipo)),
    );
  if (
    traje.qualidades.includes("resistente-a-tipo") &&
    traje.defeitos.includes("vulneravel-a-tipo") &&
    tipoConflitante
  )
    motivosInvalidos.push(
      `O tipo ${tipoConflitante.trim()} está em Resistente e Vulnerável no mesmo traje`,
    );
  return {
    traje,
    ntAjustado,
    itens,
    defeitosItens,
    custo,
    totalQualidades: contarQualidades(traje),
    totalDefeitos: contarDefeitos(traje),
    fortunaNecessarias: fortunaNecessarias(traje),
    invalido: motivosInvalidos.length > 0,
    motivosInvalidos,
    va,
    volume,
    durabilidade,
    vaDetalhe,
    vaContraTipos,
  };
}

/**
 * PV exigido para sustentar todos os trajes como montados (#501): pares de
 * mesmo custo fundem num patamar um acima e podem formar novo par, em
 * cascata, até não haver par. O exigido é o maior patamar restante.
 */
function pvExigido(custos: number[]): {
  total: number;
  acumulo: number;
  fusoes: Array<[number, number]>;
} {
  if (custos.length === 0) return { total: 0, acumulo: 0, fusoes: [] };
  const patamares = [...custos];
  const contagemFusoes = new Map<number, number>();
  for (;;) {
    patamares.sort((a, b) => a - b);
    const indicePar = patamares.findIndex(
      (custo, i) => i + 1 < patamares.length && patamares[i + 1] === custo,
    );
    if (indicePar === -1) break;
    const custo = patamares[indicePar];
    patamares.splice(indicePar, 2, custo + 1);
    contagemFusoes.set(custo, (contagemFusoes.get(custo) ?? 0) + 1);
  }
  const total = Math.max(1, ...patamares);
  return {
    total,
    acumulo: total - Math.max(...custos),
    fusoes: [...contagemFusoes.entries()].sort((a, b) => a[0] - b[0]),
  };
}

function escapar(texto: string): string {
  return texto.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function normalizarNome(nome: string): string {
  return nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

function nomesCatalogoQualidades(): string[] {
  return [
    "Máscara: básica (1ª compra)",
    "Máscara básica",
    ...CATALOGO_WIKI.flatMap((q) =>
    q.grupo
      ? [q.nome, `${q.grupo}: ${q.nome}`, `${q.grupo} ${q.nome}`]
      : [q.nome],
    ),
  ];
}

function nomesCatalogoDefeitos(): string[] {
  return DEFEITOS_WIKI.map((d) => d.nome);
}

let proximoId = 1;
function novoTraje(parcial: Partial<TrajeSim> = {}): TrajeSim {
  const id = proximoId++;
  return {
    id,
    nome: `Traje ${id}`,
    nt: 2,
    qualidade: "comum",
    qualidades: [],
    defeitos: [],
    mascaraBasica: false,
    comprasResistente: 1,
    tiposResistente: [""],
    comprasVulneravel: 1,
    tiposVulneravel: [""],
    personalizadas: [],
    defeitosPersonalizados: [],
    ...parcial,
  };
}

/**
 * Resumo em texto para copiar/exportar (#530): espelha os valores já
 * calculados na tela, sem recalcular regra nenhuma por fora.
 */
function montarResumoTexto(
  calculados: TrajeCalculado[],
  exigido: { total: number; acumulo: number },
  fortunaTotal: number,
  detalheAcumulo: string,
  simulacaoInvalida: boolean,
  valoresEditados: boolean,
): string {
  const linhas: string[] = ["Simulador de Traje — resumo"];
  if (simulacaoInvalida) {
    linhas.push("Simulação inválida: corrija o traço sinalizado na página.");
  } else {
    linhas.push(
      `PV mínimo exigido: ${exigido.total} (acúmulo ${exigido.acumulo}: ${detalheAcumulo})`,
    );
    linhas.push(
      `Qualidades de Fortuna necessárias: ${fortunaTotal}`,
    );
  }
  if (valoresEditados)
    linhas.push(
      "Valores editados nesta simulação (não são a regra publicada).",
    );
  for (const c of calculados) {
    const t = c.traje;
    const qualidadeNome =
      QUALIDADES_TRAJE.find((q) => q.id === t.qualidade)?.nome ?? t.qualidade;
    linhas.push(
      "",
      `${t.nome} — NT ${t.nt} ${NT_NOMES_WIKI[t.nt]}, ${qualidadeNome}`,
      `Custo PV ${c.custo} · NT ajustado PV ${c.ntAjustado} · VA ${c.va} · Volume ${c.volume} · Durabilidade ${c.durabilidade}${t.defeitos.includes("fragil") ? " (Frágil: metade da QA, arredondada para baixo)" : " (tabela QA)"}`,
      `Traços: ${plural(c.totalQualidades, "qualidade", "qualidades")} e ${plural(c.totalDefeitos, "defeito", "defeitos")}${c.fortunaNecessarias > 0 ? ` · ${plural(c.fortunaNecessarias, "Qualidade de Fortuna necessária", "Qualidades de Fortuna necessárias")}` : ""}`,
    );
    if (c.itens.length)
      linhas.push(
        "Qualidades:",
        ...c.itens.map(
          (i) =>
            `- ${i.nome} — ${i.pv === null ? "sem PV mínimo publicado" : `PV mínimo ${i.pv}`}`,
        ),
      );
    if (c.defeitosItens.length)
      linhas.push(
        "Defeitos:",
        ...c.defeitosItens.map(
          (d) =>
            `- ${d.nome}${d.pvMod !== 0 ? ` — PV ${d.pvMod > 0 ? "+" : ""}${d.pvMod}` : ""}`,
        ),
      );
    for (const r of c.vaContraTipos)
      linhas.push(`VA contra ${r.tipo} (${r.origem}): ${r.va}`);
    if (c.invalido)
      linhas.push(`Inválido: ${c.motivosInvalidos.join("; ")}.`);
  }
  if (calculados.length === 0) linhas.push("", "Nenhum traje montado.");
  return linhas.join("\n");
}

function setupSimuladorTraje() {
  const heading = document.getElementById("simulador-de-traje");
  if (!heading) return;
  const article = heading.closest("article") ?? document;
  if (article.querySelector("[data-simulador-traje]")) return;

  const CHAVE_STORAGE = "simulador-traje-v1";
  const trajeExemplo = (): TrajeSim =>
    novoTraje({
      nome: "Traje de exemplo",
      nt: 2,
      qualidade: "superior",
      qualidades: ["intimidador", "mascara-anti-escaneamento"],
      defeitos: ["chamativo", "com-pegada", "brechas"],
    });
  let valores = valoresDaWiki();
  let aviso = "";
  let trajes: TrajeSim[] = [trajeExemplo()];
  let alterada = false;
  try {
    const salvo = window.localStorage.getItem(CHAVE_STORAGE);
    if (salvo) {
      const dados = JSON.parse(salvo) as {
        trajes?: TrajeSim[];
        valores?: ValoresSim;
        alterada?: boolean;
      };
      if (Array.isArray(dados.trajes)) {
        trajes = dados.trajes.map((t) => ({
          ...novoTraje(),
          ...t,
          mascaraBasica: t.mascaraBasica === true,
          tiposResistente: Array.isArray(t.tiposResistente)
            ? t.tiposResistente
            : [""],
          comprasVulneravel:
            typeof t.comprasVulneravel === "number" ? t.comprasVulneravel : 1,
          tiposVulneravel: Array.isArray(t.tiposVulneravel)
            ? t.tiposVulneravel
            : [""],
          personalizadas: Array.isArray(t.personalizadas)
            ? t.personalizadas
            : [],
          defeitosPersonalizados: Array.isArray(t.defeitosPersonalizados)
            ? t.defeitosPersonalizados
            : [],
        }));
        proximoId = trajes.reduce((maior, t) => Math.max(maior, t.id), 0) + 1;
      }
      if (dados.valores) {
        // Merge profundo (#567): valores salvos antes de um traço novo
        // entrar no catálogo não têm o id dele; o merge raso apagava os
        // valores publicados dos traços novos (rótulo `undefined` e badge
        // "valores editados" no carregamento). Cada mapa salvo é completado
        // com os valores da wiki, preservando só o que foi editado.
        const wiki = valoresDaWiki();
        valores = {
          ntPv: Array.isArray(dados.valores.ntPv)
            ? wiki.ntPv.map((v, i) => dados.valores?.ntPv[i] ?? v)
            : wiki.ntPv,
          ajuste: { ...wiki.ajuste, ...(dados.valores.ajuste ?? {}) },
          qualidadePv: {
            ...wiki.qualidadePv,
            ...(dados.valores.qualidadePv ?? {}),
          },
          defeitoPvMod: {
            ...wiki.defeitoPvMod,
            ...(dados.valores.defeitoPvMod ?? {}),
          },
        };
      }
      alterada = dados.alterada === true;
    }
  } catch {
    // Sem armazenamento disponível, a simulação vive só nesta visita.
  }
  function salvar() {
    try {
      window.localStorage.setItem(
        CHAVE_STORAGE,
        JSON.stringify({ trajes, valores, alterada }),
      );
    } catch {
      // idem: persistência é conforto, não requisito do cálculo.
    }
  }
  function nomeLivre(): string {
    const usados = new Set(trajes.map((t) => t.nome));
    let n = 1;
    while (usados.has(`Traje ${n}`)) n++;
    return `Traje ${n}`;
  }
  function confirmarSubstituir(acaoTexto: string): boolean {
    return (
      !alterada ||
      window.confirm(
        `A simulação atual foi alterada. ${acaoTexto} vai substituí-la. Continuar?`,
      )
    );
  }
  let valoresAbertos = false;
  const avisosLocais = new Map<string, string>();
  const avisoLocal = (chave: string) =>
    avisosLocais.has(chave)
      ? `<p class="sim-traje-aviso" role="alert">${escapar(avisosLocais.get(chave) as string)}</p>`
      : "";
  const catalogosAbertos = new Set<number>();

  const raiz = document.createElement("section");
  raiz.className = "sim-traje";
  raiz.setAttribute("data-simulador-traje", "");
  heading.insertAdjacentElement("afterend", raiz);

  const seloEditado = (editado: boolean) =>
    editado ? ` <span class="sim-traje-selo">editado</span>` : "";

  function render() {
    for (const t of trajes) sanearTraje(t);
    const calculados = trajes.map((t) => calcularTraje(t, valores));
    const exigido = pvExigido(calculados.map((c) => c.custo));
    const maiorCusto = calculados.length
      ? Math.max(...calculados.map((c) => c.custo))
      : 0;
    const fortunaTotal = calculados.reduce(
      (total, c) => total + c.fortunaNecessarias,
      0,
    );
    const simulacaoInvalida = calculados.some((c) => c.invalido);
    const wiki = valoresDaWiki();
    const valoresEditados =
      valores.ntPv.some((v, i) => v !== wiki.ntPv[i]) ||
      QUALIDADES_TRAJE.some(
        (q) => valores.ajuste[q.id] !== wiki.ajuste[q.id],
      ) ||
      CATALOGO_WIKI.some(
        (q) => valores.qualidadePv[q.id] !== wiki.qualidadePv[q.id],
      ) ||
      DEFEITOS_WIKI.some(
        (d) => valores.defeitoPvMod[d.id] !== wiki.defeitoPvMod[d.id],
      );
    const detalheAcumulo = exigido.fusoes.length
      ? exigido.fusoes
          .map(
            ([custo, n]) =>
              n === 1
                ? `1 par de custo PV ${custo} fundido em patamar PV ${custo + 1}`
                : `${n} pares de custo PV ${custo} fundidos em patamar PV ${custo + 1}`,
          )
          .join("; ")
      : "sem acúmulo (nenhum par de mesmo custo)";

    const cartoes = calculados
      .map((c) => {
        const t = c.traje;
        const podeQualidade = podeAdicionarQualidade(t);
        const tracosTexto =
          t.qualidade === "extraordinario"
            ? c.fortunaNecessarias > 0
              ? `Extraordinário: ${plural(c.totalQualidades, "qualidade", "qualidades")} e ${plural(c.totalDefeitos, "defeito", "defeitos")} — <strong>${plural(c.fortunaNecessarias, "Qualidade de Fortuna necessária", "Qualidades de Fortuna necessárias")}</strong> (1 por qualidade a mais que defeitos).`
              : `Extraordinário: ${plural(c.totalQualidades, "qualidade", "qualidades")} e ${plural(c.totalDefeitos, "defeito", "defeitos")} — nenhuma Qualidade de Fortuna necessária.`
            : t.qualidade === "improvisado"
              ? `Improvisado: sem qualidade e com mais defeitos que qualidades — ${plural(c.totalDefeitos, "defeito", "defeitos")}${c.totalDefeitos === 0 ? " — escolha ao menos um defeito." : "."}`
              : t.qualidade === "comum"
                ? `Comum: sem traços.`
                : `Superior: saldo zero, cada qualidade exige um defeito: ${plural(c.totalQualidades, "qualidade", "qualidades")} e ${plural(c.totalDefeitos, "defeito", "defeitos")}${podeQualidade ? "." : " — escolha um defeito antes de outra qualidade."}`;
        const opcoesNt = NT_NOMES_WIKI.map(
          (nome, nt) =>
            `<option value="${nt}"${nt === t.nt ? " selected" : ""}>NT ${nt} ${nome} — PV ${valores.ntPv[nt]}</option>`,
        ).join("");
        const opcoesQualidade = QUALIDADES_TRAJE.map(
          (q) =>
            `<option value="${q.id}"${q.id === t.qualidade ? " selected" : ""}>${q.nome} (PV ${valores.ajuste[q.id] >= 0 ? "+" : ""}${valores.ajuste[q.id]})</option>`,
        ).join("");
        const maxComprasResistente =
          t.qualidade === "extraordinario"
            ? 20
            : Math.max(
                1,
                t.comprasResistente + (c.totalDefeitos - c.totalQualidades),
              );
        const caixas = CATALOGO_WIKI.map((cat) => {
          const marcada = t.qualidades.includes(cat.id);
          const base = valores.qualidadePv[cat.id];
          const pv =
            cat.id === "resistente-a-tipo"
              ? pvResistente(base, t.comprasResistente)
              : base;
          const motivoBloqueio = motivoBloqueioQualidade(t, cat);
          const bloqueada = motivoBloqueio !== null;
          const compras =
            cat.id === "resistente-a-tipo" && marcada
              ? ` <label class="sim-traje-compras">compras <input type="number" min="1" max="${maxComprasResistente}" value="${t.comprasResistente}" data-acao="compras-resistente" data-traje="${t.id}"></label>` +
                Array.from(
                  { length: t.comprasResistente },
                  (_, i) =>
                    ` <label class="sim-traje-compras">tipo ${i + 1} <input type="text" placeholder="tipo de dano" value="${escapar(t.tiposResistente[i] ?? "")}" data-acao="tipo-resistente" data-traje="${t.id}" data-indice="${i}"></label>`,
                ).join("")
              : "";
          const nomeCat = `${cat.grupo ? `${cat.grupo}: ` : ""}${cat.nome}`;
          const tooltip = bloqueada
            ? `${motivoBloqueio} Efeito: ${cat.efeito}`
            : `${nomeCat} — requisito: ${cat.requisito}. ${cat.efeito}`;
          const linha = `<li><label class="sim-traje-opcao${bloqueada ? " sim-traje-opcao-bloqueada" : ""}"${bloqueada ? ` tabindex="0"` : ""} data-tooltip="${escapar(tooltip)}"><input type="checkbox" data-acao="qualidade" data-traje="${t.id}" data-qualidade="${cat.id}"${marcada ? " checked" : ""}${bloqueada ? ` disabled aria-label="${escapar(`${nomeCat} — ${motivoBloqueio}`)}"` : ""}> <span>${nomeCat} — PV mínimo ${pv} <span class="sim-traje-nota">(requisito: ${cat.requisito})</span></span></label>${compras}</li>`;
          if (cat.id !== "mascara-cobertura-total") return linha;
          // Máscara básica avulsa (#530): selecionável sozinha; com nível
          // escolhido ela já está incluída (#500) e fica travada marcada,
          // sem duplicar a contagem.
          const basicaMarcada = temMascaraBasica(t);
          const basicaTravada = temNivelMascara(t);
          const basicaBloqueada =
            !basicaMarcada && !podeAdicionarQualidade(t);
          const basicaTooltip = basicaTravada
            ? `Máscara: básica (1ª compra) já incluída pelo Nível de Ocultação escolhido. ${EFEITO_MASCARA_BASICA}`
            : basicaBloqueada
              ? `${motivoEconomiaQualidade(t)} Efeito: ${EFEITO_MASCARA_BASICA}`
              : `Máscara: básica (1ª compra) — requisito: qualquer NT. ${EFEITO_MASCARA_BASICA}`;
          const linhaBasica = `<li><label class="sim-traje-opcao${basicaBloqueada ? " sim-traje-opcao-bloqueada" : ""}"${basicaTravada || basicaBloqueada ? ` tabindex="0"` : ""} data-tooltip="${escapar(basicaTooltip)}"><input type="checkbox" data-acao="mascara-basica" data-traje="${t.id}"${basicaMarcada ? " checked" : ""}${basicaTravada || basicaBloqueada ? ` disabled aria-label="${escapar(`Máscara: básica (1ª compra) — ${basicaTravada ? "já incluída pelo nível escolhido" : motivoEconomiaQualidade(t)}`)}"` : ""}> <span>Máscara: básica (1ª compra) — sem PV mínimo publicado <span class="sim-traje-nota">(requisito: qualquer NT)</span></span></label></li>`;
          return linhaBasica + linha;
        }).join("");
        const caixasDefeitos = DEFEITOS_WIKI.map((cat) => {
          const marcado = t.defeitos.includes(cat.id);
          const pvMod = valores.defeitoPvMod[cat.id];
          const motivoBloqueio = motivoBloqueioDefeito(t, cat);
          // Defeito marcado que sustenta a economia não pode sair: continua
          // válido (sem vermelho), desabilitado com o motivo em tooltip.
          const motivoNaoSai = marcado ? defeitoNaoPodeSair(t) : null;
          const motivo = motivoBloqueio ?? motivoNaoSai;
          const tooltipDefeito = motivo
            ? `${motivo} Efeito: ${cat.efeito}`
            : `${cat.nome} — requisito: ${cat.requisito}. ${cat.efeito}`;
          const comprasVuln =
            cat.id === "vulneravel-a-tipo" && marcado
              ? ` <label class="sim-traje-compras">compras <input type="number" min="1" max="20" value="${t.comprasVulneravel}" data-acao="compras-vulneravel" data-traje="${t.id}"></label>` +
                Array.from(
                  { length: t.comprasVulneravel },
                  (_, i) =>
                    ` <label class="sim-traje-compras">tipo ${i + 1} <input type="text" placeholder="tipo de dano" value="${escapar(t.tiposVulneravel[i] ?? "")}" data-acao="tipo-vulneravel" data-traje="${t.id}" data-indice="${i}"></label>`,
                ).join("")
              : "";
          return `<li><label class="sim-traje-opcao${motivoBloqueio ? " sim-traje-opcao-bloqueada" : ""}"${motivo ? ` tabindex="0"` : ""} data-tooltip="${escapar(tooltipDefeito)}"><input type="checkbox" data-acao="defeito" data-traje="${t.id}" data-defeito="${cat.id}"${marcado ? " checked" : ""}${motivo ? ` disabled aria-label="${escapar(`${cat.nome} — ${motivo}`)}"` : ""}> <span>${cat.nome}${pvMod !== 0 ? ` — PV ${pvMod > 0 ? "+" : ""}${pvMod}` : ""} <span class="sim-traje-nota">(requisito: ${cat.requisito})</span></span></label>${comprasVuln}</li>`;
        }).join("");
        const personalizadas = t.personalizadas
          .map(
            (p, i) =>
              `<li data-tooltip="${escapar(`${p.nome} — requisito: personalizada, PV mínimo ${p.pv}. Sem texto publicado no catálogo.`)}">${escapar(p.nome)} — PV mínimo ${p.pv} <button type="button" data-acao="remover-personalizada" data-traje="${t.id}" data-indice="${i}" aria-label="Remover qualidade ${escapar(p.nome)}">remover ${escapar(p.nome)}</button></li>`,
          )
          .join("");
        const defeitosPersonalizados = t.defeitosPersonalizados
          .map((nome, i) => {
            const motivoNaoSai = defeitoNaoPodeSair(t);
            return `<li${motivoNaoSai ? ` tabindex="0" data-tooltip="${escapar(motivoNaoSai)}"` : ""}>${escapar(nome)} <button type="button" data-acao="remover-defeito-personalizado" data-traje="${t.id}" data-indice="${i}"${motivoNaoSai ? " disabled" : ""} aria-label="Remover defeito ${escapar(nome)}">remover ${escapar(nome)}</button></li>`;
          })
          .join("");
        const itens = c.itens
          .map(
            (i) =>
              `<li>${escapar(i.nome)} — ${i.pv === null ? "sem PV mínimo publicado (compra básica)" : `PV mínimo ${i.pv}`}${i.requisitoOk ? "" : ` <span class="sim-traje-aviso">requisito: ${i.requisito}</span>`}</li>`,
          )
          .join("");
        const itensDefeitos = c.defeitosItens
          .map(
            (d) =>
              `<li>${escapar(d.nome)}${d.pvMod !== 0 ? ` — PV ${d.pvMod > 0 ? "+" : ""}${d.pvMod}` : ""}${d.requisitoOk ? "" : ` <span class="sim-traje-aviso">requisito: ${d.requisito}</span>`}</li>`,
          )
          .join("");
        return `<article class="sim-traje-cartao">
          <header>
            <input class="sim-traje-nome" type="text" value="${escapar(t.nome)}" data-acao="nome" data-traje="${t.id}" aria-label="Nome do traje">
            <span class="sim-traje-acoes-cartao">
              <button type="button" data-acao="duplicar-traje" data-traje="${t.id}">Duplicar traje</button>
              <button type="button" data-acao="remover-traje" data-traje="${t.id}">Remover traje</button>
            </span>
          </header>
          <div class="sim-traje-campos">
            <label>NT <select data-acao="nt" data-traje="${t.id}">${opcoesNt}</select></label>
            <label>Qualidade do traje <select data-acao="qualidade-traje" data-traje="${t.id}">${opcoesQualidade}</select></label>
          </div>
          ${avisoLocal(`${t.id}:qualidade-traje`)}
          <p class="sim-traje-custo">NT ajustado PV ${c.ntAjustado} · maior qualidade PV ${c.itens.some((i) => i.pv !== null) ? Math.max(...c.itens.map((i) => i.pv).filter((pv): pv is number => pv !== null)) : "—"} · <strong>custo PV ${c.custo}</strong>${c.fortunaNecessarias > 0 ? ` · <strong>${plural(c.fortunaNecessarias, "Qualidade de Fortuna", "Qualidades de Fortuna")}</strong>` : ""}</p>
          <p class="sim-traje-va"><strong>VA ${c.va}</strong> · <strong>Volume ${c.volume}</strong> <span class="sim-traje-nota">(${c.vaDetalhe.map(escapar).join("; ")}; Volume do NT ${NT_VOLUME_WIKI[t.nt]} com qualidade ${t.qualidade}${t.defeitos.includes("sem-elmo") ? ", Sem Elmo −1" : ""}${t.defeitos.includes("volumoso") ? ", Volumoso +2 (depois do ajuste da qualidade)" : ""}, nunca abaixo de zero.${t.qualidades.includes("computador-portatil") ? " Computador Portátil adiciona Volume 3, −1 para cada 4 PV (mínimo 0), calculado pelo custo PV do traje." : ""} Valores do <a href="/sistemas/recursos/trajes">Sistema de Trajes</a>; editar PV mínimo não altera VA/Volume.)</span></p>
          ${c.vaContraTipos.length ? `<p class="sim-traje-va-tipo">VA contra o tipo (à parte do VA geral): ${c.vaContraTipos.map((r) => `<strong>${escapar(r.tipo)} (${escapar(r.origem)}): VA ${r.va}</strong>`).join(" · ")}</p>` : ""}
          <p class="sim-traje-durabilidade"><strong>Durabilidade ${c.durabilidade}</strong> <span class="sim-traje-nota">(tabela QA de Combate para traje ${t.qualidade}${t.defeitos.includes("fragil") ? `, metade de ${DURABILIDADE_QA[t.qualidade]} arredondada para baixo pelo defeito Frágil` : ""}.)</span></p>
          <p class="sim-traje-tracos">${tracosTexto}</p>
          ${c.invalido ? `<p class="sim-traje-aviso" role="alert">Traje inválido: ${c.motivosInvalidos.map(escapar).join("; ")}.</p>` : ""}
          ${c.itens.length ? `<p class="sim-traje-nota">Qualidades:</p><ul class="sim-traje-itens">${itens}</ul>` : ""}
          ${c.defeitosItens.length ? `<p class="sim-traje-nota">Defeitos:</p><ul class="sim-traje-itens">${itensDefeitos}</ul>` : ""}
          <details class="sim-traje-catalogo" data-traje="${t.id}"${catalogosAbertos.has(t.id) ? " open" : ""}>
            <summary>Qualidades e defeitos do traje</summary>
            <h4>Defeitos (escolha primeiro)</h4>
            <ul>${caixasDefeitos}</ul>
            ${defeitosPersonalizados ? `<ul>${defeitosPersonalizados}</ul>` : ""}
            <div class="sim-traje-personalizada${t.qualidade === "comum" ? " sim-traje-opcao-bloqueada" : ""}"${t.qualidade === "comum" ? ` tabindex="0" data-tooltip="Comum não tem traços."` : ""}>
              <input type="text" placeholder="Defeito personalizado" data-campo="nome-defeito-personalizado" data-traje="${t.id}"${t.qualidade === "comum" ? " disabled" : ""}>
              <button type="button" data-acao="adicionar-defeito-personalizado" data-traje="${t.id}"${t.qualidade === "comum" ? " disabled" : ""}>Adicionar defeito</button>
            </div>
            ${avisoLocal(`${t.id}:defeito-personalizado`)}
            <h4>Qualidades</h4>
            <ul>${caixas}</ul>
            ${personalizadas ? `<ul>${personalizadas}</ul>` : ""}
            <div class="sim-traje-personalizada${podeQualidade ? "" : " sim-traje-opcao-bloqueada"}"${podeQualidade ? "" : ` tabindex="0" data-tooltip="${escapar(motivoEconomiaQualidade(t) ?? "")}"`}>
              <input type="text" placeholder="Qualidade personalizada" data-campo="nome-personalizada" data-traje="${t.id}"${podeQualidade ? "" : " disabled"}>
              <input type="number" min="0" max="20" value="4" data-campo="pv-personalizada" data-traje="${t.id}" aria-label="PV mínimo da qualidade personalizada"${podeQualidade ? "" : " disabled"}>
              <button type="button" data-acao="adicionar-personalizada" data-traje="${t.id}"${podeQualidade ? "" : " disabled"}>Adicionar</button>
            </div>
            ${avisoLocal(`${t.id}:personalizada`)}
            <p class="sim-traje-nota">Máscara: a básica (1ª compra) pode ser escolhida sozinha, contando 1 qualidade; selecionar um Nível de Ocultação a inclui sem duplicar (básica + 1 nível = 2 qualidades; níveis seguintes somam 1 cada; remover todos os níveis remove a básica automática). A compra básica não tem PV mínimo publicado, então não inventa custo: vale o maior PV entre NT ajustado e níveis. Cada compra de Resistente a [Tipo de Dano] conta como uma qualidade.</p>
          </details>
        </article>`;
      })
      .join("");

    const linhasNt = NT_NOMES_WIKI.map(
      (nome, nt) =>
        `<label><span class="sim-traje-valor-nome">NT ${nt} ${nome}</span> <span class="sim-traje-valor-campo"><input type="number" min="0" max="20" value="${valores.ntPv[nt]}" data-valor="nt" data-indice="${nt}"> <span class="sim-traje-wiki">wiki: ${NT_PV_WIKI[nt]}</span>${seloEditado(valores.ntPv[nt] !== NT_PV_WIKI[nt])}</span></label>`,
    ).join("");
    const linhasAjuste = QUALIDADES_TRAJE.map(
      (q) =>
        `<label><span class="sim-traje-valor-nome">${q.nome}</span> <span class="sim-traje-valor-campo"><input type="number" min="-5" max="10" value="${valores.ajuste[q.id]}" data-valor="ajuste" data-indice="${q.id}"> <span class="sim-traje-wiki">wiki: ${q.ajusteWiki >= 0 ? "+" : ""}${q.ajusteWiki}</span>${seloEditado(valores.ajuste[q.id] !== q.ajusteWiki)}</span></label>`,
    ).join("");
    const linhasCatalogo = CATALOGO_WIKI.map(
      (cat) =>
        `<label title="${escapar(cat.efeito)}"><span class="sim-traje-valor-nome">${cat.grupo ? `${cat.grupo}: ` : ""}${cat.nome}</span> <span class="sim-traje-valor-campo"><input type="number" min="0" max="20" value="${valores.qualidadePv[cat.id]}" data-valor="qualidade" data-indice="${cat.id}"> <span class="sim-traje-wiki">wiki: ${cat.pvWiki}</span>${seloEditado(valores.qualidadePv[cat.id] !== cat.pvWiki)}</span></label>`,
    ).join("");
    const linhasDefeitos = DEFEITOS_WIKI.map(
      (cat) =>
        `<label title="${escapar(cat.efeito)}"><span class="sim-traje-valor-nome">${cat.nome}</span> <span class="sim-traje-valor-campo"><input type="number" min="-5" max="10" value="${valores.defeitoPvMod[cat.id]}" data-valor="defeito" data-indice="${cat.id}"> <span class="sim-traje-wiki">wiki: ${cat.pvModWiki > 0 ? "+" : ""}${cat.pvModWiki}</span>${seloEditado(valores.defeitoPvMod[cat.id] !== cat.pvModWiki)}</span></label>`,
    ).join("");

    raiz.innerHTML = `
      <div class="sim-traje-resumo" aria-live="polite">
        ${
          simulacaoInvalida
            ? `<p class="sim-traje-exigido"><strong>Simulação inválida</strong> — corrija ou remova o traço sinalizado; o PV exigido não é válido até lá.</p>`
            : `<p class="sim-traje-exigido"><strong>PV mínimo exigido: ${exigido.total}</strong> · <strong>Qualidades de Fortuna necessárias: ${fortunaTotal}</strong></p>
        <p>Maior custo PV ${maiorCusto} + acúmulo ${exigido.acumulo}: ${detalheAcumulo}. Fortuna: 1 por qualidade a mais que defeitos, só em traje Extraordinário.</p>`
        }
        ${valoresEditados ? `<p><span class="sim-traje-selo">valores editados</span> <span class="sim-traje-nota">o total usa valores editados nesta simulação, não a regra publicada.</span></p>` : ""}
        ${aviso ? `<p class="sim-traje-aviso">${escapar(aviso)}</p>` : ""}
      </div>
      <div class="sim-traje-controles">
        <button type="button" data-acao="adicionar-traje">Adicionar traje</button>
        <button type="button" data-acao="exemplo-qualidade">Exemplo: PV 4 + qualidades 5 e 6</button>
        <button type="button" data-acao="exemplo-dois">Exemplo: dois trajes PV 7</button>
        <button type="button" data-acao="copiar-resumo">Copiar resumo dos trajes</button>
        <button type="button" data-acao="resetar">Limpar / resetar simulação</button>
      </div>
      <div class="sim-traje-cartoes">${cartoes || "<p>Nenhum traje montado.</p>"}</div>
      <details class="sim-traje-valores"${valoresAbertos ? " open" : ""}>
        <summary>Valores da simulação (PV mínimo editável)</summary>
        <p class="sim-traje-nota">Editar um valor recalcula o PV mínimo exigido só nesta simulação. Valor editado não é regra aprovada e não altera a wiki; o valor publicado aparece ao lado de cada campo.</p>
        <h4>PV mínimo por NT</h4><div class="sim-traje-grade">${linhasNt}</div>
        <h4>Ajuste de PV pela qualidade do traje</h4><div class="sim-traje-grade">${linhasAjuste}</div>
        <h4>PV mínimo das qualidades</h4><div class="sim-traje-grade">${linhasCatalogo}</div>
        <h4>Modificador de PV dos defeitos</h4><div class="sim-traje-grade">${linhasDefeitos}</div>
        <button type="button" data-acao="restaurar-valores">Restaurar valores da wiki</button>
      </details>`;
    salvar();
  }

  raiz.addEventListener("click", (evento) => {
    const alvo = (evento.target as HTMLElement).closest<HTMLElement>(
      "[data-acao]",
    );
    if (!alvo || (alvo as HTMLButtonElement).disabled) return;
    const acao = alvo.dataset.acao;
    const id = Number(alvo.dataset.traje);
    const traje = trajes.find((t) => t.id === id);
    aviso = "";
    if (acao === "adicionar-traje") {
      trajes.push(novoTraje({ nome: nomeLivre() }));
      alterada = true;
    } else if (acao === "duplicar-traje" && traje) {
      const copia: TrajeSim = JSON.parse(JSON.stringify(traje)) as TrajeSim;
      copia.id = proximoId++;
      let nomeCopia = `${traje.nome} (cópia)`;
      let sufixo = 2;
      while (trajes.some((t) => t.nome === nomeCopia))
        nomeCopia = `${traje.nome} (cópia ${sufixo++})`;
      copia.nome = nomeCopia;
      trajes.push(copia);
      alterada = true;
    } else if (acao === "remover-traje") {
      if (!confirmarSubstituir("Remover este traje")) return;
      trajes = trajes.filter((t) => t.id !== id);
      alterada = true;
    } else if (acao === "resetar") {
      if (!confirmarSubstituir("Resetar")) return;
      trajes = [trajeExemplo()];
      valores = valoresDaWiki();
      avisosLocais.clear();
      alterada = false;
    } else if (acao === "restaurar-valores") {
      valores = valoresDaWiki();
      alterada = true;
    } else if (acao === "exemplo-qualidade") {
      if (!confirmarSubstituir("Carregar o exemplo")) return;
      trajes = [trajeExemplo()];
      alterada = false;
    } else if (acao === "exemplo-dois") {
      if (!confirmarSubstituir("Carregar o exemplo")) return;
      trajes = [
        novoTraje({ nome: "Traje A", nt: 5, qualidade: "comum" }),
        novoTraje({ nome: "Traje B", nt: 5, qualidade: "comum" }),
      ];
      alterada = false;
    } else if (acao === "adicionar-personalizada" && traje) {
      if (!podeAdicionarQualidade(traje)) {
        aviso = motivoEconomiaQualidade(traje) ?? "";
      } else {
        const nome = raiz
          .querySelector<HTMLInputElement>(
            `[data-campo="nome-personalizada"][data-traje="${id}"]`,
          )
          ?.value.trim();
        const pv = Number(
          raiz.querySelector<HTMLInputElement>(
            `[data-campo="pv-personalizada"][data-traje="${id}"]`,
          )?.value,
        );
        const duplicada =
          nome !== undefined &&
          [
            ...nomesCatalogoQualidades(),
            ...traje.personalizadas.map((p) => p.nome),
          ].some(
            (existente) => normalizarNome(existente) === normalizarNome(nome),
          );
        if (!nome) {
          avisosLocais.set(
            `${id}:personalizada`,
            "Informe o nome da qualidade personalizada.",
          );
        } else if (duplicada) {
          avisosLocais.set(
            `${id}:personalizada`,
            `"${nome}" já existe no catálogo ou neste traje; duplicata recusada.`,
          );
        } else if (!Number.isInteger(pv) || pv < 0 || pv > 20) {
          avisosLocais.set(
            `${id}:personalizada`,
            "PV mínimo recusado: use um inteiro entre 0 e 20.",
          );
        } else {
          avisosLocais.delete(`${id}:personalizada`);
          traje.personalizadas.push({ nome, pv });
        }
      }
    } else if (acao === "remover-personalizada" && traje) {
      traje.personalizadas.splice(Number(alvo.dataset.indice), 1);
    } else if (acao === "adicionar-defeito-personalizado" && traje) {
      if (traje.qualidade === "comum") {
        aviso = "Comum não tem traços.";
        render();
        return;
      }
      const nome = raiz
        .querySelector<HTMLInputElement>(
          `[data-campo="nome-defeito-personalizado"][data-traje="${id}"]`,
        )
        ?.value.trim();
      const duplicado =
        nome !== undefined &&
        [...nomesCatalogoDefeitos(), ...traje.defeitosPersonalizados].some(
          (existente) => normalizarNome(existente) === normalizarNome(nome),
        );
      if (!nome) {
        avisosLocais.set(
          `${id}:defeito-personalizado`,
          "Informe o nome do defeito personalizado.",
        );
      } else if (duplicado) {
        avisosLocais.set(
          `${id}:defeito-personalizado`,
          `"${nome}" já existe no catálogo ou neste traje; duplicata recusada.`,
        );
      } else {
        avisosLocais.delete(`${id}:defeito-personalizado`);
        traje.defeitosPersonalizados.push(nome);
      }
    } else if (acao === "remover-defeito-personalizado" && traje) {
      const motivoNaoSai = defeitoNaoPodeSair(traje);
      if (motivoNaoSai) {
        aviso = motivoNaoSai;
      } else {
        traje.defeitosPersonalizados.splice(Number(alvo.dataset.indice), 1);
      }
    } else if (acao === "copiar-resumo") {
      const calculados = trajes.map((t) => calcularTraje(t, valores));
      const exigido = pvExigido(calculados.map((c) => c.custo));
      const fortunaTotal = calculados.reduce(
        (total, c) => total + c.fortunaNecessarias,
        0,
      );
      const wiki = valoresDaWiki();
      const valoresEditados =
        valores.ntPv.some((v, i) => v !== wiki.ntPv[i]) ||
        QUALIDADES_TRAJE.some(
          (q) => valores.ajuste[q.id] !== wiki.ajuste[q.id],
        ) ||
        CATALOGO_WIKI.some(
          (q) => valores.qualidadePv[q.id] !== wiki.qualidadePv[q.id],
        ) ||
        DEFEITOS_WIKI.some(
          (d) => valores.defeitoPvMod[d.id] !== wiki.defeitoPvMod[d.id],
        );
      const detalheAcumulo = exigido.fusoes.length
        ? exigido.fusoes
            .map(([custo, n]) =>
              n === 1
                ? `1 par de custo PV ${custo} fundido em patamar PV ${custo + 1}`
                : `${n} pares de custo PV ${custo} fundidos em patamar PV ${custo + 1}`,
            )
            .join("; ")
        : "sem acúmulo (nenhum par de mesmo custo)";
      const texto = montarResumoTexto(
        calculados,
        exigido,
        fortunaTotal,
        detalheAcumulo,
        calculados.some((c) => c.invalido),
        valoresEditados,
      );
      const confirmar = (ok: boolean) => {
        aviso = ok
          ? "Resumo dos trajes copiado."
          : "Não foi possível copiar automaticamente; selecione o resumo na página.";
        render();
      };
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(texto).then(
          () => confirmar(true),
          () => confirmar(false),
        );
      } else {
        const area = document.createElement("textarea");
        area.value = texto;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        let ok = false;
        try {
          ok = document.execCommand("copy");
        } catch {
          ok = false;
        }
        area.remove();
        confirmar(ok);
      }
      return;
    } else return;
    if (
      acao !== "exemplo-qualidade" &&
      acao !== "exemplo-dois" &&
      acao !== "resetar"
    )
      alterada = true;
    render();
  });

  raiz.addEventListener("change", (evento) => {
    const alvo = evento.target as HTMLInputElement | HTMLSelectElement;
    const acao = alvo.dataset.acao;
    const id = Number(alvo.dataset.traje);
    const traje = trajes.find((t) => t.id === id);
    aviso = "";
    if (acao === "nome" && traje) traje.nome = alvo.value;
    else if (acao === "nt" && traje) traje.nt = Number(alvo.value);
    else if (acao === "qualidade-traje" && traje) {
      // Trocar a qualidade vale sempre; sanearTraje remove no render os
      // traços incompatíveis com a nova economia (#554).
      avisosLocais.delete(`${id}:qualidade-traje`);
      traje.qualidade = alvo.value as QualidadeTraje;
    } else if (acao === "qualidade" && traje) {
      const qid = alvo.dataset.qualidade as string;
      const marcada = (alvo as HTMLInputElement).checked;
      const catQ = CATALOGO_WIKI.find((q) => q.id === qid);
      const requisitoQOk =
        catQ !== undefined &&
        (catQ.ntMin === undefined || traje.nt >= catQ.ntMin) &&
        (catQ.ntMax === undefined || traje.nt <= catQ.ntMax);
      if (marcada && !requisitoQOk) {
        aviso = `${catQ?.nome} não pode ser escolhido neste NT: requisito ${catQ?.requisito}.`;
      } else if (
        marcada &&
        qid === "escorregadio" &&
        traje.defeitos.includes("com-pegada")
      ) {
        aviso = "Escorregadio não pode ser adquirido junto com Com Pegada.";
      } else if (
        marcada &&
        !podeAdicionarQualidade(traje, vagasDaQualidade(traje, qid))
      ) {
        aviso =
          motivoEconomiaQualidade(traje, vagasDaQualidade(traje, qid)) ?? "";
      } else {
        traje.qualidades = marcada
          ? [...new Set([...traje.qualidades, qid])]
          : traje.qualidades.filter((q) => q !== qid);
      }
    } else if (acao === "mascara-basica" && traje) {
      const marcada = (alvo as HTMLInputElement).checked;
      if (marcada && !temMascaraBasica(traje) && !podeAdicionarQualidade(traje)) {
        aviso = motivoEconomiaQualidade(traje) ?? "";
      } else if (!marcada && temNivelMascara(traje)) {
        aviso =
          "A máscara básica está incluída pelo Nível de Ocultação escolhido; remova os níveis para tirá-la.";
      } else {
        traje.mascaraBasica = marcada;
      }
    } else if (acao === "defeito" && traje) {
      const did = alvo.dataset.defeito as string;
      const marcado = (alvo as HTMLInputElement).checked;
      const catD = DEFEITOS_WIKI.find((d) => d.id === did);
      const requisitoDOk =
        catD !== undefined &&
        (catD.ntMin === undefined || traje.nt >= catD.ntMin) &&
        (catD.ntMax === undefined || traje.nt <= catD.ntMax);
      if (marcado && !requisitoDOk) {
        aviso = `${catD?.nome} não pode ser escolhido neste NT: requisito ${catD?.requisito}.`;
      } else if (
        marcado &&
        did === "com-pegada" &&
        traje.qualidades.includes("escorregadio")
      ) {
        aviso = "Com Pegada não pode ser adquirido junto com Escorregadio.";
      } else if (marcado && traje.qualidade === "comum") {
        aviso = "Comum não tem traços.";
      } else if (!marcado && defeitoNaoPodeSair(traje)) {
        aviso = defeitoNaoPodeSair(traje) ?? "";
      } else {
        traje.defeitos = marcado
          ? [...new Set([...traje.defeitos, did])]
          : traje.defeitos.filter((d) => d !== did);
      }
    } else if (acao === "compras-resistente" && traje) {
      const bruto = Number(alvo.value);
      const pedidas = Number.isInteger(bruto)
        ? Math.max(1, Math.min(20, bruto))
        : traje.comprasResistente;
      if (!Number.isInteger(bruto))
        aviso =
          "Compras recusadas: use um número inteiro. O valor anterior foi mantido.";
      const maximo =
        traje.qualidade === "extraordinario"
          ? 20
          : Math.max(
              1,
              traje.comprasResistente +
                (contarDefeitos(traje) - contarQualidades(traje)),
            );
      traje.comprasResistente = Math.min(pedidas, maximo);
      while (traje.tiposResistente.length < traje.comprasResistente)
        traje.tiposResistente.push("");
      traje.tiposResistente = traje.tiposResistente.slice(
        0,
        traje.comprasResistente,
      );
      if (pedidas > maximo)
        aviso =
          "Cada compra conta como qualidade: em Superior, escolha um defeito antes de outra compra.";
    } else if (acao === "tipo-resistente" && traje) {
      traje.tiposResistente[Number(alvo.dataset.indice)] = alvo.value;
    } else if (acao === "compras-vulneravel" && traje) {
      traje.comprasVulneravel = Math.max(
        1,
        Math.min(20, Number(alvo.value) || 1),
      );
      while (traje.tiposVulneravel.length < traje.comprasVulneravel)
        traje.tiposVulneravel.push("");
      traje.tiposVulneravel = traje.tiposVulneravel.slice(
        0,
        traje.comprasVulneravel,
      );
    } else if (acao === "tipo-vulneravel" && traje) {
      traje.tiposVulneravel[Number(alvo.dataset.indice)] = alvo.value;
    } else if (alvo.dataset.valor) {
      const numero = Number(alvo.value);
      const minimo = Number((alvo as HTMLInputElement).min);
      const maximo = Number((alvo as HTMLInputElement).max);
      if (!Number.isInteger(numero) || numero < minimo || numero > maximo) {
        aviso = `Valor recusado: use um inteiro entre ${minimo} e ${maximo}. O valor anterior foi mantido.`;
        valoresAbertos = true;
        render();
        return;
      }
      if (alvo.dataset.valor === "nt")
        valores.ntPv[Number(alvo.dataset.indice)] = numero;
      else if (alvo.dataset.valor === "ajuste")
        valores.ajuste[alvo.dataset.indice as QualidadeTraje] = numero;
      else if (alvo.dataset.valor === "defeito")
        valores.defeitoPvMod[alvo.dataset.indice as string] = numero;
      else valores.qualidadePv[alvo.dataset.indice as string] = numero;
      valoresAbertos = true;
    } else return;
    alterada = true;
    render();
  });

  raiz.addEventListener(
    "toggle",
    (evento) => {
      const alvo = evento.target as HTMLElement;
      if (alvo.classList?.contains("sim-traje-valores"))
        valoresAbertos = (alvo as HTMLDetailsElement).open;
      if (alvo.classList?.contains("sim-traje-catalogo")) {
        const id = Number(alvo.dataset.traje);
        if ((alvo as HTMLDetailsElement).open) catalogosAbertos.add(id);
        else catalogosAbertos.delete(id);
      }
    },
    true,
  );

  render();
}

document.addEventListener("nav", setupSimuladorTraje);
setupSimuladorTraje();
