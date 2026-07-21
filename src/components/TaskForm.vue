<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Task, NewTask } from '../types/task'

const props = defineProps<{
  task?: Task
  isOpen: boolean
}>()

const emit = defineEmits<{
  save: [data: NewTask]
  close: []
}>()

const form = ref<NewTask>({
  title: '',
  description: '',
  status: 'pending',
  dueDate: '',
})

const errors = ref({ title: '', dueDate: '' })

watch(() => props.isOpen, (open) => {
  if (open) {
    if (props.task) {
      form.value = {
        title: props.task.title,
        description: props.task.description,
        status: props.task.status,
        dueDate: props.task.dueDate,
      }
    } else {
      form.value = { title: '', description: '', status: 'pending', dueDate: '' }
    }
    errors.value = { title: '', dueDate: '' }
  }
})

function validate(): boolean {
  errors.value = { title: '', dueDate: '' }
  let valid = true

  if (!form.value.title.trim()) {
    errors.value.title = 'Title is required'
    valid = false
  }

  if (!form.value.dueDate) {
    errors.value.dueDate = 'Due date is required'
    valid = false
  } else if (new Date(form.value.dueDate) <= new Date()) {
    errors.value.dueDate = 'Due date must be in the future'
    valid = false
  }

  return valid
}

function handleSubmit() {
  if (!validate()) return
  emit('save', { ...form.value })
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="modal-overlay" @click.self="emit('close')">
        <div class="modal-box" role="dialog" aria-modal="true">

          <div class="modal-header">
            <h2 class="modal-title">{{ task ? 'Edit Task' : 'Add New Task' }}</h2>
            <button class="btn-close" @click="emit('close')">✕</button>
          </div>

          <form class="modal-form" @submit.prevent="handleSubmit">

            <div class="field">
              <label class="field-label">Title <span class="required">*</span></label>
              <input v-model="form.title" type="text" class="field-input" :class="{ 'input-error': errors.title }"
                placeholder="Enter task title" />
              <span v-if="errors.title" class="error-msg">{{ errors.title }}</span>
            </div>

            <div class="field">
              <label class="field-label">Description</label>
              <textarea v-model="form.description" class="field-input" rows="3" placeholder="Enter task description" />
            </div>

            <div class="field">
              <label class="field-label">Status</label>
              <select v-model="form.status" class="field-input">
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>

            <div class="field">
              <label class="field-label">Due Date <span class="required">*</span></label>
              <input v-model="form.dueDate" type="date" class="field-input"
                :class="{ 'input-error': errors.dueDate }" />
              <span v-if="errors.dueDate" class="error-msg">{{ errors.dueDate }}</span>
            </div>

            <div class="modal-footer">
              <button type="button" class="btn-cancel" @click="emit('close')">Cancel</button>
              <button type="submit" class="btn-save">
                {{ task ? 'Save Changes' : 'Add Task' }}
              </button>
            </div>

          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>


