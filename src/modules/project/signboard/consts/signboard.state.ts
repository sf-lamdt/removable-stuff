import { ref } from 'vue'

export const selectedProject = ref<string | null>(null)
export const selectedTemplate = ref<string | null>(null)

export const resetSignboardState = () => {
  selectedProject.value = null
  selectedTemplate.value = null
}
