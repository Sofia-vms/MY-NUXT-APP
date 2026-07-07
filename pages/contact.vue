<template>
  <div class="contact-page">
    <section class="contact-hero">
      <AtomsAppHeading size="lg">NOS INFORMATIONS</AtomsAppHeading>
      <p>Retrouvez toutes les informations pour nous contacter</p>
    </section>

    <section class="contact-section">
      <div class="contact-container">
        
        <div class="contact-info-grid">
          <div class="contact-info-card">
            <div class="icon">🕐</div>
            <h3>Horaires</h3>
            <p>Lun - Sam : 10h - 20h</p>
          </div>
          <div class="contact-info-card">
            <div class="icon">📍</div>
            <h3>Adresse</h3>
            <p>66 rue Waldeck Rousseau, Lyon</p>
          </div>
          <div class="contact-info-card">
            <div class="icon">💬</div>
            <h3>Contact</h3>
            <p>Instagram: @poppin__hair</p>
          </div>
        </div>

        <div class="form-section">
          <VeeForm @submit="onSubmit">
            
            <div class="form-group">
              <label for="fullname">Nom complet</label>
              <VeeField
                id="fullname"
                name="fullname"
                rules="required"
                placeholder="Votre nom"
                class="custom-input"
              />
              <VeeErrorMessage name="fullname" class="error-msg" as="p" role="alert" />
            </div>

            <div class="form-group">
              <label for="email">Email</label>
              <VeeField
                id="email"
                name="email"
                rules="required|email"
                type="email"
                placeholder="votre@email.com"
                class="custom-input"
              />
              <VeeErrorMessage name="email" class="error-msg" as="p" role="alert" />
            </div>

            <div class="form-group">
              <label for="message">Message</label>
              <VeeField
                id="message"
                name="message"
                as="textarea"
                rules="required"
                rows="5"
                placeholder="Votre message..."
                class="custom-textarea"
              />
              <VeeErrorMessage name="message" class="error-msg" as="p" role="alert" />
            </div>

            <div class="form-actions">
              <AtomsAppButton variant="black" type="submit" :full="true">
                Envoyer le message
              </AtomsAppButton>
            </div>
          </VeeForm>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const onSubmit = (values) => {
  alert("Message envoyé ! Merci " + values.fullname)
  console.log(values)
}
</script>

<style scoped>
.contact-page { min-height: 100vh; background: #fff; }
.contact-hero { padding: 8rem 2rem 2rem; text-align: center; }
.contact-container { max-width: 600px; margin: 0 auto; padding-bottom: 5rem; }

.contact-info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-bottom: 4rem;
  text-align: center;
}

.form-section { background: #fafafa; padding: 2rem; border: 1px solid #eee; }
.form-group { margin-bottom: 1.5rem; display: flex; flex-direction: column; }

.form-group label {
  font-family: 'Raleway', sans-serif;
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
}

.custom-input, .custom-textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  font-family: 'Raleway', sans-serif;
}

.error-msg {
  color: red;
  font-size: 0.8rem;
  margin-top: 5px;
}

.form-actions { margin-top: 2rem; }

@media (max-width: 768px) {
  .contact-info-grid { grid-template-columns: 1fr; }
}
</style>