import type { Category } from './bookmakers';

// Ícone FontAwesome (classe fa-solid) exibido por categoria de jogo no card.
// Usa o conjunto gratuito do Font Awesome 6, carregado via CDN em layout.tsx.
export const CATEGORY_ICONS: Record<Category, string> = {
  sports: 'fa-futbol',
  live: 'fa-bolt',
  casino: 'fa-dice',
  liveCasino: 'fa-video',
  slots: 'fa-coins',
  poker: 'fa-gem',
  bingo: 'fa-hashtag',
  esports: 'fa-gamepad',
  virtualSports: 'fa-vr-cardboard',
  fantasySports: 'fa-users',
  horseRacing: 'fa-horse',
  crashGames: 'fa-rocket',
  scratchCards: 'fa-ticket',
};
