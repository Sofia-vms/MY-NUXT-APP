<script setup>
const { formatPrice } = useFormatPrice()

defineProps({
  service: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="service-card">
    <div class="card-image">
      <img :src="service.image" :alt="service.nom">
    </div>
    <div class="card-content">
      <h3>{{ service.nom }}</h3>
      <p class="category">{{ service.categorie }}</p>
      
      <div class="price-box">
        <span class="price">
          {{ formatPrice(service.prix_min) }} - {{ formatPrice(service.prix_max) }}
        </span>
      </div>
      
      <NuxtLink :to="`/reservation?service=${service.id}`">
        <AtomsAppButton variant="black" size="sm">Réserver</AtomsAppButton>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.service-card {
  background: #ffffff;
  border: 1px solid #f2f2f2;
  transition: all 0.3s ease-in-out;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
}

.card-image {
  width: 100%;
  height: 622px;
  overflow: hidden;
  background: #f9f9f9;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.service-card:hover .card-image img {
  transform: scale(1.05);
}

.image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-family: 'Raleway', sans-serif;
  font-size: 0.8rem;
  text-transform: uppercase;
}

.card-content {
  padding: 1.5rem;
  text-align: center;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.service-name {
  font-family: 'Raleway', sans-serif;
  font-size: 1.1rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: #1a1a1a;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.service-price {
  font-family: 'Raleway', sans-serif;
  font-size: 0.95rem;
  color: #666;
  margin-bottom: 1.5rem;
}

.card-link {
  text-decoration: none;
  display: block;
  margin-top: auto;
}
</style>