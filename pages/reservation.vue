<template>
  <div class="reservation-page">
    <section class="reservation-hero">
      <AtomsAppHeading>RÉSERVATION</AtomsAppHeading>
      <AtomsAppText variant="muted">Sélectionnez votre prestation et choisissez votre créneau</AtomsAppText>
    </section>

    <div v-if="pending" class="loading">
      <AtomsAppText align="center">Chargement de la prestation...</AtomsAppText>
    </div>

    <div v-else-if="error || !service" class="error-state">
      <AtomsAppText align="center">❌ Prestation introuvable. Merci de la sélectionner depuis la page Services.</AtomsAppText>
      <div class="error-action">
        <NuxtLink to="/services"><AtomsAppButton variant="black">Voir les services</AtomsAppButton></NuxtLink>
      </div>
    </div>

    <section v-else class="reservation-form-section">
      <div class="reservation-container">

        <div class="step">
          <AtomsAppHeading tag="h2" size="md" alignment="left" class="mb-6">1. Prestation sélectionnée</AtomsAppHeading>

          <div class="selected-service">
            <div class="service-header">
              <AtomsAppText tag="span" size="lg" class="bold">{{ service.nom }}</AtomsAppText>
              <NuxtLink to="/services" class="remove-btn">Changer</NuxtLink>
            </div>
            <div class="service-duration-price">
              <AtomsAppText size="sm" variant="muted">{{ service.duree }} min</AtomsAppText>
              <AtomsAppText size="sm" variant="muted">{{ formatPrice(service.prixMin) }} - {{ formatPrice(service.prixMax) }}</AtomsAppText>
            </div>

            <div class="options-section">
              <AtomsAppText tag="h4" size="sm" class="bold mb-4">Choisir la longueur</AtomsAppText>
              <div class="option-list">
                <label v-for="opt in longuerOptions" :key="opt.value" class="option-item">
                  <input type="radio" name="longueur" :value="opt.value" v-model="selectedLongueur" />
                  <div class="option-content">
                    <AtomsAppText class="bold">{{ opt.label }}</AtomsAppText>
                    <div class="option-details">
                      <AtomsAppText size="sm" variant="muted">{{ opt.time }}</AtomsAppText>
                      <AtomsAppText size="sm" class="bold">{{ opt.price }}</AtomsAppText>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div class="step">
          <AtomsAppHeading tag="h2" size="md" alignment="left" class="mb-6">2. Choix de la date & heure</AtomsAppHeading>

          <div class="calendar-section">
            <div class="week-selector">
              <button class="week-nav" aria-label="Semaine précédente">←</button>
              <div class="week-dates">
                <div class="date-column" v-for="day in weekDays" :key="day.date">
                  <AtomsAppText size="sm" class="bold">{{ day.name }}</AtomsAppText>
                  <AtomsAppText size="sm" variant="muted">{{ day.date }}</AtomsAppText>
                </div>
              </div>
              <button class="week-nav" aria-label="Semaine suivante">→</button>
            </div>

            <div class="time-slots-grid">
              <div class="day-slots" v-for="(day, dayIndex) in weekDays" :key="dayIndex">
                <div
                  v-for="time in availableTimes"
                  :key="time"
                  class="time-slot available"
                  role="button"
                  tabindex="0"
                  :aria-pressed="confirmedTime === time && confirmedDay === day.date"
                  :class="{ 'is-selected': confirmedTime === time && confirmedDay === day.date }"
                  @click="handleTimeSelection(time, day.date, day.name)"
                  @keydown.enter="handleTimeSelection(time, day.date, day.name)"
                >
                  <AtomsAppText size="sm">{{ time }}</AtomsAppText>
                </div>
              </div>
            </div>
          </div>

          <transition name="fade">
            <div v-if="confirmedTime && confirmedDay" class="success-message">
              <AtomsAppText variant="success">✅ Créneau sélectionné : {{ confirmedDayFull }} à {{ confirmedTime }}</AtomsAppText>
            </div>
          </transition>
        </div>

        <div class="step">
          <AtomsAppHeading tag="h2" size="md" alignment="left" class="mb-6">3. Vos coordonnées</AtomsAppHeading>

          <form class="contact-form" novalidate @submit.prevent="handleFinalization">
            <div class="field">
              <label for="clientNom">Nom complet</label>
              <input id="clientNom" v-model.trim="form.clientNom" type="text" autocomplete="name" :aria-invalid="!!errors.clientNom" @blur="validateField('clientNom')" />
              <p v-if="errors.clientNom" class="field-error" role="alert">{{ errors.clientNom }}</p>
            </div>

            <div class="field">
              <label for="clientEmail">Email</label>
              <input id="clientEmail" v-model.trim="form.clientEmail" type="email" autocomplete="email" :aria-invalid="!!errors.clientEmail" @blur="validateField('clientEmail')" />
              <p v-if="errors.clientEmail" class="field-error" role="alert">{{ errors.clientEmail }}</p>
            </div>

            <div class="field">
              <label for="clientTelephone">Téléphone</label>
              <input id="clientTelephone" v-model.trim="form.clientTelephone" type="tel" autocomplete="tel" :aria-invalid="!!errors.clientTelephone" @blur="validateField('clientTelephone')" />
              <p v-if="errors.clientTelephone" class="field-error" role="alert">{{ errors.clientTelephone }}</p>
            </div>

            <transition name="fade">
              <p v-if="submitError" class="submit-error" role="alert">❌ {{ submitError }}</p>
            </transition>

            <div class="continue-section">
              <AtomsAppButton variant="black" type="submit" :disabled="submitting">
                {{ submitting ? 'ENVOI EN COURS...' : 'CONTINUER VERS LA FINALISATION' }}
              </AtomsAppButton>
            </div>
          </form>
        </div>
      </div>
    </section>

    <transition name="modal-fade">
      <div v-if="showModal" class="modal-overlay" @click.self="cancelSelection">
        <div class="modal-content">
          <AtomsAppHeading tag="h3" size="md">Informations</AtomsAppHeading>

          <div class="modal-text-content">
            <AtomsAppText class="mb-4">‼️ Veuillez vous présenter avec les cheveux propres et démêlés (si l'option Shampooing-Brushing est choisie). Sinon un supplément pourra être appliqué.</AtomsAppText>
            <AtomsAppText class="mb-4">✅ Merci de respecter l'horaire de votre rendez-vous. Tout retard excessif peut entraîner l'annulation de celui-ci, sans remboursement de l'acompte.</AtomsAppText>
            <AtomsAppText>Merci et à bientôt 💖</AtomsAppText>
          </div>

          <div class="modal-creneau-recall">
            <AtomsAppText size="sm" variant="muted">Créneau sélectionné :</AtomsAppText>
            <AtomsAppText class="bold">{{ currentSelectionDayFull }} à {{ currentSelectionTime }}</AtomsAppText>
          </div>

          <div class="modal-actions">
            <AtomsAppButton variant="light-gray" @click="cancelSelection">Annuler</AtomsAppButton>
            <AtomsAppButton variant="black" @click="confirmSelection">J'ai compris</AtomsAppButton>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const { formatPrice } = useFormatPrice()

const serviceId = computed(() => Number(route.query.service))

const { data: service, pending, error } = await useFetch(() => `/api/services/${serviceId.value}`, {
  immediate: !!serviceId.value,
})

const showModal = ref(false)

const selectedTime = ref(null)
const selectedDay = ref(null)
const selectedDayName = ref(null)

const confirmedTime = ref(null)
const confirmedDay = ref(null)
const confirmedDayName = ref(null)

const selectedLongueur = ref(null)
const submitting = ref(false)
const submitError = ref(null)

const form = reactive({
  clientNom: '',
  clientEmail: '',
  clientTelephone: '',
})

const errors = reactive({
  clientNom: '',
  clientEmail: '',
  clientTelephone: '',
})

const validators = {
  clientNom: (v) => (!v || v.length < 2 ? 'Merci de renseigner votre nom (2 caractères minimum).' : ''),
  clientEmail: (v) => (!v || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Merci de renseigner une adresse email valide.' : ''),
  clientTelephone: (v) => (!v || v.replace(/\s/g, '').length < 6 ? 'Merci de renseigner un numéro de téléphone valide.' : ''),
}

const validateField = (field) => {
  errors[field] = validators[field](form[field])
  return !errors[field]
}

const validateAll = () => {
  return ['clientNom', 'clientEmail', 'clientTelephone']
    .map((field) => validateField(field))
    .every(Boolean)
}

const longuerOptions = [
  { label: 'Extra long', value: 'extra-long', time: '+ 30 minutes', price: '30,00 €' },
  { label: 'Large', value: 'large', time: '+ 10 minutes', price: '10,00 €' },
  { label: 'Longueur bas du dos', value: 'bas-dos', time: '+ 20 minutes', price: '15,00 €' },
  { label: 'Longueur fesses', value: 'fesses', time: '+ 25 minutes', price: '20,00 €' },
  { label: 'Medium', value: 'medium', time: '+ 20 minutes', price: '13,00 €' },
  { label: 'Smedium', value: 'smedium', time: '+ 30 minutes', price: '15,00 €' }
]

const weekDays = [
  { name: 'Lun', date: '17 mars' }, { name: 'Mar', date: '18 mars' },
  { name: 'Mer', date: '19 mars' }, { name: 'Jeu', date: '20 mars' },
  { name: 'Ven', date: '21 mars' }, { name: 'Sam', date: '22 mars' },
  { name: 'Dim', date: '23 mars' }
]

const availableTimes = ['10:00', '11:30', '14:00', '15:30', '17:00']

const handleTimeSelection = (time, date, dayName) => {
  selectedTime.value = time
  selectedDay.value = date
  selectedDayName.value = dayName
  showModal.value = true
}

const cancelSelection = () => {
  selectedTime.value = null
  selectedDay.value = null
  selectedDayName.value = null
  showModal.value = false
}

const confirmSelection = () => {
  confirmedTime.value = selectedTime.value
  confirmedDay.value = selectedDay.value
  confirmedDayName.value = selectedDayName.value
  showModal.value = false
}

const formatFullDay = (dayName, date) => {
  if (!dayName || !date) return '';
  const namesMap = { 'Lun': 'Lundi', 'Mar': 'Mardi', 'Mer': 'Mercredi', 'Jeu': 'Jeudi', 'Ven': 'Vendredi', 'Sam': 'Samedi', 'Dim': 'Dimanche' };
  return `${namesMap[dayName]} ${date}`;
}

const currentSelectionDayFull = computed(() => formatFullDay(selectedDayName.value, selectedDay.value));
const confirmedDayFull = computed(() => formatFullDay(confirmedDayName.value, confirmedDay.value));
const currentSelectionTime = computed(() => selectedTime.value);

const handleFinalization = async () => {
  submitError.value = null

  if (!confirmedTime.value) {
    submitError.value = 'Veuillez sélectionner et confirmer un créneau horaire.'
    return
  }

  if (!validateAll()) {
    submitError.value = 'Merci de corriger les champs indiqués ci-dessus.'
    return
  }

  submitting.value = true

  try {
    const reservation = await $fetch('/api/reservations', {
      method: 'POST',
      body: {
        serviceId: serviceId.value,
        clientNom: form.clientNom,
        clientEmail: form.clientEmail,
        clientTelephone: form.clientTelephone,
        date: confirmedDayFull.value,
        heure: confirmedTime.value,
        longueur: selectedLongueur.value || undefined,
        acompte: 20,
      },
    })

    router.push({ path: '/finalisation', query: { reservationId: reservation.id } })
  } catch (e) {
    submitError.value = e?.data?.statusMessage || "Une erreur est survenue lors de l'enregistrement de votre réservation. Merci de réessayer."
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.reservation-hero { padding: 8rem 3rem 4rem; text-align: center; }
.reservation-form-section { background: #fafafa; padding: 2rem 3rem 6rem; }
.reservation-container { max-width: 1100px; margin: 0 auto; }
.step { background: white; padding: 2.5rem; margin-bottom: 2rem; border: 1px solid #e8e8e8; border-radius: 12px; }
.selected-service { padding: 1.5rem; border: 1px solid #e8e8e8; border-radius: 8px; }
.service-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
.remove-btn { background: none; border: none; text-decoration: underline; color: #666; font-size: 0.8rem; cursor: pointer; }
.service-duration-price { display: flex; gap: 1.5rem; margin-bottom: 2rem; }
.option-list { display: flex; flex-direction: column; gap: 0.8rem; }
.option-item { display: flex; align-items: center; gap: 1rem; padding: 1rem; border: 1px solid #eee; cursor: pointer; border-radius: 8px; }
.option-content { display: flex; flex-direction: column; flex: 1; }
.option-details { display: flex; justify-content: space-between; margin-top: 2px; }
.calendar-section { border: 1px solid #eee; padding: 1.5rem; margin-top: 1rem; border-radius: 8px; }
.week-selector { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; border-bottom: 1px solid #eee; padding-bottom: 1rem; }
.week-nav { background: #f5f5f5; border: none; width: 30px; height: 30px; border-radius: 6px; cursor: pointer; }
.week-dates { display: flex; justify-content: space-between; flex: 1; padding: 0 1rem; }
.date-column { text-align: center; }
.time-slots-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; margin-top: 1.5rem; }
.time-slot.available { border: 1px solid #eee; padding: 12px 5px; text-align: center; cursor: pointer; transition: all 0.2s; border-radius: 6px; }
.time-slot.available:hover, .time-slot.available:focus-visible { border-color: #000; outline: 2px solid #000; outline-offset: 2px; }
.time-slot.is-selected { background: #1a1a1a; color: white !important; border-color: #1a1a1a; }
.time-slot.is-selected :deep(.app-text) { color: white !important; }
.mt-8 { margin-top: 2rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-6 { margin-bottom: 1.5rem; }
.bold { font-weight: 700; }

.success-message { margin-top: 1.5rem; background-color: #e6f7ed; border: 1px solid #a8e6c9; padding: 1rem 2rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }

.contact-form { display: flex; flex-direction: column; gap: 1.5rem; max-width: 480px; }
.field { display: flex; flex-direction: column; gap: 0.4rem; }
.field label { font-weight: 600; font-size: 0.9rem; }
.field input { padding: 0.75rem 1rem; border: 1px solid #ddd; border-radius: 8px; font-size: 1rem; }
.field input:focus-visible { outline: 2px solid #000; outline-offset: 1px; }
.field input[aria-invalid="true"] { border-color: #c0392b; }
.field-error { color: #c0392b; font-size: 0.85rem; margin: 0; }
.submit-error { color: #c0392b; background: #fdecea; border: 1px solid #f5b7b1; padding: 0.75rem 1rem; border-radius: 8px; }
.continue-section { display: flex; justify-content: center; margin-top: 1rem; }

.loading, .error-state { padding: 6rem 2rem; text-align: center; }
.error-action { margin-top: 1.5rem; display: flex; justify-content: center; }

.modal-overlay { position: fixed; inset: 0; background-color: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center; z-index: 2000; }
.modal-content { background: white; padding: 3rem; border-radius: 12px; max-width: 550px; width: 90%; text-align: center; }
.modal-text-content { text-align: left; margin: 2rem 0; }
.modal-creneau-recall { background-color: #f9f9f9; padding: 1rem; border-radius: 6px; border: 1px solid #eee; margin-bottom: 2.5rem; }
.modal-actions { display: flex; gap: 1.5rem; justify-content: center; }

.fade-enter-active, .fade-leave-active { transition: all 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(10px); }
.modal-fade-enter-active, .modal-fade-leave-to { transition: all 0.3s; }

@media (max-width: 600px) {
  .reservation-hero { padding: 6rem 1.5rem 2.5rem; }
  .reservation-form-section { padding: 1rem 1rem 4rem; }
  .step { padding: 1.5rem; }
  .time-slots-grid { grid-template-columns: repeat(3, 1fr); }
  .week-dates { display: none; }
}
</style>
