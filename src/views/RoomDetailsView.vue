<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { resorts } from '../data/resorts'
import TitleText from '../components/TitleComponent.vue'

const route = useRoute()
const router = useRouter()

const resort = computed(() => {
  return resorts.find((r) => r.slug === route.params.slug)
})

const room = computed(() => {
  if (!resort.value) return null
  return resort.value.rooms.find((r) => r.id === parseInt(route.params.roomId))
})

const goBack = () => {
  router.push({ name: 'resort-rooms', params: { slug: route.params.slug } })
}

onMounted(() => {
  if (!resort.value || !room.value) {
    router.push('/')
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
})
</script>

<template>
  <div v-if="resort && room" class="min-h-screen bg-white">
    <!-- Hero Header -->
    <div class="relative h-[50vh] min-h-[400px] overflow-hidden">
      <img :src="room.image" :alt="room.type" class="w-full h-full object-cover" />
      <div
        class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
      ></div>

      <div class="absolute inset-0 flex flex-col justify-end p-6 md:p-12">
        <div class="container mx-auto">
          <button
            @click="goBack"
            class="inline-flex items-center gap-2 text-white/80 hover:text-white font-bold mb-6 transition-colors group"
          >
            <font-awesome-icon
              icon="arrow-left"
              class="group-hover:-translate-x-1 transition-transform"
            />
            Back to {{ resort.name }}
          </button>

          <div
            class="flex items-center gap-3 text-blue-400 text-xs font-black uppercase tracking-[0.3em] mb-4"
          >
            <span>{{ resort.province }}</span>
            <span class="w-1 h-1 rounded-full bg-blue-400/50"></span>
            <span>{{ resort.name }}</span>
          </div>

          <TitleText
            as="h1"
            size="2xl"
            weight="bold"
            color="white"
            align="text-left"
            class="mb-2 !leading-tight"
          >
            {{ room.type }}
          </TitleText>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <!-- Left Column: Details -->
        <div class="lg:col-span-2 space-y-12">
          <section>
            <TitleText
              as="h2"
              size="xl"
              weight="bold"
              color="gray-900"
              align="text-left"
              class="mb-6"
            >
              About this room
            </TitleText>
            <p class="text-gray-600 text-lg leading-relaxed">
              {{ room.description }}
            </p>
          </section>

          <section>
            <TitleText
              as="h2"
              size="xl"
              weight="bold"
              color="gray-900"
              align="text-left"
              class="mb-8"
            >
              Room Amenities
            </TitleText>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
              <div
                v-for="amenity in room.amenities"
                :key="amenity.name"
                class="flex items-center gap-4 group"
              >
                <div
                  class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors border border-gray-100"
                >
                  <font-awesome-icon :icon="amenity.icon" class="text-xl" />
                </div>
                <span class="text-gray-700 font-semibold">{{ amenity.name }}</span>
              </div>
            </div>
          </section>
        </div>

        <!-- Right Column: Booking Card -->
        <div class="lg:col-span-1">
          <div
            class="sticky top-24 bg-white rounded-3xl border border-gray-100 shadow-2xl p-8 space-y-8"
          >
            <div class="flex justify-between items-end">
              <div>
                <span
                  class="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1"
                  >Price per night</span
                >
                <div class="flex items-baseline gap-1">
                  <span class="text-xs font-bold text-gray-400">$</span>
                  <span class="text-4xl font-black text-gray-900 tracking-tight">{{
                    room.price
                  }}</span>
                </div>
              </div>
              <div class="text-right">
                <span class="text-sm font-bold text-gray-600 block"
                  >{{ room.capacity }} Guests Max</span
                >
                <span class="text-[10px] text-gray-400 font-bold uppercase tracking-widest"
                  >Included tax</span
                >
              </div>
            </div>

            <div class="space-y-4">
              <button
                class="w-full bg-gray-900 hover:bg-black text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-gray-200 active:scale-[0.98]"
              >
                Reserve Now
              </button>
              <p class="text-center text-gray-400 text-xs font-medium">
                No payment needed until arrival
              </p>
            </div>

            <div class="pt-8 border-t border-gray-50 space-y-4">
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-500">Security Deposit</span>
                <span class="text-gray-900 font-bold">Free</span>
              </div>
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-500">Cancellation Fee</span>
                <span class="text-gray-900 font-bold">None</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
