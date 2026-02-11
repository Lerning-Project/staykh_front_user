<template>
  <div class="w-full max-w-5xl mx-auto -mt-8 px-4 relative z-40">
    <div
      class="bg-white rounded-2xl shadow-xl border border-gray-100 p-2 sm:p-3 flex flex-col md:flex-row items-stretch gap-2"
    >
      <!-- Province Selector -->
      <div class="flex-1 flex items-center px-4 py-3 gap-3 border-r border-gray-100 last:border-0">
        <font-awesome-icon icon="location-dot" class="text-gray-400" />
        <div class="flex-1">
          <label class="block text-[10px] uppercase tracking-wider font-bold text-gray-400"
            >Province</label
          >
          <select
            v-model="selectedProvince"
            class="w-full bg-transparent border-0 p-0 text-sm font-semibold text-gray-900 focus:ring-0"
          >
            <option value="">All Provinces</option>
            <option v-for="province in provinces" :key="province" :value="province">
              {{ province }}
            </option>
          </select>
        </div>
      </div>

      <!-- Location Input (Search by Name/Keyword) -->
      <div class="flex-1 flex items-center px-4 py-3 gap-3 border-r border-gray-100 last:border-0">
        <font-awesome-icon icon="magnifying-glass" class="text-gray-400" />
        <div class="flex-1">
          <label class="block text-[10px] uppercase tracking-wider font-bold text-gray-400"
            >Resort Name</label
          >
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search resorts..."
            class="w-full bg-transparent border-0 p-0 text-sm font-semibold text-gray-900 focus:ring-0 placeholder:text-gray-300"
          />
        </div>
      </div>

      <!-- Guests Input -->
      <div
        class="flex-1 flex items-center px-4 py-3 gap-3 border-r border-gray-100 last:border-0 group cursor-pointer hover:bg-gray-50 transition-colors rounded-xl"
      >
        <font-awesome-icon icon="user-group" class="text-gray-400" />
        <div class="flex-1">
          <label class="block text-[10px] uppercase tracking-wider font-bold text-gray-400"
            >Guests</label
          >
          <span class="block text-sm font-semibold text-gray-900">Add guests</span>
        </div>
      </div>

      <!-- Search Button -->
      <button
        @click="handleSearch"
        class="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group shadow-lg shadow-gray-200"
      >
        <font-awesome-icon
          icon="magnifying-glass"
          class="text-sm group-hover:scale-110 transition-transform"
        />
        <span>Search</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])

const provinces = [
  'Siem Reap',
  'Sihanoukville',
  'Kep',
  'Kampot',
  'Phnom Penh',
  'Battambang',
  'Koh Kong',
]

const selectedProvince = ref('')
const searchQuery = ref('')

const handleSearch = () => {
  emit('search', {
    province: selectedProvince.value,
    query: searchQuery.value,
  })
}
</script>

<style scoped>
/* Optional: Subtle focus animation for inputs */
input:focus::placeholder {
  opacity: 0.5;
}
</style>
