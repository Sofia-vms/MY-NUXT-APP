import { Field, Form, ErrorMessage } from 'vee-validate'
import { defineRule } from 'vee-validate'

export default defineNuxtPlugin((nuxtApp) => {
  // Enregistre les composants globalement
  nuxtApp.vueApp.component('VeeForm', Form)
  nuxtApp.vueApp.component('VeeField', Field)
  nuxtApp.vueApp.component('VeeErrorMessage', ErrorMessage)

  // Règles de validation
  defineRule('required', (value) => {
    if (!value || !value.length) {
      return 'Ce champ est obligatoire'
    }
    return true
  })

  defineRule('email', (value) => {
    if (!value) {
      return true
    }
    const regex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i
    if (!regex.test(value)) {
      return 'Email invalide'
    }
    return true
  })
})