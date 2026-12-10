export interface Screenshot {
  slug: string
  caption: string
  alt: string
  width: number
  height: number
}

export const screenshots: Screenshot[] = [
  {
    slug: 'home',
    caption: 'главная',
    alt: 'главный экран mashiro с плейлистами и "моей волной"',
    width: 1440,
    height: 960,
  },
  {
    slug: 'player',
    caption: 'плеер и очередь',
    alt: 'полноэкранный плеер mashiro с очередью воспроизведения',
    width: 1440,
    height: 960,
  },
  {
    slug: 'together',
    caption: 'слушать вместе',
    alt: 'настройки совместного прослушивания в mashiro',
    width: 1440,
    height: 960,
  },
  {
    slug: 'genius',
    caption: 'страница genius',
    alt: 'страница артиста в genius внутри mashiro',
    width: 1440,
    height: 960,
  },
  {
    slug: 'stats',
    caption: 'статистика',
    alt: 'статистика прослушиваний с графиком и топами в mashiro',
    width: 1440,
    height: 960,
  },
  {
    slug: 'themes',
    caption: 'темы и акцент',
    alt: 'настройки оформления и акцентного цвета в mashiro',
    width: 1440,
    height: 960,
  },
]
