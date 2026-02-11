<script setup>
import { RouterView } from 'vue-router'
import AppFooter from './layouts/AppFooter.vue';
import AppNavbar from './layouts/AppNavbar.vue';
</script>

<template>
  <AppNavbar />
  <main class="min-h-screen max-w-7xl mx-auto py-5">
    <RouterView />
  </main>
  <AppFooter />
</template>

<style scoped></style>
