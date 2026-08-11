<script setup>
 import {ChefHat, CoffeeBeans, CupHot, HeartCircle, Store, Wifi} from '@boxicons/vue';
 import { onMounted } from 'vue';
 import Aos from 'aos';

 onMounted(()=>{
    Aos.refresh()
 })
</script>

<template>
    <section id="about" class="min-h-screen bg-yellow-950 pt-28">
        <div class="min-h-screen max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 grid-cols-1 gap-6 items-center">
            <div>
                <img src="/src/assets/images/aboutimg.png" class="h-full w-full">
            </div>
            <div class="flex flex-col items-center justify-center py-10">
               <h1 id="about" class="text-4xl lg:text-5xl font-bold tracking-[3px] text-amber-100 mb-2">Our Story</h1>
               <p class="text-sm text-yellow-500 lg:tracking-[8px] tracking-normal">Brewing Happiness, One Cup at a Time</p>
               <div class="mt-10 max-w-4xl mx-auto px-6 text-white">
                   <p class="mb-4 text-lg leading-relaxed font-serif">
                    At Brew Haven Cafe, our journey began with a simple vision: to make coffee more than a drink—it's an experience that brings people together. What started as a dream has grown into a welcoming space where every sip tells a story.
                   </p>
                   <p class="mb-4 text-lg leading-relaxed font-serif">
                    We believe a café should be a haven, a retreat from the rush of daily life. That's why Brew Haven was created not just to serve coffee, but to spark conversations, nurture connections, and inspire calm.
                   </p>
                   <p class="mb-4 text-lg leading-relaxed font-serif">
                    Our passion lies in carefully sourcing and roasting beans to highlight their unique flavors, crafting each cup with love. But beyond coffee, Brew Haven is about community—friends catching up, students finding inspiration, and travelers discovering comfort.
                   </p>
                   <p class="mb-4 text-lg leading-relaxed font-serif">
                    The name “Brew Haven” reflects our philosophy: a sanctuary where great coffee meets heartfelt hospitality. Whether you're here for quiet reflection, lively chats, or a sweet treat with your latte, we want every visit to feel special.
                   </p>
                   <p class="mb-4 text-lg leading-relaxed font-serif">
                    Our story continues, one cup at a time. Step inside, take a seat, and let Brew Haven Cafe be your haven—a place where coffee, comfort, and community come together.
                   </p>
               </div>
            </div>
        </div>
    </section>
   
    <section class="min-h-screen bg-white py-12">
        <div class="max-w-5xl mx-auto text-center text-yellow-900">
            <p class="uppercase tracking-[6px] text-yellow-600 font-semibold">Why Choose Us?</p>
            <h2 id="about" class="text-4xl lg:text-5xl font-bold text-yellow-950 mt-3">Crafted With Passion, Served With Perfection</h2>
            <p class="max-w-3xl mx-auto mt-6 text-gray-600 leading-8 p-3 font-mono">
                Experience premium coffee, warm hospitality, and a relaxing atmosphere designed to make every visit memorable. At <span class="text-yellow-900">Brew Haven Cafe</span>, our journey began with a vision: to make coffee more than a drink—it's an experience that brings people together. What started as a dream has grown into a welcoming space where every sip tells a story.
            </p>           
        </div>
        <div class="max-w-7xl mx-auto px-6 lg:px-12 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- card -->
            <div data-aos="fade-up" data-aos-delay="200" class="group bg-linear-to-br from-[#36231f] via-[#340b01f0] to-[#7a4a01] rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden relative">
                <!-- glow -->
                 <div class="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-yellow-400/70 group-hover:bg-yellow-400/20 transition-all duration-500"></div>
                 <!-- icon -->
                  <div class="w-18 h-18 rounded-full bg-yellow-500 flex justify-center items-center text-yellow-950 text-5xl">
                    <CoffeeBeans size="38"/>
                  </div>
                  <h3 class="text-2xl font-bold text-white mt-7">Freshly Roasted Beans</h3>
                  <p class="text-sm text-amber-500 leading-8 mt-5">Every cup is brewed using carefully selected premium beans, roasted daily to preserve their rich aroma and exceptional flavor.</p>
            </div>
            <!-- card -->
            <div data-aos="fade-up" data-aos-delay="200" class="group bg-linear-to-br from-[#36231f] via-[#340b01f0] to-[#7a4a01] rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden relative">
                <!-- glow -->
                 <div class="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-yellow-400/70 group-hover:bg-yellow-400/20 transition-all duration-500"></div>
                 <!-- icon -->
                  <div class="w-18 h-18 rounded-full bg-yellow-500 flex justify-center items-center text-yellow-950 text-5xl">
                    <ChefHat size="38"/>
                  </div>
                  <h3 class="text-2xl font-bold text-white mt-7">Skilled Baristas</h3>
                  <p class="text-sm text-amber-500 leading-8 mt-5">Our experienced baristas craft every beverage with precision, creativity, and genuine passion.</p>
            </div>
            <!-- card -->
            <div data-aos="fade-up" data-aos-delay="200" class="group bg-linear-to-br from-[#36231f] via-[#340b01f0] to-[#7a4a01] rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden relative">
                <!-- glow -->
                 <div class="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-yellow-400/70 group-hover:bg-yellow-400/20 transition-all duration-500"></div>
                 <!-- icon -->
                  <div class="w-18 h-18 rounded-full bg-yellow-500 flex justify-center items-center text-yellow-950 text-5xl">
                    <CupHot size="38"/>
                  </div>
                  <h3 class="text-2xl font-bold text-white mt-7">100% Quality Ingredients</h3>
                  <p class="text-sm text-amber-500 leading-8 mt-5">We use fresh milk, natural ingredients, and premium coffee to deliver authentic taste in every sip.</p>
            </div>
            <!-- card -->
            <div data-aos="fade-up" data-aos-delay="200" class="group bg-linear-to-br from-[#36231f] via-[#340b01f0] to-[#7a4a01] rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden relative">
                <!-- glow -->
                 <div class="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-yellow-400/70 group-hover:bg-yellow-400/20 transition-all duration-500"></div>
                 <!-- icon -->
                  <div class="w-18 h-18 rounded-full bg-yellow-500 flex justify-center items-center text-yellow-950 text-5xl">
                    <Store class="38"/>
                  </div>
                  <h3 class="text-2xl font-bold text-white mt-7">Cozy Atmosphere</h3>
                  <p class="text-sm text-amber-500 leading-8 mt-5">A warm, stylish space perfect for work, conversations, or simply enjoying peaceful moments.</p>
            </div>
            <!-- card -->
            <div data-aos="fade-up" data-aos-delay="200" class="group bg-linear-to-br from-[#36231f] via-[#340b01f0] to-[#7a4a01] rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden relative">
                <!-- glow -->
                 <div class="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-yellow-400/70 group-hover:bg-yellow-400/20 transition-all duration-500"></div>
                 <!-- icon -->
                  <div class="w-18 h-18 rounded-full bg-yellow-500 flex justify-center items-center text-yellow-950 text-5xl">
                    <Wifi size="38"/>
                  </div>
                  <h3 class="text-2xl font-bold text-white mt-7">Free Wi-Fi & Workspace</h3>
                  <p class="text-sm text-amber-500 leading-8 mt-5">Stay connected while enjoying your favorite coffee in a comfortable environment.</p>
            </div>
            <!-- card -->
            <div data-aos="fade-up" data-aos-delay="200" class="group bg-linear-to-br from-[#36231f] via-[#340b01f0] to-[#7a4a01] rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden relative">
                <!-- glow -->
                 <div class="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-yellow-400/70 group-hover:bg-yellow-400/20 transition-all duration-500"></div>
                 <!-- icon -->
                  <div class="w-18 h-18 rounded-full bg-yellow-500 flex justify-center items-center text-yellow-950 text-5xl">
                    <HeartCircle size="38"/>
                  </div>
                  <h3 class="text-2xl font-bold text-white mt-7">Exceptional Hospitality</h3>
                  <p class="text-sm text-amber-500 leading-8 mt-5">Friendly smiles, personalized service, and attention to every detail make each visit special.</p>
            </div>
        </div>
    </section>

</template>
<style scoped> 
 #about{
    font-family: 'Times New Roman', Times, serif;
 }
</style>