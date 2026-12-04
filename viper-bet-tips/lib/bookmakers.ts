// Dados ESTRUTURAIS (não-traduzíveis): id, região e categorias.
// Os textos exibidos (nome, bônus, features) vêm dos arquivos messages/*.json
// usando este mesmo "id" como chave em bookmakers.<id>.
// Os LINKS DE AFILIADO ficam em lib/affiliate-links.ts — edite só lá.

export type Country = 'BR' | 'CO' | 'AR' | 'PE' | 'PA' | 'US' | 'CA' | 'MX' | 'GB' | 'DE' | 'PT' | 'FR' | 'SE' | 'DK' | 'GR' | 'PL' | 'IE' | 'AU' | 'NZ' | 'NG' | 'KE' | 'ZA' | 'GH' | 'TZ' | 'UG' | 'ZM';

// Verticais de igaming cobertos pelo site. Para adicionar um novo:
// (1) adicione a chave aqui, (2) adicione o rótulo em categories/categoryFilters
// nos 7 arquivos messages/*.json, (3) inclua nas casas de apostas que oferecem.
export type Category =
  | 'sports' // apostas esportivas pré-jogo
  | 'live' // apostas ao vivo / in-play
  | 'casino' // cassino tradicional (mesa, RNG)
  | 'liveCasino' // cassino com dealer ao vivo
  | 'slots' // caça-níqueis
  | 'poker'
  | 'bingo'
  | 'esports' // apostas em e-sports (CS, LoL, Dota...)
  | 'virtualSports' // esportes virtuais/simulados
  | 'fantasySports' // daily fantasy sports
  | 'horseRacing' // turfe
  | 'crashGames' // jogos crash (Aviator, Spaceman...)
  | 'scratchCards'; // raspadinhas

export interface BookmakerConfig {
  id: string;
  countries: Country[]; // países onde a casa opera (filtro dentro da aba)
  categories: Category[]; // quais verticais essa plataforma oferece
}

export const BOOKMAKERS: BookmakerConfig[] = [
  {
    id: 'betplay',
    countries: ['CO'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'wplay',
    countries: ['CO'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'rushbet',
    countries: ['CO'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'codere',
    countries: ['CO', 'AR', 'PA', 'MX'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'betsson',
    countries: ['CO', 'AR', 'PE', 'PA', 'SE', 'DK', 'BR'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'betano',
    countries: ['CO', 'AR', 'PE', 'PA', 'DE', 'PT', 'GR', 'PL', 'BR'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'bplay',
    countries: ['AR'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'stake',
    countries: ['AR', 'PA', 'BR'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'apuestatotal',
    countries: ['PE'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'inkabet',
    countries: ['PE'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'doradobet',
    countries: ['PE'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'betcris',
    countries: ['PA', 'MX'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'bet365',
    countries: ['PA', 'GB', 'DE', 'IE', 'BR'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'fanatics',
    countries: ['US', 'CA'],
    categories: ['sports', 'live'],
  },
  {
    id: 'betrivers',
    countries: ['US', 'CA'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'hardrockbet',
    countries: ['US', 'CA'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'caesars',
    countries: ['US', 'CA'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'ballybet',
    countries: ['US', 'CA'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: '888sport',
    countries: ['CA', 'GB', 'PT'],
    categories: ['sports', 'live', 'casino', 'poker'],
  },
  {
    id: 'betway',
    countries: ['CA', 'GB', 'DE', 'PT', 'SE', 'DK', 'NG', 'KE', 'ZA', 'GH', 'TZ', 'UG', 'ZM'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'leovegas',
    countries: ['CA', 'GB', 'SE', 'DK'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'sportsinteraction',
    countries: ['CA'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'winpot',
    countries: ['MX'],
    categories: ['casino', 'slots', 'liveCasino'],
  },
  {
    id: 'draftkings',
    countries: ['US', 'CA'],
    categories: ['sports', 'live', 'casino', 'fantasySports'],
  },
  {
    id: 'fanduel',
    countries: ['US', 'CA'],
    categories: ['sports', 'live', 'casino', 'fantasySports'],
  },
  {
    id: 'betmgm',
    countries: ['US', 'CA'],
    categories: ['sports', 'live', 'casino', 'poker'],
  },
  {
    id: 'thescorebet',
    countries: ['CA', 'US'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'pointsbet',
    countries: ['CA', 'AU'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'bet99',
    countries: ['CA'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'powerplay',
    countries: ['CA'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'caliente',
    countries: ['MX'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'williamhill',
    countries: ['GB'],
    categories: ['sports', 'live', 'casino', 'poker'],
  },
  {
    id: 'ladbrokes',
    countries: ['GB', 'AU'],
    categories: ['sports', 'live', 'casino', 'bingo'],
  },
  {
    id: 'coral',
    countries: ['GB'],
    categories: ['sports', 'live', 'casino', 'bingo'],
  },
  {
    id: 'paddypower',
    countries: ['GB', 'IE'],
    categories: ['sports', 'live', 'casino', 'poker'],
  },
  {
    id: 'betfred',
    countries: ['GB'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'betvictor',
    countries: ['GB'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'skybet',
    countries: ['GB'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'unibet',
    countries: ['GB', 'DE', 'FR', 'SE', 'DK', 'AU'],
    categories: ['sports', 'live', 'casino', 'poker'],
  },
  {
    id: 'bwin',
    countries: ['DE', 'PT'],
    categories: ['sports', 'live', 'casino', 'poker'],
  },
  {
    id: 'tipico',
    countries: ['DE'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'interwetten',
    countries: ['DE'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'admiral',
    countries: ['DE'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'betclic',
    countries: ['PT', 'FR'],
    categories: ['sports', 'live', 'casino', 'poker'],
  },
  {
    id: 'placard',
    countries: ['PT'],
    categories: ['sports', 'live'],
  },
  {
    id: 'solverde',
    countries: ['PT'],
    categories: ['sports', 'casino', 'slots'],
  },
  {
    id: 'casinoportugal',
    countries: ['PT'],
    categories: ['casino', 'slots', 'liveCasino'],
  },
  {
    id: 'winamax',
    countries: ['FR'],
    categories: ['sports', 'live', 'poker'],
  },
  {
    id: 'zebet',
    countries: ['FR'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'pmu',
    countries: ['FR'],
    categories: ['sports', 'horseRacing', 'poker'],
  },
  {
    id: 'betsafe',
    countries: ['SE', 'DK'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'kindred',
    countries: ['SE', 'DK'],
    categories: ['sports', 'live', 'casino', 'poker'],
  },
  {
    id: 'stoiximan',
    countries: ['GR'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'novibet',
    countries: ['GR', 'BR'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'fortuna',
    countries: ['PL'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'sts',
    countries: ['PL'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'superbet',
    countries: ['PL', 'BR'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'boylesports',
    countries: ['IE'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'betfair',
    countries: ['IE', 'AU', 'BR'],
    categories: ['sports', 'live', 'casino', 'poker'],
  },
  {
    id: 'tab',
    countries: ['AU', 'NZ'],
    categories: ['sports', 'live', 'horseRacing'],
  },
  {
    id: 'neds',
    countries: ['AU'],
    categories: ['sports', 'live', 'horseRacing'],
  },
  {
    id: 'bluebet',
    countries: ['AU'],
    categories: ['sports', 'live', 'horseRacing'],
  },
  {
    id: 'palmerbet',
    countries: ['AU'],
    categories: ['sports', 'live', 'horseRacing'],
  },
  {
    id: 'betr',
    countries: ['AU'],
    categories: ['sports', 'live'],
  },
  {
    id: 'dabble',
    countries: ['AU'],
    categories: ['sports', 'fantasySports'],
  },
  {
    id: 'topsport',
    countries: ['AU'],
    categories: ['sports', 'live', 'horseRacing'],
  },
  {
    id: 'betright',
    countries: ['AU'],
    categories: ['sports', 'live', 'horseRacing'],
  },
  {
    id: 'bet9ja',
    countries: ['NG'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'sportybet',
    countries: ['NG', 'GH', 'TZ', 'UG', 'ZM'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'betking',
    countries: ['NG'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'nairabet',
    countries: ['NG'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'xbet1',
    countries: ['NG', 'KE', 'GH', 'TZ', 'UG', 'ZM'],
    categories: ['sports', 'live', 'casino', 'slots', 'esports'],
  },
  {
    id: 'msport',
    countries: ['NG'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'betika',
    countries: ['KE'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'sportpesa',
    countries: ['KE'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'odibets',
    countries: ['KE'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'mozzartbet',
    countries: ['KE'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'hollywoodbets',
    countries: ['ZA'],
    categories: ['sports', 'live', 'horseRacing', 'casino'],
  },
  {
    id: 'supabets',
    countries: ['ZA'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'sunbet',
    countries: ['ZA'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'easybet',
    countries: ['ZA'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'sportingbet',
    countries: ['ZA'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'betpawa',
    countries: ['GH', 'TZ', 'UG', 'ZM'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'premierbet',
    countries: ['GH', 'TZ', 'UG', 'ZM'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'betnacional',
    countries: ['BR'],
    categories: ['sports', 'live', 'casino', 'slots', 'crashGames'],
  },
  {
    id: 'blaze',
    countries: ['BR'],
    categories: ['casino', 'slots', 'crashGames', 'liveCasino'],
  },
  {
    id: 'pixbet',
    countries: ['BR'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'kto',
    countries: ['BR'],
    categories: ['sports', 'live', 'casino', 'slots'],
  },
  {
    id: 'estrelabet',
    countries: ['BR'],
    categories: ['sports', 'live', 'casino', 'slots', 'crashGames'],
  },
  {
    id: 'betboom',
    countries: ['BR'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'hiperbet',
    countries: ['BR'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'lottoland',
    countries: ['BR'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'matchbook',
    countries: ['BR'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'sorteonline',
    countries: ['BR'],
    categories: ['sports', 'live', 'casino'],
  },
  {
    id: 'vupi',
    countries: ['BR'],
    categories: ['sports', 'live', 'casino'],
  },
];

// Abas de navegação do menu. Para adicionar uma aba: inclua o país em Country,
// uma entrada aqui e a chave tabs.<id> nos messages/*.json.
export interface TabConfig {
  id: string;
  countries: Country[]; // vazio = todas
}

export const TABS: TabConfig[] = [
  { id: 'all', countries: [] },
  { id: 'southAmerica', countries: ['BR', 'CO', 'AR', 'PE'] },
  { id: 'centralAmerica', countries: ['PA'] },
  { id: 'northAmerica', countries: ['US', 'CA', 'MX'] },
  { id: 'europe', countries: ['GB', 'DE', 'PT', 'FR', 'SE', 'DK', 'GR', 'PL', 'IE'] },
  { id: 'oceania', countries: ['AU', 'NZ'] },
  { id: 'africa', countries: ['NG', 'KE', 'ZA', 'GH', 'TZ', 'UG', 'ZM'] },
];

export const FILTER_CATEGORIES: Array<Category | 'all'> = [
  'all',
  'sports',
  'live',
  'casino',
  'liveCasino',
  'slots',
  'poker',
  'bingo',
  'esports',
  'virtualSports',
  'fantasySports',
  'horseRacing',
  'crashGames',
  'scratchCards',
];

export const COUNTRIES: Country[] = ['BR', 'CO', 'AR', 'PE', 'PA', 'US', 'CA', 'MX', 'GB', 'DE', 'PT', 'FR', 'SE', 'DK', 'GR', 'PL', 'IE', 'AU', 'NZ', 'NG', 'KE', 'ZA', 'GH', 'TZ', 'UG', 'ZM'];
