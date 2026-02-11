<template>
  <div
    class="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col lg:flex-row gap-6 p-4 sm:p-6 hover:shadow-2xl transition-all duration-500 cursor-pointer group"
  >
    <!-- Room Image -->
    <div class="w-full lg:w-80 aspect-[4/3] lg:aspect-square relative rounded-2xl overflow-hidden flex-shrink-0">
      <img
        :src="room.image"
        :alt="room.type"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <!-- Guests Badge -->
      <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-sm">
        <span class="text-gray-900 text-[10px] font-bold uppercase tracking-wide">
          Sleeps up to {{ room.capacity }} {{ room.capacity > 1 ? 'Guests' : 'Guest' }}
        </span>
      </div>
    </div>

    <!-- Room Details -->
    <div class="flex-1 flex flex-col justify-between">
      <!-- Header: Province & Resort -->
      <div class="mb-2">
        <div class="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wide text-blue-600 mb-1">
          <span>{{ province }}</span>
          <span class="w-1 h-1 rounded-full bg-gray-300"></span>
          <span class="text-gray-500">{{ resortName }}</span>
        </div>
        <h4 class="text-2xl font-bold text-gray-900 leading-snug group-hover:text-blue-600 transition-colors">
          {{ room.type }}
        </h4>
        <p class="text-gray-500 text-sm line-clamp-3 mt-1">
          {{ room.description }}
        </p>
      </div>

      <!-- Amenities / Options -->
      <div class="flex flex-wrap gap-2 my-4">
        <div
          v-for="amenity in room.amenities"
          :key="amenity.name"
          class="flex items-center gap-2 text-gray-600 text-[11px] font-semibold bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors"
        >
          <font-awesome-icon :icon="amenity.icon" class="text-gray-400 group-hover:text-blue-500" />
          <span>{{ amenity.name }}</span>
        </div>
      </div>

      <!-- Price & Book Button -->
      <div class="flex items-center justify-between gap-4 flex-wrap mt-auto">
        <div class="flex flex-col">
          <div class="flex items-baseline gap-1">
            <span class="text-xs font-bold text-gray-400">$</span>
            <span class="text-3xl font-black text-gray-900 tracking-tight">{{ room.price }}</span>
          </div>
          <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wide">per night</span>
        </div>

        <button
          @click.stop="$emit('book', room.id)"
          class="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-600 text-white font-bold px-6 py-3 rounded-2xl shadow-lg transition-all flex-1 max-w-[160px] text-center"
        >
          Book Now
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  room: { type: Object, required: true },
  resortName: { type: String, default: 'Premium Resort' },
  province: { type: String, default: 'Cambodia' },
})

defineEmits(['book'])
</script>

<style scoped>
/* Clamp description to 3 lines */
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
