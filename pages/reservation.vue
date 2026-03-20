<template>
  <div class="reservation-page">
    <section class="reservation-hero">
      <AtomsAppHeading>RÉSERVATION</AtomsAppHeading>
      <AtomsAppText variant="muted">Sélectionnez votre prestation et choisissez votre créneau</AtomsAppText>
    </section>

    <section class="reservation-form-section">
      <div class="reservation-container">
        
        <div class="step">
          <AtomsAppHeading tag="h2" size="md" alignment="left" class="mb-6">1. Prestation sélectionnée</AtomsAppHeading>
          
          <div class="selected-service">
            <div class="service-header">
              <AtomsAppText tag="span" size="lg" class="bold">Knotless French curls</AtomsAppText>
              <button class="remove-btn">Supprimer</button>
            </div>
            <div class="service-duration-price">
              <AtomsAppText size="sm" variant="muted">45min</AtomsAppText>
              <AtomsAppText size="sm" variant="muted">80 €</AtomsAppText>
            </div>

            <div class="options-section">
              <AtomsAppText tag="h4" size="sm" class="bold mb-4">Choisir la longueur</AtomsAppText>
              <div class="option-list">
                <label v-for="opt in longuerOptions" :key="opt.value" class="option-item">
                  <input type="radio" name="longueur" :value="opt.value" />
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

            <div class="mt-8">
              <AtomsAppButton variant="black" :full="true">
                + AJOUTER UNE PRESTATION À LA SUITE
              </AtomsAppButton>
            </div>
          </div>
        </div>

        <div class="step">
          <AtomsAppHeading tag="h2" size="md" alignment="left" class="mb-6">2. Choix de la date & heure</AtomsAppHeading>
          
          <div class="calendar-section">
            <div class="week-selector">
              <button class="week-nav">←</button>
              <div class="week-dates">
                <div class="date-column" v-for="day in weekDays" :key="day.date">
                  <AtomsAppText size="sm" class="bold">{{ day.name }}</AtomsAppText>
                  <AtomsAppText size="sm" variant="muted">{{ day.date }}</AtomsAppText>
                </div>
              </div>
              <button class="week-nav">→</button>
            </div>

            <div class="time-slots-grid">
              <div class="day-slots" v-for="(day, dayIndex) in weekDays" :key="dayIndex">
                <div 
                  v-for="time in availableTimes" 
                  :key="time"
                  class="time-slot available"
                  :class="{ 'is-selected': confirmedTime === time && confirmedDay === day.date }"
                  @click="handleTimeSelection(time, day.date, day.name)"
                >
                  <AtomsAppText size="sm">{{ time }}</AtomsAppText>
                </div>
              </div>
            </div>
          </div>

          <div class="action-section">
            <transition name="fade">
              <div v-if="confirmedTime && confirmedDay" class="success-message">
                <AtomsAppText variant="success">✅ Créneau sélectionné : {{ confirmedDayFull }} à {{ confirmedTime }}</AtomsAppText>
              </div>
            </transition>

            <div class="continue-section">
              <AtomsAppButton variant="black" @click="handleFinalization">
                CONTINUER VERS LA FINALISATION
              </AtomsAppButton>
            </div>
          </div>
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
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router' 

const router = useRouter() 
const showModal = ref(false)

const selectedTime = ref(null) 
const selectedDay = ref(null)  
const selectedDayName = ref(null)

const confirmedTime = ref(null)
const confirmedDay = ref(null)
const confirmedDayName = ref(null)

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

const handleFinalization = () => {
  if (!confirmedTime.value) {
    alert("Veuillez sélectionner et confirmer un créneau horaire.");
    return;
  }
  router.push({
    path: '/finalisation',
    query: {
      service: 'Knotless French curls',
      date: confirmedDayFull.value,
      time: confirmedTime.value,
      price: '20' // Acompte bien à 20€
    }
  });
}

const formatFullDay = (dayName, date) => {
  if (!dayName || !date) return '';
  const namesMap = { 'Lun': 'Lundi', 'Mar': 'Mardi', 'Mer': 'Mercredi', 'Jeu': 'Jeudi', 'Ven': 'Vendredi', 'Sam': 'Samedi', 'Dim': 'Dimanche' };
  return `${namesMap[dayName]} ${date}`;
}

const currentSelectionDayFull = computed(() => formatFullDay(selectedDayName.value, selectedDay.value));
const confirmedDayFull = computed(() => formatFullDay(confirmedDayName.value, confirmedDay.value));
const currentSelectionTime = computed(() => selectedTime.value);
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
.time-slot.available:hover { border-color: #000; }
.time-slot.is-selected { background: #1a1a1a; color: white !important; border-color: #1a1a1a; }
.time-slot.is-selected :deep(.app-text) { color: white !important; }
.mt-8 { margin-top: 2rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-6 { margin-bottom: 1.5rem; }
.bold { font-weight: 700; }

.action-section { margin-top: 3rem; display: flex; flex-direction: column; align-items: center; }
.success-message { background-color: #e6f7ed; border: 1px solid #a8e6c9; padding: 1rem 2rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }

.modal-overlay { position: fixed; inset: 0; background-color: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center; z-index: 2000; }
.modal-content { background: white; padding: 3rem; border-radius: 12px; max-width: 550px; width: 90%; text-align: center; }
.modal-text-content { text-align: left; margin: 2rem 0; }
.modal-creneau-recall { background-color: #f9f9f9; padding: 1rem; border-radius: 6px; border: 1px solid #eee; margin-bottom: 2.5rem; }
.modal-actions { display: flex; gap: 1.5rem; justify-content: center; }

.fade-enter-active, .fade-leave-active { transition: all 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(10px); }
.modal-fade-enter-active, .modal-fade-leave-to { transition: all 0.3s; }
</style>