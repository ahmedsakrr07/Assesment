<script setup lang="ts">
defineProps<{
  isOpen: boolean
  taskTitle: string
}>()

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="overlay" @click.self="emit('cancel')">
        <div class="dialog" role="alertdialog" aria-modal="true">

          <div class="icon-wrap">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </div>

          <h3 class="dialog-title">Delete Task?</h3>
          <p class="dialog-msg">
            Are you sure you want to delete
            <strong>"{{ taskTitle }}"</strong>?
            This action cannot be undone.
          </p>

          <div class="dialog-actions">
            <button class="btn-dialog-cancel" @click="emit('cancel')">Cancel</button>
            <button class="btn-dialog-delete" @click="emit('confirm')">Delete</button>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>


