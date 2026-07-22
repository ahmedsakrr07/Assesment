<script setup lang="ts">
import successIcon from '../assets/success.png'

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
            
            <img
  :src="successIcon"
  alt="Success"
  class="success-svg-img"
/>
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
