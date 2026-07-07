<template>
  <div class="finalisation-page">
    <section class="reservation-hero">
      <AtomsAppHeading>FINALISATION</AtomsAppHeading>
    </section>

    <div class="reservation-container">
      <div v-if="pending" class="step">
        <AtomsAppText align="center">Chargement de votre réservation...</AtomsAppText>
      </div>

      <div v-else-if="error || !reservation" class="step">
        <AtomsAppText align="center">❌ Réservation introuvable.</AtomsAppText>
        <div class="error-action">
          <NuxtLink to="/services"><AtomsAppButton variant="black">Retour aux services</AtomsAppButton></NuxtLink>
        </div>
      </div>

      <div v-else-if="confirmed" class="step">
        <AtomsAppHeading tag="h2" size="md" class="mb-4">✅ Réservation confirmée</AtomsAppHeading>
        <AtomsAppText>Merci {{ reservation.clientNom }}, votre rendez-vous pour <strong>{{ reservation.service.nom }}</strong> le <strong>{{ reservation.date }} à {{ reservation.heure }}</strong> est confirmé.</AtomsAppText>
        <AtomsAppText variant="muted" class="mt-4">Un email de confirmation a été envoyé à {{ reservation.clientEmail }}.</AtomsAppText>
        <div class="mt-8">
          <NuxtLink to="/"><AtomsAppButton variant="black">Retour à l'accueil</AtomsAppButton></NuxtLink>
        </div>
      </div>

      <div v-else class="step">
        <AtomsAppHeading tag="h2" size="md" class="mb-8">3. Formulaire de paiement</AtomsAppHeading>

        <div class="payment-recap">
          <AtomsAppText>Vous avez choisi : <strong>{{ reservation.service.nom }}</strong></AtomsAppText>
          <AtomsAppText>Le : <strong>{{ reservation.date }} à {{ reservation.heure }}</strong></AtomsAppText>
          <AtomsAppText size="lg" class="price-big">Acompte à régler : {{ reservation.acompte }} €</AtomsAppText>
        </div>

        <div class="paypal-section">
          <AtomsAppText v-if="!sdkLoaded && !paypalFailed" variant="muted" class="mb-4">
            Chargement du paiement sécurisé...
          </AtomsAppText>
          <AtomsAppText v-if="paypalFailed" variant="muted" class="mb-4">
            Le paiement en ligne n'est pas disponible en mode démo. Vous pouvez confirmer votre réservation directement :
          </AtomsAppText>

          <div id="paypal-button-container"></div>

          <transition name="fade">
            <p v-if="confirmError" class="submit-error" role="alert">❌ {{ confirmError }}</p>
          </transition>

          <AtomsAppButton
            v-if="paypalFailed"
            variant="black"
            :full="true"
            :disabled="confirming"
            @click="confirmReservation"
          >
            {{ confirming ? 'CONFIRMATION EN COURS...' : 'CONFIRMER LA RÉSERVATION (DÉMO)' }}
          </AtomsAppButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const reservationId = computed(() => Number(route.query.reservationId))

const { data: reservation, pending, error, refresh } = await useFetch(
  () => `/api/reservations/${reservationId.value}`,
  { immediate: !!reservationId.value }
)

const sdkLoaded = ref(false)
const paypalFailed = ref(false)
const confirming = ref(false)
const confirmError = ref(null)
const confirmed = ref(false)

onMounted(() => {
  if (!reservationId.value) return

  const script = document.createElement("script")
  script.src = "https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID&currency=EUR"
  script.addEventListener("load", () => {
    sdkLoaded.value = true
    renderPayPalButton()
  })
  script.addEventListener("error", () => {
    paypalFailed.value = true
  })
  document.body.appendChild(script)

  // Filet de sécurité si le SDK PayPal (sandbox non configuré) ne répond jamais
  setTimeout(() => {
    if (!sdkLoaded.value) paypalFailed.value = true
  }, 4000)
})

const renderPayPalButton = () => {
  if (window.paypal && reservation.value) {
    window.paypal.Buttons({
      createOrder: (data, actions) => {
        return actions.order.create({
          purchase_units: [{
            amount: { value: String(reservation.value.acompte) },
            description: `Acompte réservation : ${reservation.value.service.nom}`
          }]
        })
      },
      onApprove: async () => {
        await confirmReservation()
      },
      onError: () => {
        paypalFailed.value = true
      }
    }).render('#paypal-button-container')
  }
}

const confirmReservation = async () => {
  confirmError.value = null
  confirming.value = true
  try {
    await $fetch(`/api/reservations/${reservationId.value}/confirmer`, { method: 'POST' })
    await refresh()
    confirmed.value = true
  } catch (e) {
    confirmError.value = e?.data?.statusMessage || 'La confirmation a échoué. Merci de réessayer.'
  } finally {
    confirming.value = false
  }
}
</script>

<style scoped>
.finalisation-page {
  padding-bottom: 5rem;
}
.reservation-hero {
  padding: 8rem 2rem 4rem;
  text-align: center;
}
.reservation-container {
  max-width: 700px;
  margin: 0 auto;
  padding: 0 1rem;
}
.step {
  background: white;
  padding: 3rem;
  border-radius: 15px;
  border: 1px solid #e8e8e8;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}
.payment-recap {
  background: #f9f9f9;
  padding: 2rem;
  border-radius: 12px;
  margin-bottom: 2.5rem;
  text-align: center;
  border: 1px solid #eee;
}
.price-big {
  font-weight: 800;
  margin-top: 1.5rem;
  color: #1a1a1a;
}
.paypal-section {
  text-align: center;
  min-height: 150px;
}
#paypal-button-container {
  margin-top: 1rem;
  width: 100%;
}
.submit-error { color: #c0392b; background: #fdecea; border: 1px solid #f5b7b1; padding: 0.75rem 1rem; border-radius: 8px; margin-bottom: 1rem; }
.error-action { margin-top: 1.5rem; display: flex; justify-content: center; }
.mb-4 { margin-bottom: 1rem; }
.mb-8 { margin-bottom: 2rem; }
.mt-4 { margin-top: 1rem; }
.mt-8 { margin-top: 2rem; }

.fade-enter-active, .fade-leave-active { transition: all 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(10px); }

@media (max-width: 600px) {
  .reservation-hero { padding: 6rem 1.5rem 2.5rem; }
  .step { padding: 1.75rem; }
}
</style>
