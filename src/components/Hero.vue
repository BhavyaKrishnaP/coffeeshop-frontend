<script setup>
import heroBg from '@/assets/images/herobg.png'
</script>

<template>
  <section id="home"
    class="min-h-screen bg-cover bg-center bg-no-repeat overflow-hidden relative"
    :style="{ backgroundImage: `url(${heroBg})`}">
    <div class="absolute inset-0 bg-black/55"></div>
    <div class="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 min-h-screen grid lg:grid-cols-2 grid-cols-1 items-center pt-36 lg:pt-24">
      <div>
        <p class="text-amber-100 font-semibold mb-5 tracking-[6px] uppercase">
          Premium Coffee Experience
        </p>
        <h1 id="herohead" class="text-4xl sm:text-5xl lg:text-6xl text-transparent bg-clip-text bg-linear-to-tr from-yellow-100 via-yellow-600 font-bold leading-tight">
          Brew Haven Cafe
        </h1>
        <p class="lg:text-sm text-base text-medium text-gray-300 leading-8 max-w-xl mt-8">
          Discover handcrafted coffee made from freshly roasted beans, served in a cozy atmosphere where every cup tells a story.
        </p>
        <div class="flex items-center gap-8 mt-10">
          <div>
            <h2 class="text-3xl font-bold text-gray-200">
              4.5 <span class="text-yellow-500">★</span>
            </h2>
            <p class="text-gray-500 mt-1">Customer Rating</p>
          </div>
          <div>
            <h2 class="text-3xl font-bold text-gray-200">1000 <span class="text-yellow-500">+</span></h2>
            <p class="text-gray-500 mt-1">Happy Customers</p>
          </div>
        </div>
      </div>

      <div></div>
    </div>
  </section>
</template>

<style scoped>
#herohead {
  font-family: "Rye", serif;
}
</style>
