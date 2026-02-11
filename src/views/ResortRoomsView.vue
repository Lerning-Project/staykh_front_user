<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { resorts } from '../data/resorts'
import TitleText from '../components/TitleComponent.vue'
import RoomCard from '../components/RoomCard.vue'

const route = useRoute()
const router = useRouter()

const resort = computed(() => {
  return resorts.find((r) => r.slug === route.params.slug)
})

const goBack = () => {
  router.push('/')
}

onMounted(() => {
  if (!resort.value) {
    router.push('/')
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
})
</script>

<template>
  <div v-if="resort" class="container mx-auto px-4 py-10">
    <button
      @click="goBack"
      class="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-bold mb-8 transition-colors group"
    >
      <font-awesome-icon
        icon="arrow-left"
        class="group-hover:-translate-x-1 transition-transform"
      />
      Back to Resorts
    </button>

    <div class="flex flex-col md:flex-row gap-10 items-start mb-16">
      <div class="flex-1">
        <TitleText as="h1" size="2xl" weight="bold" color="gray-900" align="text-left" class="mb-4">
          {{ resort.name }}
        </TitleText>
        <div class="flex items-center gap-2 text-gray-500 mb-6">
          <font-awesome-icon icon="location-dot" />
          <span>{{ resort.location }}</span>
        </div>
        <p class="text-gray-600 leading-relaxed max-w-2xl">
          Experience unparalleled luxury and breathtaking views at {{ resort.name }}. Our rooms are
          designed for ultimate comfort and style, ensuring a memorable stay in the heart of
          Cambodia.
        </p>
      </div>
      <div class="w-full md:w-96 aspect-video rounded-3xl overflow-hidden shadow-2xl">
        <img :src="resort.image" class="w-full h-full object-cover" />
      </div>
    </div>

    <TitleText as="h2" size="xl" weight="bold" color="gray-900" align="text-left" class="mb-10">
      Available Rooms
    </TitleText>

    <div class="space-y-8">
      <RoomCard
        v-for="room in resort.rooms"
        :key="room.id"
        :room="room"
        :resort-name="resort.name"
        :province="resort.province"
        @view-details="
          (roomId) => router.push({ name: 'room-details', params: { slug: resort.slug, roomId } })
        "
      />
      <div v-if="resort.rooms.length === 0" class="bg-gray-50 p-20 rounded-3xl text-center">
        <p class="text-gray-400 font-medium">No rooms currently available for this resort.</p>
      </div>
    </div>
  </div>
</template>
