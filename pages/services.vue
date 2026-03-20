<template>
  <div class="services-page">
    <section class="services-hero">
      <AtomsAppHeading size="lg">NOS SERVICES</AtomsAppHeading>
      
      <AtomsAppText variant="gray" align="center">
        Découvrez toutes nos prestations de coiffure afro
      </AtomsAppText>
    </section>

    <div v-if="pending" class="loading">
      <AtomsAppText align="center">Chargement des services...</AtomsAppText>
    </div>

    <div v-else-if="error" class="error">
      <AtomsAppText variant="gray" align="center">
        ❌ Erreur lors du chargement des services
      </AtomsAppText>
    </div>

    <section v-else class="services-grid-section">
      <div class="gallery">
        <MoleculesServiceCard 
          v-for="service in data" 
          :key="service.id" 
          :service="service" 
        />
      </div>
    </section>
  </div>
</template>

<script setup>
// On récupère les données de l'API Nitro
const { data, pending, error } = await useFetch('/api/services');
</script>

<style scoped>
.services-page {
  min-height: 100vh;
  background: #ffffff;
}

/* Style de l'en-tête */
.services-hero {
  padding: 8rem 2rem 4rem 2rem;
  text-align: center;
}

/* On a supprimé le CSS du h1 et du p car les Atomes s'en occupent ! */

/* Style de la GRILLE */
.gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr); 
  gap: 2rem;
  padding: 0 8rem 8rem 8rem; /* Ajusté pour laisser de l'espace en bas */
  max-width: 100%;
  margin: 0 auto;
}

/* RESPONSIVE */
@media (max-width: 1200px) {
  .gallery {
    grid-template-columns: repeat(3, 1fr);
    padding: 0 4rem 6rem 4rem;
  }
}

@media (max-width: 768px) {
  .gallery {
    grid-template-columns: repeat(2, 1fr);
    padding: 0 1rem 4rem 1rem;
    gap: 1.5rem;
  }
}

.loading, .error { 
  padding: 10rem 2rem; 
}
</style>