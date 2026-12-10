<template>
  <header class="border-b border-line">
    <div class="mx-auto flex h-[72px] w-[min(100%-2rem,720px)] items-center justify-between">
      <a
        href="#top"
        class="text-[17px] font-semibold lowercase tracking-[-0.02em] text-paper transition-colors duration-200 hover:text-accent"
      >
        mashiro
      </a>

      <nav aria-label="Ссылки проекта">
        <a
          href="https://github.com/aeviww/yandex-music-client"
          target="_blank"
          rel="noreferrer"
          class="group inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors duration-200 hover:text-accent"
        >
          <Icon name="lucide:github" class="size-4" aria-hidden="true" />
          <span>github</span>
          <Icon
            name="lucide:arrow-up-right"
            class="size-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </nav>
    </div>
  </header>
</template>
