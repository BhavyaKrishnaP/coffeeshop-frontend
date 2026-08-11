<script setup>
import { onMounted } from 'vue';
import Aos from 'aos';

onMounted(() => {
  Aos.refresh();
});
 
const letters = ['B','R','E','W','','H','A','V','E','N']
</script>

<template>
  <section id="gallery" class="bg-linear-to-br from-[#3b0b01] via-[#412921] to-[#2f1107] py-20">
    <div class="max-w-7xl mx-auto px-6 lg:px-12">
      <!-- Section Heading -->
      <div class="text-center mb-16">
        <p class="uppercase tracking-[4px] text-white/50 font-semibold">Our Coffee Moments</p>
        <h3 class="text-4xl lg:text-6xl font-bold text-amber-200 mt-4">Every Cup Has A Story</h3>
      </div>

      <!-- Status Cards -->
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-20 text-white text-center">
        <div data-aos="fade-up" data-aos-delay="200" class="border p-8 rounded-3xl relative overflow-hidden">
          <div class="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-white border-8 border-yellow-500"></div>
          <h2 class="text-5xl font-extrabold mb-2 mt-7">10+</h2>
          <p class="text-lg tracking-widest">Years of Experience</p>
        </div>
        <div data-aos="fade-up" data-aos-delay="200" class="border p-8 rounded-3xl relative overflow-hidden">
          <div class="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-white border-8 border-yellow-500"></div>
          <h2 class="text-5xl font-extrabold mb-2 mt-7">25+</h2>
          <p class="text-lg tracking-widest">Coffee Varieties</p>
        </div>
        <div data-aos="fade-up" data-aos-delay="200" class="border p-8 rounded-3xl relative overflow-hidden">
          <div class="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-white border-8 border-yellow-500"></div>
          <h2 class="text-5xl font-extrabold mb-2 mt-7">1500+</h2>
          <p class="text-lg tracking-widest">Happy Customers</p>
        </div>
        <div data-aos="fade-up" data-aos-delay="200" class="border p-8 rounded-3xl relative overflow-hidden">
          <div class="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-white border-8 border-yellow-500"></div>
          <h2 class="text-5xl font-extrabold mb-2 mt-7">4.5 ★</h2>
          <p class="text-lg tracking-widest">Customer Rating</p>
        </div>
      </div>
    </div>

    <!-- Gallery Grid -->
    <div class="max-w-7xl mx-auto px-6 lg:px-12">
      <div class="grid md:grid-cols-2 lg:grid-cols-4 grid-cols-1 gap-6">
        <div class="flex flex-col justify-center text-white p-10">
          <h3 class="text-5xl font-bold text-yellow-500 tracking-[3px]">Our Gallery</h3>
        </div>

        <!-- Images -->
        <div class="galleryCard"><img src="/src/assets/images/cafe1.jpg" /></div>
        <div class="galleryCard lg:row-span-2"><img src="/src/assets/images/cafe2.jpg" /></div>
        <div class="galleryCard"><img src="/src/assets/images/cafe3.jpg" /></div>
        <div class="galleryCard"><img src="/src/assets/images/cafe4.jpg" /></div>
        <div class="galleryCard"><img src="/src/assets/images/cafe5.jpg" /></div>
        <div class="galleryCard"><img src="/src/assets/images/cafe6.jpg" /></div>
        <div class="galleryCard lg:row-span-2"><img src="/src/assets/images/cafe7.jpg" /></div>
        <div class="galleryCard lg:col-span-2"><img src="/src/assets/images/cafe8.jpg" /></div>

        <div class="mt-10 flex justify-center">
            <h2 id="cafeHead" class="flex flex-row lg:flex-col space-y-2 text-4xl font-semibold bg-linear-to-b from-yellow-500 to-white bg-clip-text text-transparent tracking-widest">
                <span v-for="(letter, index) in letters" :key="index" class="opacity-0 animate-fade-in" :style="{animationDelay: `${index * 0.2}`}">{{ letter }}</span>
            </h2>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
h3 {
  font-family: "Playfair Display", serif;
}

#cafeHead{
    font-family: 'Times New Roman', Times, serif;
}

.galleryCard {
  overflow: hidden;
  border-radius: 20px;
  cursor: pointer;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}

.galleryCard img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.galleryCard:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
}

.galleryCard:hover img {
  transform: scale(1.08);
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to{
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fade-in{
    animation: fadeIn 0.6s forwards;
}

</style>
