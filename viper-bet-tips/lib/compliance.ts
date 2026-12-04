import { routing } from '@/i18n/routing';

// Aviso obrigatório de jogo responsável, mapeado por IDIOMA (não por país).
//
// LIMITAÇÃO IMPORTANTE: o seletor de idioma do site é escolhido manualmente
// pelo visitante, não detecta o país real dele (isso exigiria geolocalização
// por IP, que não está implementada). Este mapeamento assume o mercado mais
// provável de cada idioma. Para precisão jurídica real, o ideal é fazer a
// exibição baseada no país do visitante e/ou confirmar com um advogado
// especializado em iGaming — regras mudam com frequência (ex: Brasil mudou
// em julho de 2026).
//
// Critério usado (posição em 2026), por categoria regulatória:
//
// [PAÍSES QUE EXIGEM ALERTA NA PEÇA]
// - Brasil (pt): portaria de 07/2026 exige frases específicas ocupando
//   pelo menos 10% do espaço do anúncio (ver footer.warningPhrases em pt.json).
// - Reino Unido (en): Gambling Commission exige alertas + link de ajuda
//   (ex: "When the fun stops, stop").
// - Austrália (en): alertas rotativos padronizados sobre perda financeira
//   e isolamento social.
// - EUA (en): regulação estado a estado; nos estados com apostas legalizadas
//   (NJ, PA etc.) é obrigatório expor linha de ajuda (National Problem
//   Gambling Helpline).
// - Colômbia (es): Coljuegos exige mensagem institucional de alerta e
//   proibição de direcionamento a menores.
//
// [PAÍSES ONDE A PUBLICIDADE EM SI É RESTRITA/BANIDA — categoria diferente]
// - Espanha e Itália: publicidade de apostas é quase totalmente banida em
//   TV/rádio/internet (não é "mostrar alerta", é não poder anunciar).
//   Se algum dia mirar esses países especificamente, o alerta no rodapé
//   NÃO resolve a exigência legal — é preciso revisar se a divulgação em
//   si é permitida.
// - Bélgica e Holanda: restrições severas equivalentes.
// O locale 'es' hoje cobre Colômbia/México/América Latina (que exigem
// alerta) — não Espanha especificamente — por isso permanece true. Revise
// se um dia mirar tráfego espanhol.
//
// [PAÍSES SEM FRAMEWORK OU COM JOGO PROIBIDO — sem exigência de alerta]
// - China (zh): apostas são ilegais; não há norma de publicidade a cumprir
//   (assim como Arábia Saudita, Indonésia, Cuba).
// - Japão (ja): sem framework de apostas esportivas offshore com exigência
//   equivalente confirmada — revise se o público-alvo mudar.
// - Alemanha (de): mantido como true (Glücksspielstaatsvertrag exige aviso
//   + linha de ajuda) — não coberto pela fonte mais recente, mas não há
//   indício de mudança.
// - França (fr): mantido como true (ANJ exige aviso) — mesma observação.
export const REQUIRES_RESPONSIBLE_GAMBLING_NOTICE: Record<
  (typeof routing.locales)[number],
  boolean
> = {
  pt: true,
  en: true,
  es: true,
  fr: true,
  de: true,
  ja: false,
  zh: false,
};
