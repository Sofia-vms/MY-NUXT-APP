export default defineNuxtPlugin(() => {
  if (!import.meta.client || !("serviceWorker" in navigator)) return

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch((error) => {
      console.error("Échec de l'enregistrement du service worker :", error)
    })
  })
})
