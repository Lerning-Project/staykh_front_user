<template>
  <header class="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
      <!-- Left: Logo & Brand -->
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gray-900 text-white flex items-center justify-center text-lg">
          <font-awesome-icon icon="hotel" />
        </div>
        <div class="leading-tight">
          <h1 class="text-lg font-semibold text-gray-900">STAY KH</h1>
          <p class="text-xs text-gray-500">Luxury Accommodations</p>
        </div>
      </div>

      <!-- Right: Contact Info -->
      <div class="flex items-center gap-6 text-sm text-gray-800">
        <a href="tel:+85512345678" class="flex items-center gap-2 hover:text-blue-600 transition">
          <font-awesome-icon icon="phone" />
          <span class="hidden sm:inline">+855 12 345 678</span>
        </a>
        <a href="mailto:info@paradiseresort.com" class="flex items-center gap-2 hover:text-blue-600 transition">
          <font-awesome-icon icon="envelope" />
          <span class="hidden sm:inline">info@staykh.com</span>
        </a>
      </div>
    </div>
  </header>
</template>

<script setup>
// Tailwind + Font Awesome navbar
</script>
