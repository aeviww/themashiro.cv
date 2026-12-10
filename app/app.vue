<script setup lang="ts">
import { screenshots } from "~/data/screenshots";

const title = "mashiro - неофициальный клиент яндекс музыки";
const description =
  'неофициальный десктопный клиент яндекс музыки на tauri 2 и vue 3: библиотека, "моя волна", синхронизированные тексты, эквалайзер, загрузки и совместное прослушивание.';

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: "website",
  ogUrl: "https://themashiro.cv/",
  ogSiteName: "mashiro",
  ogLocale: "ru_RU",
  ogImage: "https://themashiro.cv/og.png",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: "mashiro - неофициальный клиент яндекс музыки",
  twitterCard: "summary_large_image",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: "https://themashiro.cv/og.png",
  twitterImageAlt: "mashiro - неофициальный клиент яндекс музыки",
});

useHead({
  link: [{ rel: "canonical", href: "https://themashiro.cv/" }],
});
</script>

<template>
  <div id="top">
    <AppHeader />

    <main class="mx-auto w-[min(100%-2rem,720px)]">
      <section
        class="flex flex-col items-center pb-12 pt-14 text-center sm:pb-16 sm:pt-20"
        aria-labelledby="hero-title"
      >
        <div class="reveal border border-line-strong p-1.5">
          <img
            src="/icon.png"
            width="112"
            height="112"
            alt="иконка mashiro"
            class="block size-28"
          />
        </div>

        <h1
          id="hero-title"
          class="reveal reveal-1 mt-6 text-[26px] font-medium leading-tight tracking-[-0.02em]"
        >
          mashiro
        </h1>
        <p class="reveal reveal-1 mt-1.5 text-[14px] leading-6 text-paper/80">
          неофициальный клиент яндекс музыки
        </p>
        <p
          class="reveal reveal-2 mt-4 max-w-[32rem] text-[13px] leading-6 text-muted"
        >
          библиотека, "моя волна", синхронизированные тексты, эквалайзер,
          загрузки и совместное прослушивание - на tauri 2 и vue 3.
        </p>

        <div
          class="reveal reveal-2 mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[12px]"
        >
          <a
            href="https://github.com/aeviww/yandex-music-client/releases"
            target="_blank"
            rel="noreferrer"
            class="text-accent underline decoration-accent/50 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
          >
            скачать
          </a>
          <span class="text-line-strong" aria-hidden="true">//</span>
          <a
            href="https://github.com/aeviww/yandex-music-client"
            target="_blank"
            rel="noreferrer"
            class="text-muted underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-paper hover:decoration-paper"
          >
            github
          </a>
          <span class="text-line-strong" aria-hidden="true">//</span>
          <a
            href="https://github.com/aeviww/yandex-music-client/tree/v2"
            target="_blank"
            rel="noreferrer"
            class="text-muted underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-paper hover:decoration-paper"
          >
            v2
          </a>
        </div>

        <p class="reveal reveal-3 mt-5 text-[11px] leading-5 text-muted">
          клиент переписывается - новые версии выходят в ветке
          <a
            href="https://github.com/aeviww/yandex-music-client/tree/v2"
            target="_blank"
            rel="noreferrer"
            class="text-paper/80 underline decoration-line-strong underline-offset-2 transition-colors duration-200 hover:text-accent hover:decoration-accent"
            >v2</a
          >.
        </p>
      </section>

      <section
        id="about"
        class="border-t border-line pt-10 sm:pt-14"
        aria-labelledby="about-title"
      >
        <h2 id="about-title" class="text-[18px] font-medium tracking-[-0.01em]">
          о mashiro
        </h2>

        <p class="mt-4 max-w-[40rem] text-[14px] leading-6 text-paper/80">
          Неофициальный десктопный клиент яндекс музыки. Собирает библиотеку,
          плейлисты и "мою волну" в одном приложении и добавляет то, чего не
          хватает обычному клиенту.
        </p>

        <dl class="mt-6 border-t border-line">
          <div
            class="grid gap-1 border-b border-line py-3.5 last:border-b-0 sm:grid-cols-[150px_1fr] sm:gap-6"
          >
            <dt class="text-[13px] leading-6 text-paper">библиотека</dt>
            <dd class="text-[13px] leading-6 text-muted">
              Лайки, плейлисты, локальный поиск, экспорт и импорт.
            </dd>
          </div>

          <div
            class="grid gap-1 border-b border-line py-3.5 last:border-b-0 sm:grid-cols-[150px_1fr] sm:gap-6"
          >
            <dt class="text-[13px] leading-6 text-paper">воспроизведение</dt>
            <dd class="text-[13px] leading-6 text-muted">
              Очередь, перемешивание, повторы, кроссфейд, скорость и
              восстановление позиции. "моя волна" с лайками и пропусками.
            </dd>
          </div>

          <div
            class="grid gap-1 border-b border-line py-3.5 last:border-b-0 sm:grid-cols-[150px_1fr] sm:gap-6"
          >
            <dt class="text-[13px] leading-6 text-paper">тексты и genius</dt>
            <dd class="text-[13px] leading-6 text-muted">
              lrclib, genius и яндекс, синхронизация строк и караоке. Разборы
              строк, авторы и страницы артистов genius.
            </dd>
          </div>

          <div
            class="grid gap-1 border-b border-line py-3.5 last:border-b-0 sm:grid-cols-[150px_1fr] sm:gap-6"
          >
            <dt class="text-[13px] leading-6 text-paper">звук и загрузки</dt>
            <dd class="text-[13px] leading-6 text-muted">
              Эквалайзер с пресетами, визуализатор, сохранение треков и
              воспроизведение локальных файлов.
            </dd>
          </div>

          <div
            class="grid gap-1 border-b border-line py-3.5 last:border-b-0 sm:grid-cols-[150px_1fr] sm:gap-6"
          >
            <dt class="text-[13px] leading-6 text-paper">слушать вместе</dt>
            <dd class="text-[13px] leading-6 text-muted">
              Общая комната через сервер или локальную сеть. Синхронные трек,
              пауза и позиция.
            </dd>
          </div>

          <div
            class="grid gap-1 border-b border-line py-3.5 last:border-b-0 sm:grid-cols-[150px_1fr] sm:gap-6"
          >
            <dt class="text-[13px] leading-6 text-paper">система</dt>
            <dd class="text-[13px] leading-6 text-muted">
              discord rich presence, трей, глобальные горячие клавиши, таймер
              сна и статистика прослушиваний.
            </dd>
          </div>

          <div
            class="grid gap-1 border-b border-line py-3.5 last:border-b-0 sm:grid-cols-[150px_1fr] sm:gap-6"
          >
            <dt class="text-[13px] leading-6 text-paper">оформление</dt>
            <dd class="text-[13px] leading-6 text-muted">
              Светлая и тёмная темы, акцентный цвет, размытие панелей, макеты
              плеера и мини-плеера.
            </dd>
          </div>

          <div
            class="grid gap-1 border-b border-line py-3.5 last:border-b-0 sm:grid-cols-[150px_1fr] sm:gap-6"
          >
            <dt class="text-[13px] leading-6 text-paper">фильтры</dt>
            <dd class="text-[13px] leading-6 text-muted">
              Обход цензуры и метка ai-музыки. Обе функции отключаются в
              настройках.
            </dd>
          </div>
        </dl>
      </section>

      <section
        id="screenshots"
        class="border-t border-line py-10 sm:py-14"
        aria-labelledby="screenshots-title"
      >
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="screenshots-title"
            class="text-[18px] font-medium tracking-[-0.01em]"
          >
            скриншоты
          </h2>
          <p class="font-mono text-[10px] tracking-[0.14em] text-muted">
            версия b0.3.1
          </p>
        </div>

        <div class="mt-5">
          <ScreenshotGallery :items="screenshots" />
        </div>
      </section>

      <section
        id="download"
        class="border-t border-line py-10 sm:py-14"
        aria-labelledby="download-title"
      >
        <div
          class="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div class="max-w-[440px]">
            <h2
              id="download-title"
              class="text-[18px] font-medium tracking-[-0.01em]"
            >
              скачать mashiro
            </h2>
            <p class="mt-2 text-[13px] leading-6 text-muted">
              сборки для windows, macos и linux опубликованы на github.
            </p>
          </div>

          <a
            href="https://github.com/aeviww/yandex-music-client/releases"
            target="_blank"
            rel="noreferrer"
            class="inline-flex min-h-10 items-center gap-2 rounded-md bg-accent px-4 py-2 text-[13px] font-medium text-black transition-colors duration-200 hover:bg-accent-hover"
          >
            <Icon name="lucide:download" class="size-4" aria-hidden="true" />
            <span>скачать с github</span>
          </a>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>
