<template>
  <div id="app" class="min-h-screen" :class="{ 'dark': isDark }">
    <router-view />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const isDark = ref(localStorage.getItem('theme') === 'dark' || false)

onMounted(() => {
  document.documentElement.setAttribute('dir', 'rtl')
  document.documentElement.setAttribute('lang', 'fa')
  
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  }
})

watch(isDark, (newVal) => {
  if (newVal) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
})
</script>

