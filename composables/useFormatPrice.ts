export const useFormatPrice = () => {
  const formatEuro = (value: number) => {
    if (!value) return "0 €" 
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0, 
    }).format(value)
  }
  return {
    formatEuro
  }
}