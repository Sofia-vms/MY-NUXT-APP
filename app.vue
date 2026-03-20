<script setup>

const { locale, setLocale } = useI18n()
</script>

<template>
  <div class="app-layout">
    <nav class="navbar">
      <NuxtLink to="/" class="logo">
        <img src="/logo.png" alt="Poppin Hair" />
      </NuxtLink>
      
      <div class="menu">
        <NuxtLink to="/services">{{ $t('services') }}</NuxtLink>
        <NuxtLink to="/contact">{{ $t('contact') }}</NuxtLink>
        
        <div class="lang-switcher">
          <button 
            @click="setLocale('fr')" 
            :class="{ active: locale === 'fr' }"
          >FR</button>
          <span class="sep">|</span>
          <button 
            @click="setLocale('en')" 
            :class="{ active: locale === 'en' }"
          >EN</button>
        </div>
      </div>
    </nav>
    
    <main class="main-content">
      <NuxtPage />
    </main>
  </div>
</template>

<style>

@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Raleway:wght@300;400;500;600;700&display=swap');


* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Raleway', sans-serif; 
  background-color: #ffffff;
  color: #000000;
  -webkit-font-smoothing: antialiased;
}


.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 100px; 
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95); 
  backdrop-filter: blur(5px);
  padding: 0 3rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #f0f0f0;
}

.logo img {
  height: 60px; 
  width: auto;
  display: block;
}

.menu {
  display: flex;
  align-items: center;
  gap: 2.5rem; 
}

.menu a {
  color: #000000;
  text-decoration: none;
  font-size: 0.9rem;
  letter-spacing: 2px;
  font-weight: 500;
  text-transform: uppercase;
  transition: all 0.3s ease;
}

.menu a:hover,
.menu a.router-link-active {
  color: #666;
}


.lang-switcher {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  margin-left: 1rem;
}

.lang-switcher button {
  background: none;
  border: none;
  cursor: pointer;
  font-family: 'Raleway', sans-serif;
  font-size: 0.8rem;
  font-weight: 400;
  color: #999;
  transition: color 0.3s;
}

.lang-switcher button.active {
  color: #000;
  font-weight: 700;
}

.lang-switcher .sep {
  color: #eee;
  font-size: 0.8rem;
}

.main-content {
  min-height: 100vh;
  padding-top: 100px;
}


.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
}
</style>