import type { Loc } from '@/lib/i18n'
import type { WorkVideoSource } from '@/components/WorkVideo/WorkVideo'

export type MediaSlot = {
  src: string
  video?: WorkVideoSource
  alt: Loc
  size:
    | 'standard'
    | 'landscape'
    | 'tall'
    | 'short'
    | 'widePhones'
    | 'wide620'
    | 'wideKyc'
    | 'video'
  wide?: boolean
}

export const explorationMedia: MediaSlot[] = [
  {
    src: '/notype/cloud-demo-en-20261004.webp?v=20261004-en1',
    video: {
      webm: '/notype/cloud-demo-en-20261004.webm?v=20261004-en1',
      mp4: '/notype/cloud-demo-en-20261004.mp4?v=20261004-en1',
      poster: '/notype/cloud-demo-en-20261004.webp?v=20261004-en1',
    },
    alt: {
      ru: 'No Type: диктовка, настройки, перевод и расшифровка',
      en: 'No Type: voice typing, settings, translation, and transcription',
    },
    size: 'video',
    wide: true,
  },
  {
    src: '/media-grid/sber-health-half-poster.webp',
    video: {
      webm: '/media-grid/sber-health-half.webm?v=20261030-persistent-blur3',
      mp4: '/media-grid/sber-health-half.mp4?v=20261030-persistent-blur3',
      poster: '/media-grid/sber-health-half-poster.webp',
    },
    alt: {
      ru: 'СберЗдоровье: AI-ассистент, главная и динамика пульса',
      en: 'SberHealth: AI assistant, home and heart rate trends',
    },
    size: 'landscape',
  },
  {
    src: '/media-grid/crypto-wallet-swap.jpg?v=20260729-1',
    alt: { ru: 'Мобильные интерфейсы криптокошелька и обмена активов', en: 'Crypto wallet and asset swap mobile interfaces' },
    size: 'landscape',
  },
  {
    src: '/media-grid/pink-onboarding.avif?v=20260825-1',
    alt: { ru: 'Стартовый экран розового мобильного онбординга', en: 'Pink mobile onboarding start screen' },
    size: 'landscape',
  },
  {
    src: '/media-grid/midnight-mix-recap.png?v=20260812-1',
    alt: { ru: 'Концепт мобильного социального recap Midnight Mix', en: 'Midnight Mix mobile social recap concept' },
    size: 'landscape',
  },
  {
    src: '/media-grid/appearance-card-settings.png?v=20260812-1',
    alt: { ru: 'Интерфейс настройки внешнего вида карты', en: 'Card appearance settings interface' },
    size: 'landscape',
  },
  {
    src: '/media-grid/music-carousel.avif?v=20260731-1',
    alt: { ru: 'Перспективная карусель альбомов с управлением плеером', en: 'Perspective album carousel with music player controls' },
    size: 'landscape',
  },
  {
    src: '/media-grid/birthday-message.avif?v=20260731-3',
    alt: { ru: 'Концепт уведомления с поздравлением', en: 'Birthday message notification concept' },
    size: 'landscape',
  },
  {
    src: '/media-grid/kyc-flow.avif?v=20260731-1',
    alt: { ru: 'KYC-сценарий подтверждения личности из трёх экранов', en: 'Three-screen KYC identity verification flow' },
    size: 'wideKyc',
    wide: true,
  },
  {
    src: '/media-grid/creative-quest.avif?v=20260825-1',
    alt: { ru: 'Экран завершения задания Creative Quest', en: 'Creative Quest challenge completion screen' },
    size: 'landscape',
  },
  {
    src: '/media-grid/trip-planner.avif?v=20260825-1',
    alt: { ru: 'Концепт интерфейса реакций в планировщике поездок', en: 'Trip planner reaction interface concept' },
    size: 'landscape',
  },
  {
    src: '/media-grid/file-sharing-upload.jpg?v=20260729-1',
    alt: { ru: 'Мобильный интерфейс загрузки и обмена файлами', en: 'Mobile file sharing upload interface' },
    size: 'landscape',
  },
  {
    src: '/media-grid/orders-dashboard.avif?v=20260825-1',
    alt: { ru: 'Дашборд управления заказами', en: 'Orders administration dashboard' },
    size: 'landscape',
  },
  {
    src: '/media-grid/attachments.png?v=20260722-1',
    alt: { ru: 'Интерфейс прикрепления файлов к AI-промпту', en: 'File attachment interface for an AI prompt' },
    size: 'standard',
  },
  {
    src: '/media-grid/workflow-agents.png?v=20260722-1',
    alt: { ru: 'Интерфейс workflow-агентов', en: 'Workflow agents interface' },
    size: 'standard',
  },
  {
    src: '/media-grid/agentic-flows-chat.png?v=20260723-1',
    alt: { ru: 'Демонстрация агентных сценариев в интерфейсе чата', en: 'Agentic flows in chat UI element demo' },
    size: 'standard',
  },
  {
    src: '/media-grid/rag-input.png?v=20260722-1',
    alt: { ru: 'Поле AI-ввода с подключёнными моделями', en: 'AI input with connected models' },
    size: 'standard',
  },
  {
    src: '/media-grid/zinda-onboarding.png?v=20260722-1',
    alt: { ru: 'Экран онбординга Zinda', en: 'Zinda onboarding screen' },
    size: 'standard',
  },
  {
    src: '/media-grid/chat-attachments.png?v=20260722-1',
    alt: { ru: 'AI-чат с прикреплёнными файлами и изображениями', en: 'AI chat with attached files and images' },
    size: 'standard',
  },
  {
    src: '/media-grid/play-button.png?v=20260722-1',
    alt: { ru: 'Кнопка воспроизведения с персонажами и иконкой Telegram', en: 'Play button with characters and a Telegram icon' },
    size: 'wide620',
    wide: true,
  },
  {
    src: '/media-grid/finance-cards.png?v=20260722-1',
    alt: { ru: 'Карточки банковских продуктов с 3D-иллюстрациями', en: 'Banking product cards with 3D illustrations' },
    size: 'tall',
  },
  {
    src: '/media-grid/vacancy.png?v=20260722-1',
    alt: { ru: 'Карточка вакансии Senior Go Developer', en: 'Senior Go Developer vacancy card' },
    size: 'tall',
  },
  {
    src: '/media-grid/crypto-staking.png?v=20260722-1',
    alt: { ru: 'Интерфейс криптостейкинга и вознаграждений', en: 'Crypto staking and rewards interface' },
    size: 'wide620',
    wide: true,
  },
]
