<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { driver } from 'driver.js'
import 'driver.js/dist/driver.css'

type Annotation = {
  id: string
  title: string
  description: string
  selector: string
}

type DisplayAnnotation = Annotation & {
  changeLabel: string
}

const props = defineProps<{
  title: string
  path?: string
  sourceKey?: string
  annotations: Annotation[]
}>()

const stageWrap = ref<HTMLElement | null>(null)
const fullscreenFrame = ref<HTMLIFrameElement | null>(null)
const spotlightProxy = ref<HTMLElement | null>(null)
const html = ref('')
const error = ref('')
const loaded = ref(false)
const loading = ref(false)
const isFullscreen = ref(false)
const activeAnnotationId = ref<string | null>(null)
const currentStepIndex = ref<number | null>(null)
const pendingStepIndex = ref<number | null>(null)
const resolvedAnnotations = ref<DisplayAnnotation[]>([])

const prototypeModules = import.meta.glob('../../../prototype-sources/**/*.html', {
  query: '?raw',
  import: 'default',
  eager: true
}) as Record<string, string>

const pathLabel = computed(() => props.path ?? props.sourceKey ?? '')
const frameTitle = computed(() => `${props.title} 原型预览`)
const changeCountLabel = computed(() => `${displayAnnotations.value.length} 处改动`)

let focusDriver: ReturnType<typeof driver> | null = null

const displayAnnotations = computed<DisplayAnnotation[]>(() => {
  if (resolvedAnnotations.value.length) {
    return resolvedAnnotations.value
  }

  return props.annotations.map((annotation, index) => ({
    ...annotation,
    changeLabel: `变更 ${index + 1}`
  }))
})

async function loadPrototype() {
  if (loading.value) {
    return
  }

  loading.value = true
  error.value = ''

  try {
    const moduleKey = props.sourceKey
      ? `../../../prototype-sources/${props.sourceKey}`
      : null

    if (moduleKey && prototypeModules[moduleKey]) {
      html.value = prototypeModules[moduleKey]
      loaded.value = true
      await nextTick()
      return
    }

    if (!props.path) {
      throw new Error('missing prototype source')
    }

    const response = await fetch(withBase(props.path))

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    html.value = await response.text()
    loaded.value = true
    await nextTick()
  } catch (err) {
    const message = err instanceof Error ? err.message : 'unknown error'
    error.value = `原型文件加载失败：${message}`
  } finally {
    loading.value = false
  }
}

function getFrameDocument() {
  return fullscreenFrame.value?.contentDocument ?? null
}

function ensureFrameStyles(doc: Document) {
  const styleId = 'prototype-frame-style'

  if (doc.getElementById(styleId)) {
    return
  }

  const style = doc.createElement('style')
  style.id = styleId
  style.textContent = `
    html {
      scroll-behavior: smooth;
      background: #ffffff;
    }

    body {
      margin: 0;
      background: #ffffff;
    }

    .prototype-frame-anchor {
      position: relative;
      border-radius: 12px;
      transition: box-shadow 180ms ease, border-color 180ms ease;
    }

    .prototype-frame-anchor.is-active {
      box-shadow: inset 0 0 0 2px rgba(14, 165, 233, 0.82), 0 0 0 6px rgba(14, 165, 233, 0.16);
      animation: prototype-frame-pulse 900ms ease-in-out infinite alternate;
    }

    @keyframes prototype-frame-pulse {
      0% {
        box-shadow: 0 0 0 6px rgba(14, 165, 233, 0.18);
      }
      100% {
        box-shadow: 0 0 0 10px rgba(14, 165, 233, 0.08);
      }
    }
  `

  doc.head.append(style)
}

function clearFrameState(doc: Document) {
  for (const element of doc.querySelectorAll('.prototype-frame-anchor')) {
    element.classList.remove('prototype-frame-anchor', 'is-active')
    element.removeAttribute('data-change-label')
  }
}

function resolveAnnotationsInDocument(doc: Document) {
  clearFrameState(doc)

  const matches: DisplayAnnotation[] = []

  props.annotations.forEach((annotation, index) => {
    const element = doc.querySelector<HTMLElement>(annotation.selector)

    if (!element) {
      return
    }

    const changeLabel = `变更 ${index + 1}`

    element.classList.add('prototype-frame-anchor')

    matches.push({
      ...annotation,
      changeLabel
    })
  })

  resolvedAnnotations.value = matches
}

function clearActiveHighlight() {
  const doc = getFrameDocument()

  if (!doc) {
    return
  }

  for (const element of doc.querySelectorAll('.prototype-frame-anchor.is-active')) {
    element.classList.remove('is-active')
  }
}

function hideSpotlightProxy() {
  if (!spotlightProxy.value) {
    return
  }

  spotlightProxy.value.style.display = 'none'
}

function clearPlaybackState() {
  currentStepIndex.value = null
  activeAnnotationId.value = null
  clearActiveHighlight()
  hideSpotlightProxy()
}

function destroyDriverFocus() {
  if (!focusDriver) {
    return
  }

  focusDriver.destroy()
  focusDriver = null
}

function ensureDriverFocus() {
  if (focusDriver) {
    return focusDriver
  }

  focusDriver = driver({
    animate: true,
    allowClose: true,
    smoothScroll: true,
    popoverClass: 'prototype-tour-popover',
    overlayColor: 'rgba(4, 9, 18, 0.74)',
    stagePadding: 8,
    stageRadius: 14,
    showButtons: ['previous', 'next', 'close'],
    showProgress: true,
    progressText: '{{current}} / {{total}}',
    prevBtnText: '上一条',
    nextBtnText: '下一条',
    doneBtnText: '完成',
    onDestroyed: () => {
      clearPlaybackState()
      focusDriver = null
    }
  })

  return focusDriver
}

function updateSpotlightProxy(target: HTMLElement) {
  if (!spotlightProxy.value || !fullscreenFrame.value || !stageWrap.value) {
    return false
  }

  const frameRect = fullscreenFrame.value.getBoundingClientRect()
  const stageRect = stageWrap.value.getBoundingClientRect()
  const targetRect = target.getBoundingClientRect()

  const left = frameRect.left - stageRect.left + targetRect.left
  const top = frameRect.top - stageRect.top + targetRect.top
  const width = Math.max(targetRect.width, 18)
  const height = Math.max(targetRect.height, 18)

  spotlightProxy.value.style.display = 'block'
  spotlightProxy.value.style.left = `${left}px`
  spotlightProxy.value.style.top = `${top}px`
  spotlightProxy.value.style.width = `${width}px`
  spotlightProxy.value.style.height = `${height}px`

  return true
}

function syncStep(index: number, smoothScroll = true) {
  const annotation = displayAnnotations.value[index]

  if (!annotation) {
    return false
  }

  const doc = getFrameDocument()

  if (!doc) {
    return false
  }

  clearActiveHighlight()

  const element = doc.querySelector<HTMLElement>(annotation.selector)

  if (!element) {
    return false
  }

  currentStepIndex.value = index
  activeAnnotationId.value = annotation.id
  element.classList.add('prototype-frame-anchor', 'is-active')
  element.scrollIntoView({
    behavior: smoothScroll ? 'smooth' : 'auto',
    block: 'center',
    inline: 'center'
  })

  return updateSpotlightProxy(element)
}

function createDriverSteps() {
  return displayAnnotations.value.map((annotation, index) => ({
    element: () => spotlightProxy.value as Element,
    onHighlightStarted: () => {
      if (!syncStep(index)) {
        window.setTimeout(() => {
          focusDriver?.destroy()
        }, 0)
      }
    },
    popover: {
      title: annotation.title,
      description: annotation.description,
      side: 'bottom',
      align: 'start'
    }
  }))
}

function playFromStep(stepIndex: number) {
  const total = displayAnnotations.value.length

  if (!total) {
    return
  }

  const normalizedIndex = Math.min(Math.max(stepIndex, 0), total - 1)

  if (!getFrameDocument()) {
    pendingStepIndex.value = normalizedIndex
    return
  }

  if (!spotlightProxy.value) {
    pendingStepIndex.value = normalizedIndex
    return
  }

  destroyDriverFocus()

  const driverObj = ensureDriverFocus()
  driverObj.setSteps(createDriverSteps())
  driverObj.drive(normalizedIndex)
}

function flushPendingPlayback() {
  if (pendingStepIndex.value === null) {
    return
  }

  const stepIndex = pendingStepIndex.value
  pendingStepIndex.value = null
  playFromStep(stepIndex)
}

function stopPlayback() {
  pendingStepIndex.value = null

  if (focusDriver) {
    destroyDriverFocus()
    return
  }

  clearPlaybackState()
}

function openPrototype() {
  if (!isFullscreen.value) {
    isFullscreen.value = true

    if (!loaded.value) {
      void loadPrototype()
    }

    return
  }

  if (!loaded.value) {
    void loadPrototype()
  }
}

function closePrototype() {
  isFullscreen.value = false
  stopPlayback()
}

function startPlayback(stepIndex = 0) {
  pendingStepIndex.value = stepIndex

  if (!displayAnnotations.value.length) {
    pendingStepIndex.value = null
    return
  }

  if (!isFullscreen.value) {
    openPrototype()
    return
  }

  if (!loaded.value) {
    return
  }

  nextTick(() => {
    flushPendingPlayback()
  })
}

function focusAnnotation(index: number) {
  startPlayback(index)
}

function handleFrameLoad() {
  const doc = getFrameDocument()

  if (!doc) {
    return
  }

  ensureFrameStyles(doc)
  resolveAnnotationsInDocument(doc)

  if (pendingStepIndex.value !== null) {
    flushPendingPlayback()
    return
  }

  if (focusDriver?.isActive() && currentStepIndex.value !== null) {
    playFromStep(currentStepIndex.value)
  }
}

function refreshActiveStepAfterLayout() {
  if (!focusDriver?.isActive() || currentStepIndex.value === null) {
    return
  }

  if (syncStep(currentStepIndex.value, false)) {
    focusDriver.refresh()
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isFullscreen.value) {
    closePrototype()
  }
}

watch(isFullscreen, async (value) => {
  document.documentElement.style.overflow = value ? 'hidden' : ''
  document.body.style.overflow = value ? 'hidden' : ''

  if (!value) {
    return
  }

  if (!loaded.value) {
    return
  }

  await nextTick()
  handleFrameLoad()
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('resize', refreshActiveStepAfterLayout)
  void loadPrototype()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('resize', refreshActiveStepAfterLayout)
  destroyDriverFocus()
  hideSpotlightProxy()
  document.documentElement.style.overflow = ''
  document.body.style.overflow = ''
})
</script>

<template>
  <section class="prototype-canvas">
    <header class="prototype-canvas__header">
      <div>
        <h3>{{ title }}</h3>
        <p>{{ pathLabel }}</p>
      </div>

      <div class="prototype-canvas__actions">
        <button
          type="button"
          class="prototype-canvas__button"
          :disabled="!loaded"
          @click="openPrototype()"
        >
          打开全屏原型
        </button>

        <button
          type="button"
          class="prototype-canvas__button secondary"
          :disabled="!displayAnnotations.length"
          @click="startPlayback(0)"
        >
          播放本次改动
        </button>
      </div>
    </header>

    <div class="prototype-canvas__metaBar">
      <div class="prototype-canvas__metaChip">
        <span>原型文件</span>
        <strong>{{ pathLabel }}</strong>
      </div>

      <div class="prototype-canvas__metaChip">
        <span>范围</span>
        <strong>{{ changeCountLabel }}</strong>
      </div>

      <div class="prototype-canvas__metaChip">
        <span>状态</span>
        <strong>{{ loading ? '加载中' : loaded ? '可播放' : '未就绪' }}</strong>
      </div>
    </div>

    <div class="prototype-canvas__body">
      <div v-if="error" class="prototype-canvas__error">
        {{ error }}
      </div>

      <aside class="prototype-canvas__sidebar">
        <h4>本次改动</h4>

        <div class="prototype-canvas__annotationList">
          <article
            v-for="(annotation, index) in displayAnnotations"
            :key="annotation.id"
            class="prototype-canvas__annotation"
            :class="{ 'is-active': activeAnnotationId === annotation.id }"
            role="button"
            tabindex="0"
            :aria-label="`定位到${annotation.changeLabel}：${annotation.title}`"
            @click="focusAnnotation(index)"
            @keydown.enter.prevent="focusAnnotation(index)"
            @keydown.space.prevent="focusAnnotation(index)"
          >
            <div class="prototype-canvas__annotationHeader">
              <div class="prototype-canvas__annotationHeadLeft">
                <span class="prototype-canvas__annotationIndex">{{ index + 1 }}</span>
                <span class="prototype-canvas__annotationTitle">{{ annotation.title }}</span>
                <span class="prototype-canvas__annotationLabel">{{ annotation.changeLabel }}</span>
              </div>
            </div>

            <p class="prototype-canvas__annotationDescription">
              {{ annotation.description }}
            </p>
          </article>

          <div v-if="!displayAnnotations.length" class="prototype-canvas__empty">
            当前页面还没有可匹配的标注。
          </div>
        </div>
      </aside>
    </div>
  </section>

  <Teleport to="body">
    <div v-if="isFullscreen" class="prototype-modal" @click.self="closePrototype">
      <div class="prototype-modal__panel">
        <header class="prototype-modal__header">
          <div>
            <h3>{{ title }}</h3>
            <p>{{ pathLabel }}</p>
          </div>

          <div class="prototype-modal__actions">
            <button
              type="button"
              class="prototype-modal__button"
              :disabled="!displayAnnotations.length"
              @click="startPlayback(0)"
            >
              播放本次改动
            </button>

            <button
              type="button"
              class="prototype-modal__button secondary"
              @click="closePrototype"
            >
              退出全屏
            </button>
          </div>
        </header>

        <div class="prototype-modal__body">
          <div ref="stageWrap" class="prototype-modal__stageWrap">
            <div v-if="error" class="prototype-canvas__error">
              {{ error }}
            </div>

            <div v-else-if="loaded" class="prototype-modal__frameShell">
              <iframe
                ref="fullscreenFrame"
                class="prototype-modal__frame"
                :title="frameTitle"
                :srcdoc="html"
                @load="handleFrameLoad"
              />
            </div>

            <div v-else class="prototype-canvas__empty">
              正在加载原型 HTML...
            </div>

            <div ref="spotlightProxy" class="prototype-spotlight-proxy" />
          </div>

          <aside class="prototype-modal__sidebar">
            <h4>本次改动</h4>

            <div class="prototype-canvas__annotationList">
              <article
                v-for="(annotation, index) in displayAnnotations"
                :key="`fullscreen-${annotation.id}`"
                class="prototype-canvas__annotation"
                :class="{ 'is-active': activeAnnotationId === annotation.id }"
                role="button"
                tabindex="0"
                :aria-label="`定位到${annotation.changeLabel}：${annotation.title}`"
                @click="focusAnnotation(index)"
                @keydown.enter.prevent="focusAnnotation(index)"
                @keydown.space.prevent="focusAnnotation(index)"
              >
                <div class="prototype-canvas__annotationHeader">
                  <div class="prototype-canvas__annotationHeadLeft">
                    <span class="prototype-canvas__annotationIndex">{{ index + 1 }}</span>
                    <span class="prototype-canvas__annotationTitle">{{ annotation.title }}</span>
                    <span class="prototype-canvas__annotationLabel">{{ annotation.changeLabel }}</span>
                  </div>
                </div>

                <p class="prototype-canvas__annotationDescription">
                  {{ annotation.description }}
                </p>
              </article>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </Teleport>
</template>
