<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import type { Screenshot } from '~/data/screenshots'

const props = defineProps<{
  items: Screenshot[]
}>()

const dialog = ref<HTMLDialogElement | null>(null)
const activeIndex = ref(0)
const lightboxIndex = ref<number | null>(null)

const active = computed(() => props.items[activeIndex.value] ?? null)
const lightboxItem = computed(() => {
  if (lightboxIndex.value === null) return null
  return props.items[lightboxIndex.value] ?? null
})

function step(delta: number) {
  if (props.items.length === 0) return
  activeIndex.value = (activeIndex.value + delta + props.items.length) % props.items.length
}

function stepLightbox(delta: number) {
  if (lightboxIndex.value === null || props.items.length === 0) return
  lightboxIndex.value =
    (lightboxIndex.value + delta + props.items.length) % props.items.length
}

function openLightbox(index: number) {
  lightboxIndex.value = index
  nextTick(() => {
    if (dialog.value && !dialog.value.open) {
      dialog.value.showModal()
    }
    document.documentElement.style.overflow = 'hidden'
  })
}

function closeLightbox() {
  dialog.value?.close()
}

function handleClose() {
  lightboxIndex.value = null
  document.documentElement.style.overflow = ''
}

function handleBackdropClick(event: MouseEvent) {
  if (event.target === dialog.value) closeLightbox()
}

onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <div v-if="active">
    <div class="overflow-hidden rounded-md border border-line bg-surface">
      <button
        type="button"
        class="group block w-full cursor-zoom-in"
        :aria-label="`Открыть скриншот: ${active.caption}`"
        @click="openLightbox(activeIndex)"
      >
        <img
          :key="active.slug"
          :src="`/screenshots/${active.slug}-1440.webp`"
          :srcset="`/screenshots/${active.slug}-720.webp 720w, /screenshots/${active.slug}-1440.webp 1440w`"
          sizes="(min-width: 760px) 720px, calc(100vw - 2rem)"
          :width="active.width"
          :height="active.height"
          :alt="active.alt"
          loading="lazy"
          decoding="async"
          class="lightbox-panel block h-auto w-full transition-opacity duration-200 group-hover:opacity-90"
        >
      </button>
    </div>

    <div class="mt-3 flex items-center justify-between gap-4">
      <p class="font-mono text-[10px] tracking-[0.12em] text-muted">
        {{ active.caption }}
      </p>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="inline-flex size-8 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
          aria-label="Предыдущий скриншот"
          @click="step(-1)"
        >
          <Icon name="lucide:chevron-left" class="size-4" aria-hidden="true" />
        </button>

        <span class="min-w-12 text-center font-mono text-[10px] tracking-[0.1em] text-muted">
          {{ activeIndex + 1 }} / {{ items.length }}
        </span>

        <button
          type="button"
          class="inline-flex size-8 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
          aria-label="Следующий скриншот"
          @click="step(1)"
        >
          <Icon name="lucide:chevron-right" class="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>

    <dialog
      ref="dialog"
      aria-label="Просмотр скриншотов"
      class="fixed inset-0 m-0 h-dvh max-h-dvh w-screen max-w-none border-0 bg-transparent p-4 text-paper open:flex open:items-center open:justify-center"
      @click="handleBackdropClick"
      @close="handleClose"
      @keydown.left.prevent="stepLightbox(-1)"
      @keydown.right.prevent="stepLightbox(1)"
    >
      <div
        v-if="lightboxItem"
        class="lightbox-panel max-h-[calc(100dvh-2rem)] w-full max-w-[1080px] overflow-y-auto border border-line-strong bg-ink p-3 sm:p-4"
        @click.stop
      >
        <div class="flex items-center justify-between gap-4 pb-3">
          <p class="min-w-0 truncate font-mono text-[11px] tracking-[0.12em] text-muted">
            {{ lightboxItem.caption }}
          </p>
          <button
            type="button"
            class="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            aria-label="Закрыть просмотр"
            @click="closeLightbox"
          >
            <Icon name="lucide:x" class="size-4" aria-hidden="true" />
          </button>
        </div>

        <img
          :src="`/screenshots/${lightboxItem.slug}-1440.webp`"
          :width="lightboxItem.width"
          :height="lightboxItem.height"
          :alt="lightboxItem.alt"
          loading="eager"
          decoding="async"
          class="mx-auto block h-auto max-h-[calc(100dvh-12rem)] w-auto max-w-full object-contain"
        >

        <div class="flex items-center justify-between gap-3 pt-3">
          <button
            type="button"
            class="inline-flex min-h-9 items-center gap-1 rounded-md border border-line px-2.5 text-[12px] text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            @click="stepLightbox(-1)"
          >
            <Icon name="lucide:chevron-left" class="size-4" aria-hidden="true" />
            <span>назад</span>
          </button>

          <span class="font-mono text-[10px] tracking-[0.12em] text-muted">
            {{ (lightboxIndex ?? 0) + 1 }} / {{ items.length }}
          </span>

          <button
            type="button"
            class="inline-flex min-h-9 items-center gap-1 rounded-md border border-line px-2.5 text-[12px] text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            @click="stepLightbox(1)"
          >
            <span>вперёд</span>
            <Icon name="lucide:chevron-right" class="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  </div>
</template>
