<script setup>
import { Envelope, LocationAlt, Phone } from '@boxicons/vue';
import contactBg from '@/assets/images/cntimg.jpg'
</script>
<template>
  <section id="contact" class="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-6 lg:px-12 pt-28" :style="{backgroundImage: `url(${contactBg})`}">
    <div class="bg-white/5 backdrop-blur-md rounded-2xl mx-auto max-w-3xl shadow-lg shadow-yellow-950 text-center p-10 mb-4">
        
            <img src="https://png.pngtree.com/png-vector/20240722/ourmid/pngtree-minimalist-coffee-cup-logo-graphic-png-image_13184069.png" class="w-24 h-24 mx-auto mb-6">
            <h2 class="text-3xl font-semibold mb-4 text-gray-200 text-center">Contact Us</h2>
            <p class="text-white/80 mb-10">We'd love to hear from you! Whether it's feedback, questions, or just a hello, drop us a message.</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="flex flex-col items-center text-center">
                    <div class="w-16 h-16 rounded-full bg-yellow-500/40 flex justify-center items-center text-white text-4xl mb-4">
                        <LocationAlt />
                    </div>
                    <p class="text-white/70 text-lg">Brew Haven Cafe, Main Street, India</p>
                </div>
                <div class="flex flex-col items-center text-center">
                    <div class="w-16 h-16 rounded-full bg-yellow-500/40 flex justify-center items-center text-white text-4xl mb-4">
                        <Phone />
                    </div>
                    <p class="text-white/70 text-lg">0987654321</p>
                </div>
                <div class="flex flex-col items-center text-center">
                    <div class="w-16 h-16 rounded-full bg-yellow-500/40 flex justify-center items-center text-white text-4xl mb-4">
                        <Envelope />
                    </div>
                    <p class="text-white/70 text-lg">brewhavencafe@gmail.com</p>
                </div>
                </div>       
    </div>   
  </section>
</template>
<style></style>