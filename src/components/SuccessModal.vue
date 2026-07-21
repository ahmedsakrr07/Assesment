<script setup lang="ts">
defineProps<{
  isOpen: boolean
  title: string
  message: string
}>()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="success-overlay" @click.self="emit('close')">
        <div class="success-dialog" role="dialog" aria-modal="true">
          
          <div class="success-icon-wrap">
            <svg width="93" height="93" viewBox="0 0 93 93" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" class="success-svg-img">
              <rect width="93" height="93" fill="url(#pattern0_1306_25634)"/>
              <defs>
                <pattern id="pattern0_1306_25634" patternContentUnits="objectBoundingBox" width="1" height="1">
                  <use xlink:href="#image0_1306_25634" transform="scale(0.0025)"/>
                </pattern>
                <image id="image0_1306_25634" width="400" height="400" preserveAspectRatio="none" xlink:href="data:image/png;base64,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"/>
              </defs>
            </svg>
          </div>

          <h3 class="success-title">{{ title }}</h3>
          <p class="success-message">{{ message }}</p>

          <button class="btn-success-done" @click="emit('close')">
            Done
          </button>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>
