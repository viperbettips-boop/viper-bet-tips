import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Roda em todas as rotas exceto arquivos estáticos, api e _next
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
