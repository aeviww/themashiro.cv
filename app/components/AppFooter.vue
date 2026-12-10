<template>
  <footer class="border-t border-line">
    <div class="mx-auto w-[min(100%-2rem,720px)] py-10 sm:py-12">
      <div class="flex flex-col gap-7 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p class="text-[15px] font-medium tracking-[-0.01em]">mashiro</p>
          <p class="mt-2 text-[12px] leading-5 text-muted">
            создана
            <a
              href="https://www.aevi.lol/"
              target="_blank"
              rel="noreferrer"
              class="text-accent hover:underline"
            >aeviww</a>
            и контрибьюторами:
            <a
              href="https://github.com/stipic159"
              target="_blank"
              rel="noreferrer"
              class="text-[11px] text-accent hover:underline"
            >stipic159</a>
          </p>
        </div>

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
      </div>

      <div
        class="mt-8 flex flex-col gap-1.5 border-t border-line pt-5 text-[11px] leading-5 text-muted sm:flex-row sm:items-center sm:justify-between"
      >
        <p>mashiro - неофициальный проект и не связан с яндексом.</p>
        <p>© 2026 aeviww.</p>
      </div>
    </div>
  </footer>
</template>
