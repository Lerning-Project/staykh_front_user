<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { resorts } from '../data/resorts'
import TitleText from '../components/TitleComponent.vue'
import SearchFilter from '../components/SearchFilter.vue'
import ResortCard from '../components/ResortCard.vue'

const router = useRouter()

const heroSlides = [
  {
    image:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80',
    name: 'Koh Rong Sanctuary',
    location: 'Koh Rong Island, Cambodia',
    slug: 'koh-rong-sanctuary',
  },
  {
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80',
    name: 'Kep Blue Horizon',
    location: 'Kep Beach, Cambodia',
    slug: 'kep-blue-horizon',
  },
  {
    image:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1920&q=80',
    name: 'Angkor Heritage Resort',
    location: 'Siem Reap, Cambodia',
    slug: 'angkor-heritage-resort',
  },
  {
    image:
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1920&q=80',
    name: 'Bokor Mountain Lodge',
    location: 'Kampot, Cambodia',
    slug: 'bokor-mountain-lodge',
  },
]

const currentBgIndex = ref(0)
let bgInterval = null

const startBgCarousel = () => {
  bgInterval = setInterval(() => {
    currentBgIndex.value = (currentBgIndex.value + 1) % heroSlides.length
  }, 7000)
}

onMounted(startBgCarousel)
onUnmounted(() => {
  if (bgInterval) clearInterval(bgInterval)
})

// Filter Logic
const filters = ref({
  province: '',
  query: '',
})

const handleSearch = (searchData) => {
  filters.value = searchData
}

const filteredResorts = computed(() => {
  return resorts.filter((resort) => {
    const matchesProvince = !filters.value.province || resort.province === filters.value.province
    const matchesQuery =
      !filters.value.query ||
      resort.name.toLowerCase().includes(filters.value.query.toLowerCase()) ||
      resort.location.toLowerCase().includes(filters.value.query.toLowerCase())
    return matchesProvince && matchesQuery
  })
})

const handleResortClick = (resort) => {
  router.push({ name: 'resort-rooms', params: { slug: resort.slug } })
}
</script>

<template>
  <div class="pb-20">
    <!-- Hero Section -->
    <section
      class="relative pt-32 pb-48 px-4 overflow-hidden rounded-3xl mx-2 mt-2 min-h-[650px] flex items-center justify-center"
    >
      <!-- Background Images with smooth fade and scale -->
      <div class="absolute inset-0 z-0">
        <div
          v-for="(slide, index) in heroSlides"
          :key="index"
          class="absolute inset-0 transition-opacity duration-[2500ms] ease-in-out"
          :class="index === currentBgIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'"
        >
          <img
            :src="slide.image"
            class="w-full h-full object-cover animate-ken-burns"
            alt="Resort Background"
          />
          <div
            class="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/70"
          ></div>
        </div>
      </div>
    </section>

    <!-- Search Filter -->
    <div class="relative z-30 -mt-16">
      <SearchFilter @search="handleSearch" />
    </div>

    <!-- Featured Resorts Grid -->
    <div class="container mx-auto px-4 mt-24">
      <div class="flex items-center justify-between mb-12">
        <TitleText as="h2" size="xl" weight="bold" color="gray-900" align="text-left">
          {{ filters.province || filters.query ? 'Search Results' : 'Featured Resorts' }}
        </TitleText>
        <button
          v-if="!filters.province && !filters.query"
          class="text-sm font-bold text-blue-600 hover:text-blue-700 transition flex items-center gap-1 group"
        >
          View all
          <span class="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      <div
        v-if="filteredResorts.length > 0"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
      >
        <ResortCard
          v-for="resort in filteredResorts"
          :key="resort.id"
          :resort="resort"
          @click="handleResortClick(resort)"
        />
      </div>
      <div
        v-else
        class="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 px-4"
      >
        <div class="text-4xl mb-4">🏝️</div>
        <TitleText as="h3" size="lg" weight="bold" color="gray-600">No resorts found</TitleText>
        <p class="text-gray-400 mt-2">
          Try adjusting your filters or searching for something else.
        </p>
      </div>
    </div>
  </div>
</template>

<style>
@keyframes ken-burns-zoom {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.08);
  }
}

.animate-ken-burns {
  animation: ken-burns-zoom 30s ease-out forwards;
}
</style>
