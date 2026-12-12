// Dados do prédio, das tipologias e das unidades. Tudo fictício: troque aqui andares, preços, status e textos.
// A Arbo tem um apartamento por andar: 2º ao 20º são o tipo, o 21º é a cobertura.
// Prédio com mais de uma unidade por andar: ver `unidades` na tipologia (mais abaixo).

// ---------- o prédio ----------
export const PREDIO = {
  // do primeiro ao último andar com unidades: o mesmo número que o mapa dos andares pinta em R (rgb(andar, 0, 255))
  primeiro: 2,
  ultimo: 21,
  // o andar de exemplo: os botões "Ver em 3D" das seções abrem nele, e a página se prepara por ele
  exemplo: 14,
  // o andar que abre com o voo (public/video/cobertura-*.mp4); null se não houver voo
  voo: 21,
  // a régua dos números à esquerda da torre sai destes dois andares (os de desenho regular; o embasamento e a
  // cobertura costumam ter outro). Prédio regular: [primeiro, ultimo]
  regua: [4, 20],
};

/** a tipologia de cada andar (uma chave de TIPOLOGIAS) */
export const tipologiaDoAndar = (andar) => (andar === 21 ? 'cobertura' : 'tipo');

export const STATUS = {
  disponivel: 'Disponível',
  reservado: 'Reservado',
  vendido: 'Vendido',
};

// status por andar, num prédio de um apartamento por andar (o que não está aqui é "disponivel")
const STATUS_ANDAR = {
  2: 'vendido', 3: 'vendido', 5: 'reservado', 6: 'vendido', 9: 'vendido', 11: 'reservado',
  13: 'vendido', 16: 'reservado', 18: 'vendido', 20: 'reservado',
};

// status por apartamento, num prédio de várias unidades por andar: { 1401: 'vendido', 1403: 'reservado' }
const STATUS_UNIDADE = {};

/** "R$ 9,4 mi": o 2º andar parte de 9,4 mi e cada andar acima vale cerca de 1,2% mais */
export const precoTipo = (andar) => 9.4 * 1.012 ** (andar - 2);

export const TIPOLOGIAS = {
  tipo: {
    nome: 'Tipo',
    titulo: (andar) => `Apartamento ${andar}1`,
    area: 248,
    suites: 3,
    vagas: 4,
    resumo: 'Tipo · 3 suítes · 248 m²',
    // preço em milhões de reais (número) ou um texto ("Sob consulta")
    preco: precoTipo,
    texto:
      'Um apartamento por andar, com a sala voltada para o norte. O living de 14 m de frente se abre inteiro para a varanda gourmet, a cozinha tem ilha de mármore e o home office fica no fundo, longe da rua.',
    numeros: [
      ['248 m²', 'área privativa'],
      ['3', 'suítes'],
      ['4', 'vagas'],
    ],
    corte: { img: '/img/tipo/corte', fundo: '#03070d' },
    // ordem da galeria: a primeira é a que a página pré-carrega
    comodos: [
      ['living', 'Living e jantar'],
      ['cozinha', 'Cozinha'],
      ['suite_master', 'Suíte master'],
      ['banho_master', 'Banho master'],
      ['home_office', 'Home office'],
      ['varanda', 'Varanda gourmet'],
    ],
    // Várias unidades por andar: uma linha por final; o número do apartamento é o andar seguido do final (1401).
    // Com a lista, o card do andar mostra o resumo (4 unidades · 2 disponíveis, a partir de R$ ...), a planta é a do
    // pavimento e o card da planta lista as unidades. Sem a lista, o andar é um apartamento só (a Arbo).
    // Com a lista, `area`, `suites`, `vagas` e `resumo` da tipologia deixam de aparecer (podem sair); os `comodos` são
    // os do decorado (uma unidade do pavimento, com os pontos marcados nela).
    // unidades: [
    //   { final: '01', area: 112, dormitorios: 3, suites: 1, vagas: 2, preco: (andar) => 0.98 * 1.01 ** (andar - 1) },
    //   { final: '02', area: 84, dormitorios: 2, suites: 1, vagas: 1, preco: (andar) => 0.72 * 1.01 ** (andar - 1) },
    // ],
  },
  cobertura: {
    nome: 'Cobertura',
    titulo: () => 'Cobertura',
    area: 316,
    suites: 2,
    vagas: 6,
    resumo: 'Cobertura · 316 m²',
    preco: () => 'Sob consulta',
    texto:
      'A última laje, recuada da fachada. Planta em L com living de canto envidraçado em duas faces, cozinha em nogueira com ilha de pedra preta e 100 m² de terraço descoberto com piscina de borda de 9 m.',
    numeros: [
      ['316 m²', '216 internos + 100 de terraço'],
      ['2', 'suítes amplas'],
      ['6', 'vagas'],
    ],
    corte: { img: '/img/cobertura/corte', fundo: '#0d141c' },
    comodos: [
      ['living', 'Living de canto'],
      ['terraco', 'Terraço e piscina'],
      ['cozinha', 'Cozinha'],
      ['suite_master', 'Suíte master'],
      ['banho_master', 'Banho master'],
    ],
  },
};

// ---------- montagem (não precisa mexer daqui para baixo) ----------
/** 10,8 → "R$ 10,8 mi"; 1,05 → "R$ 1,05 mi"; 0,85 → "R$ 850 mil"; um texto passa como está */
export const reais = (v) => {
  if (typeof v !== 'number') return v;
  if (v >= 2) return `R$ ${v.toFixed(1).replace('.', ',')} mi`;
  if (v >= 1) return `R$ ${v.toFixed(2).replace(/0$/, '').replace('.', ',')} mi`;
  return `R$ ${Math.round(v * 1000)} mil`;
};

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

export const ANDARES = {};
for (let andar = PREDIO.primeiro; andar <= PREDIO.ultimo; andar++) {
  const tipologia = tipologiaDoAndar(andar);
  const tip = TIPOLOGIAS[tipologia];
  if (!tip?.unidades?.length) {
    // um apartamento por andar
    const status = STATUS_ANDAR[andar] ?? 'disponivel';
    const preco = reais(tip.preco(andar));
    ANDARES[andar] = {
      andar,
      tipologia,
      status,
      preco,
      resumo: tip.resumo,
      precoCard: status === 'vendido' ? 'Unidade vendida' : preco,
      unidades: null,
    };
    continue;
  }
  // várias unidades por andar
  const unidades = tip.unidades.map((un) => {
    const numero = `${andar}${un.final}`;
    const status = STATUS_UNIDADE[numero] ?? 'disponivel';
    const valor = un.preco(andar);
    return { ...un, numero, status, valor, preco: reais(valor) };
  });
  const livres = unidades.filter((u) => u.status !== 'vendido');
  const disponiveis = unidades.filter((u) => u.status === 'disponivel').length;
  const status = disponiveis ? 'disponivel' : livres.length ? 'reservado' : 'vendido';
  const valores = livres.map((u) => u.valor).filter((v) => typeof v === 'number');
  const preco = valores.length ? `a partir de ${reais(Math.min(...valores))}` : livres.length ? reais(livres[0].valor) : 'Andar vendido';
  ANDARES[andar] = {
    andar,
    tipologia,
    status,
    preco,
    resumo: `${plural(unidades.length, 'unidade', 'unidades')} · ${plural(disponiveis, 'disponível', 'disponíveis')}`,
    precoCard: preco,
    unidades,
  };
}

export const ordinal = (n) => `${n}º`;
