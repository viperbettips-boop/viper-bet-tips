import { TELEGRAM_URL } from '@/lib/social-links';

export default function TelegramFloat() {
  return (
    <a
      href={TELEGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="telegram-float"
      aria-label="Telegram"
    >
      <i className="fa-brands fa-telegram" aria-hidden="true" />
    </a>
  );
}
