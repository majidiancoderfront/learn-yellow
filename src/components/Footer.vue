<template>
  <footer class="relative mt-20 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 text-white border-t border-gray-700/50">
    <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1920&h=1080&fit=crop')] opacity-5"></div>
    <div class="container mx-auto px-4 py-16 relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <span class="text-white font-bold text-xl">Y</span>
            </div>
            <h3 class="text-xl font-bold gradient-text bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-blue-400">یادگیری برنامه‌نویسی</h3>
          </div>
          <p class="text-gray-400 leading-relaxed">آموزش برنامه‌نویسی به زبان فارسی با بهترین کیفیت و جدیدترین متدهای آموزشی</p>
        </div>
        <div>
          <h4 class="font-bold mb-6 text-lg flex items-center gap-2">
            <span class="w-1 h-6 bg-gradient-to-b from-primary-500 to-blue-500 rounded-full"></span>
            لینک‌های مفید
          </h4>
          <ul class="space-y-3 text-gray-400">
            <li><router-link to="/courses" class="hover:text-primary-400 transition-colors flex items-center gap-2 group">
              <span class="w-1.5 h-1.5 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
              دوره‌ها
            </router-link></li>
            <li><router-link to="/instructors" class="hover:text-primary-400 transition-colors flex items-center gap-2 group">
              <span class="w-1.5 h-1.5 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
              اساتید
            </router-link></li>
            <li><router-link to="/editor" class="hover:text-primary-400 transition-colors flex items-center gap-2 group">
              <span class="w-1.5 h-1.5 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
              ویرایشگر کد
            </router-link></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold mb-6 text-lg flex items-center gap-2">
            <span class="w-1 h-6 bg-gradient-to-b from-blue-500 to-primary-500 rounded-full"></span>
            پشتیبانی
          </h4>
          <ul class="space-y-3 text-gray-400">
            <li><a href="#" class="hover:text-blue-400 transition-colors flex items-center gap-2 group">
              <span class="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
              تماس با ما
            </a></li>
            <li><a href="#" class="hover:text-blue-400 transition-colors flex items-center gap-2 group">
              <span class="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
              سوالات متداول
            </a></li>
            <li><a href="#" class="hover:text-blue-400 transition-colors flex items-center gap-2 group">
              <span class="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
              بازخورد
            </a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold mb-6 text-lg flex items-center gap-2">
            <span class="w-1 h-6 bg-gradient-to-b from-primary-500 via-blue-500 to-primary-500 rounded-full"></span>
            شبکه‌های اجتماعی
          </h4>
          <div class="flex space-x-4 space-x-reverse gap-4">
            <a href="#" class="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-primary-500/20 hover:from-blue-500/40 hover:to-primary-500/40 rounded-xl flex items-center justify-center border border-blue-500/30 hover:border-blue-500/60 transition-all group">
              <span class="text-xl group-hover:scale-110 transition-transform">📱</span>
            </a>
            <a href="#" class="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-blue-500/20 hover:from-primary-500/40 hover:to-blue-500/40 rounded-xl flex items-center justify-center border border-primary-500/30 hover:border-primary-500/60 transition-all group">
              <span class="text-xl group-hover:scale-110 transition-transform">📷</span>
            </a>
            <a href="#" class="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-primary-500/20 hover:from-blue-500/40 hover:to-primary-500/40 rounded-xl flex items-center justify-center border border-blue-500/30 hover:border-blue-500/60 transition-all group">
              <span class="text-xl group-hover:scale-110 transition-transform">▶️</span>
            </a>
          </div>
        </div>
      </div>
      <div class="border-t border-gray-700/50 mt-12 pt-8 text-center">
        <p class="text-gray-400">
          &copy; ۱۴۰۳ <span class="gradient-text bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-blue-400 font-semibold">یادگیری برنامه‌نویسی</span>. تمامی حقوق محفوظ است.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>
