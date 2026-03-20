export const useFilters = () => {
  const isFiltering = ref(false)
  const selectedCategory = useState('selected-category', () => 'Tous')

  const filterServices = (services: any[], category: string) => {
    isFiltering.value = true
    
    try {
      if (!services) return []
      if (category === 'Tous') return services
      
      return services.filter(s => s.categorie === category)
    } finally {
      isFiltering.value = false
    }
  }

  return {
    selectedCategory,
    filterServices,
    isFiltering 
  }
} 
