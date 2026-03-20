<template>
  <div class="finalisation-page">
    <section class="reservation-hero">
      <AtomsAppHeading>FINALISATION</AtomsAppHeading>
    </section>

    <div class="reservation-container">
      <div class="step">
        <AtomsAppHeading tag="h2" size="md" class="mb-8">3. Formulaire de paiement</AtomsAppHeading>
        
        <div class="payment-recap">
          <AtomsAppText>Vous avez choisi : <strong>{{ route.query.service || 'Prestation' }}</strong></AtomsAppText>
          <AtomsAppText>Le : <strong>{{ route.query.date }} à {{ route.query.time }}</strong></AtomsAppText>
          <AtomsAppText size="lg" class="price-big">Acompte à régler : {{ route.query.price || '20' }} €</AtomsAppText>
        </div>

        <div class="paypal-section">
          <AtomsAppText v-if="!sdkLoaded" variant="muted" class="mb-4">
            Chargement du paiement sécurisé...
          </AtomsAppText>
          
          <div id="paypal-button-container"></div>
          
          <AtomsAppButton v-if="!sdkLoaded" variant="black" :full="true" :disabled="true">
            PATIENTEZ...
          </AtomsAppButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const sdkLoaded = ref(false)

onMounted(() => {
  // Chargement dynamique du SDK PayPal
  const script = document.createElement("script")
  // ⚠️ Remplace PAYPAL //
  script.src = "https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID&currency=EUR"
  script.addEventListener("load", () => {
    sdkLoaded.value = true
    renderPayPalButton() 
  })
  document.body.appendChild(script)
})

const renderPayPalButton = () => {
  if (window.paypal) {
    window.paypal.Buttons({
      createOrder: (data, actions) => {
        return actions.order.create({
          purchase_units: [{
            amount: {
              // On s'assure que le prix envoyé est bien 20.00
              value: route.query.price || "20.00" 
            },
            description: `Acompte réservation : ${route.query.service || 'Coiffure'}`
          }]
        })
      },
      onApprove: async (data, actions) => {
        const details = await actions.order.capture()
        alert(`Merci ${details.payer.name.given_name} ! Votre acompte a été réglé.`)
        // redirection router.push('/confirmation')
      },
      onError: (err) => {
        console.error("Erreur PayPal :", err)
        alert("Le paiement n'a pas pu aboutir. Veuillez réessayer.")
      }
    }).render('#paypal-button-container')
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
.mb-4 { margin-bottom: 1rem; }
.mb-8 { margin-bottom: 2rem; }
</style>