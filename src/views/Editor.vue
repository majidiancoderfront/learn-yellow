<template>
  <div>
    <Navbar />
    <main class="min-h-screen py-8 bg-gradient-to-br from-blue-50 via-white to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-8">
          <h1 class="text-4xl font-bold mb-4 gradient-text">ویرایشگر کد پیشرفته</h1>
          <p class="text-gray-600 dark:text-gray-400 text-lg">کد خود را بنویسید، فایل ایجاد کنید و نتیجه را بلافاصله مشاهده کنید</p>
          <div class="mt-4 flex flex-wrap justify-center gap-2">
            <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg text-sm">🐍 Python</span>
            <span class="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded-lg text-sm">📜 JavaScript</span>
            <span class="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg text-sm">🌐 HTML</span>
            <span class="px-3 py-1 bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 rounded-lg text-sm">🎨 CSS</span>
            <span class="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg text-sm">📋 JSON</span>
          </div>
        </div>
        <AdvancedCodeEditor />
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
import AdvancedCodeEditor from '../components/AdvancedCodeEditor.vue'
</script>

