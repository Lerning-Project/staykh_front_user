<template>
  <div
    @click="$emit('click')"
    class="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-gray-200 transition-all duration-500"
  >
    <!-- Image Container -->
    <div class="aspect-[4/3] overflow-hidden relative">
      <img
        :src="resort.image"
        :alt="resort.name"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div
        class="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm"
      >
        <div class="flex items-center gap-1.5 text-xs font-bold text-gray-900">
          <font-awesome-icon icon="star" class="text-yellow-400" />
          <span>{{ resort.rating }}</span>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="p-6">
      <div class="flex justify-between items-start mb-2">
        <h3 class="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
          {{ resort.name }}
        </h3>
      </div>

      <div class="flex items-center gap-2 text-gray-500 text-sm mb-4">
        <font-awesome-icon icon="location-dot" class="text-gray-400" />
        <span>{{ resort.location }}</span>
      </div>

      <div class="flex items-center justify-between pt-4 border-t border-gray-50">
        <div>
          <span class="text-xs text-gray-400 block uppercase tracking-wider font-bold"
            >Starting from</span
          >
          <span class="text-lg font-black text-gray-900">${{ resort.price }}</span>
          <span class="text-sm text-gray-500 font-medium">/night</span>
        </div>
        <div
          class="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-gray-900 group-hover:text-white group-hover:border-gray-900 transition-all duration-300"
        >
          <font-awesome-icon icon="arrow-right" v-if="false" />
          <!-- Placeholder for arrow if needed -->
          <span class="text-xl font-light">→</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  resort: {
    type: Object,
    required: true,
  },
})

defineEmits(['click'])
</script>
