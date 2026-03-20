<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <h1 class="name">POPPIN HAIR</h1>
      <h2 class="subtitle">
        COIFFEUSE AFRO expérimentée et passionnée
        <br>
        BASÉE À LYON
      </h2>
      
  <NuxtLink to="/services">
  <AtomsAppButton variant="black">Prendre rendez-vous</AtomsAppButton>
</NuxtLink>
x
    </section>

    <!-- Galerie 8 images -->
    <section class="gallery">
      <div class="gallery-item">
        <img src="/photo1.jpg" alt="Boho italian curls" />
      </div>
      <div class="gallery-item">
        <img src="/photo2.jpg" alt="Braided baldies" />
      </div>
      <div class="gallery-item">
        <img src="/photo11.jpg" alt="SoftLocks" />
      </div>
      <div class="gallery-item">
        <img src="/photo12.jpg" alt="Barrel twists" />
      </div>
      <div class="gallery-item">
        <img src="/photo4.jpg" alt="Marley twists" />
      </div>
      <div class="gallery-item">
        <img src="/photo6.jpg" alt="Boho knotless" />
      </div>
      <div class="gallery-item">
        <img src="/photo7.png" alt="Nattes" />
      </div>
      <div class="gallery-item">
        <img src="/photo8.jpg" alt="Knoless" />
        </div> 
    </section>

    <!-- Section Présentation -->
   <section class="presentation-section">
  <div class="presentation-container">
   
    <div class="presentation-image">
      <img src="/poste1.jpg" alt="Bienvenue chez Poppin Hair" />
    </div>
    
    
    <div class="presentation-text">
      <h2>Bienvenue chez Poppin Hair</h2>
      <p>
        Passionnée par l'art du tressage, je sublime les femmes au quotidien. 
        Forte de six années d'expérience dans la coiffure afro et formatrice dans le domaine, 
        je mets mon savoir-faire à votre service pour vous embellir au quotidien.
      </p>
      <p>
        Que vous optiez pour des nattes collées simples ou avec design, des braids ou des twists, 
        je m'engage à vous offrir un résultat soigné et qualitatif. Chaque prestation se déroule 
        dans une atmosphère calme et apaisante, afin que vous puissiez profiter pleinement d'un 
        moment de détente et de bien-être.
      </p>
      <p>
        Pour votre confort, les mèches et les produits sont entièrement fournis : vous n'avez à 
        vous soucier de rien.
      </p>
      <p class="signature">Hâte de vous sublimer ✨</p>
    </div>
  </div>
</section>

    
    <!-- Section Contact & Localisation -->
    <section class="contact-section">
      <div class="contact-container">
        <div class="contact-info-grid">
          <div class="contact-info-card">
            <h3>Horaires d'ouverture</h3>
            <p>Lundi - Samedi : 10h - 20h</p>
            <p>Dimanche : Fermé</p>
          </div>

          <div class="contact-info-card">
            <h3>Adresse</h3>
            <p>66 rue Waldeck Rousseau</p>
            <p>69006 Lyon</p>
          </div>

          <div class="contact-info-card">
            <h3>Contact</h3>
            <p>WhatsApp: 07 61 70 59 67</p>
            <p>Instagram: @poppin__hair</p>
          </div>
        </div>

        <div class="map-section">
          <h2>Localisation</h2>
          <div class="map-container">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.7891234567!2d4.8524!3d45.7640!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDbCsDQ1JzUwLjQiTiA0wrA1MScwOC42IkU!5e0!3m2!1sfr!2sfr!4v1234567890"
              width="100%" 
              height="450" 
              style="border:0;" 
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
          <div class="map-details">
            <h4> Rue maurice Flandin</h4>
            <p>RueMaurice Flandin, 69003Lyon</p>
            <p class="reviews">Aucun avis</p>
          </div>
        </div>

        
      </div>
    </section>

  </div>
</template>

<style scoped>
.home {
  min-height: 100vh;
  background: #ffffff;
}

.hero {
  min-height: calc(100vh - 100px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3rem;
  position: relative;
  background-image: url('/background.jpg'); 
  background-size: cover;
  background-position: center;
  /*filter: grayscale(100%);  image noir et blanc*/
}

.name {
  font-size: 8rem;
  font-weight: 400;
  font-family: 'DM Serif Display', serif;
  letter-spacing: 15px;
  color: #ffffff;
  margin-bottom: 2rem;
  text-transform: uppercase;
}

.subtitle {
  font-size: 1.3rem;
  font-weight: 600;
  letter-spacing: 4px;
  color: #f6f6f6;
  line-height: 1.8;
  margin-bottom: 3rem;
  text-transform: uppercase;
}

/* Bouton Réservation */
.reservation-button {
  display: inline-block;
  background: rgba(0, 0, 0, 0.7);  /* Fond noir semi-transparent */
  color: white;
  padding: 1.2rem 3rem;
  border-radius: 8px;
  text-decoration: none;
  font-family: 'Raleway', sans-serif;
  font-size: 1.1rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  transition: all 0.3s;
  margin-top: 2rem;
  backdrop-filter: blur(10px);  /* Effet de flou */
}

.reservation-button:hover {
  background: rgba(0, 0, 0, 0.9);
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}


.gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  padding: 8rem;
  max-width: 100%;
  margin: 0 auto;
}

.gallery-item {
  aspect-ratio: 1;
  overflow: hidden;
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%);
  transition: all 0.5s;
}

.gallery-item:hover img {
  filter: grayscale(0%);
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .name {
    font-size: 3rem;
    letter-spacing: 8px;
  }
  
  .subtitle {
    font-size: 1rem;
    letter-spacing: 2px;
  }
  
  .gallery {
    grid-template-columns: repeat(2,1fr);
    gap: 1rem;
  }
}

/* Section Présentation */
.presentation-section {
  background: #ffffff;
  padding: 8rem 3rem 6rem 3rem;
}

.presentation-container {
  max-width: 100%;
  margin: 0 auto;
  padding: 0 3rem;
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 5rem;
  align-items: stretch;  
  grid-auto-rows: 1fr; 
}

.presentation-image {
  width: 100%;
  height: 100%;  
  overflow: hidden;
  display: flex;  
}

.presentation-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  
}

.presentation-text {
  padding: 2rem 0;
  display: flex;
  flex-direction: column;
  justify-content: center; 
}

.presentation-text h2 {
  font-family: 'Raleway', sans-serif;
  font-size: 2rem;
  font-weight: 400;
  color: #2c2c2c;
  margin-bottom: 2rem;
  letter-spacing: 2px;
}

.presentation-text p {
  font-family: 'Raleway', sans-serif;
  font-size: 1.3rem;
  line-height: 1.9;
  color: #000000;
  margin-bottom: 1.8rem;
  text-align: left;
  font-weight: 400;
  letter-spacing: 1px;
}

.signature {
  font-style: italic;
  color: #2c2c2c;
  font-weight: 500;
  margin-top: 3rem;
  font-size: 1.2rem;
}

/* Responsive */
@media (max-width: 968px) {
  .presentation-container {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  
  .presentation-image {
    height: 400px;
  }
  
  .presentation-text h2 {
    font-size: 2rem;
  }
}

/* Section Contact & Localisation */
.contact-section {
  background: #ffffff;
  padding: 6rem 3rem;
  border-top: 1px solid #e8e8e8;
}

.contact-container {
  max-width: 1400px;
  margin: 0 auto;
}

.contact-info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  margin-bottom: 4rem;
}

.contact-info-card {
  text-align: center;
}

.contact-info-card .icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.contact-info-card h3 {
  font-family: 'Raleway', sans-serif;
  font-size: 1.2rem;
  font-weight: 600;
  color: #000000;
  margin-bottom: 1rem;
  letter-spacing: 1px;
}

.contact-info-card p {
  font-family: 'Raleway', sans-serif;
  font-size: 1rem;
  color: #000000;
  line-height: 1.8;
}

/* Carte */
.map-section {
  margin-bottom: 3rem;
}

.map-section h2 {
  font-family: 'Raleway', sans-serif;
  font-size: 2rem;
  font-weight: 600;
  color: #2c2c2c;
  margin-bottom: 2rem;
  letter-spacing: 1px;
}

.map-container {
  width: 100%;
  height: 450px;
  margin-bottom: 2rem;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  overflow: hidden;
}

.map-details {
  padding: 2rem;
  background: #fafafa;
  border: 1px solid #e8e8e8;
}

.map-details h4 {
  font-family: 'Raleway', sans-serif;
  font-size: 1.3rem;
  font-weight: 600;
  color: #000000;
  margin-bottom: 1rem;
}

.map-details p {
  font-family: 'Raleway', sans-serif;
  font-size: 1rem;
  color: #666;
  margin-bottom: 0.5rem;
}

.reviews {
  font-style: italic;
  color: #999;
  margin-top: 1rem;
}

/* Bouton CTA */
.contact-cta {
  text-align: center;
}

.cta-button {
  display: inline-block;
  background: rgba(0, 0, 0, 0.7);  /* Fond noir semi-transparent */
  color: white;
  padding: 1.2rem 3rem;
  border-radius: 8px;
  text-decoration: none;
  font-family: 'Raleway', sans-serif;
  font-size: 1.1rem;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
  transition: all 0.3s;
  margin-top: 2rem;
  backdrop-filter: blur(10px);  /* Effet de flou */
}

.cta-button:hover {
   background: rgba(0, 0, 0, 0.9);
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

@media (max-width: 768px) {
  .contact-info-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>