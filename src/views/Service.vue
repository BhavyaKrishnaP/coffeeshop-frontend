<script setup>
 import { onMounted } from 'vue';
 import Aos from 'aos';

 onMounted(()=>{
    Aos.refresh()
 })

 const services = [
    {
        number: '01',
        title: 'Signature Coffee',
        description: 'Enjoy carefully crafted espresso, cappuccino, latte and signature coffee creations made from quality roasted beans.'
    },
    {
        number: '02',
        title: 'Dine-In Experience',
        description: 'Relax, connect, and enjoy freshly crafted coffee in our warm and welcoming cafe atmosphere.'
    },
    {
        number: '03',
        title: 'Relax & Connect',
        description: 'A warm and peaceful café environment where you can meet friends, enjoy conversations, work quietly or simply unwind.'
    },
    {
        number: '04',
        title: 'Workspace & Wi-Fi',
        description: 'Find your quiet corner, connect to Wi-Fi, and turn your coffee break into a productive moment.'
    }
 ]
</script>

<template>
    <section id="services" class=" overflow-hidden bg-[#f4e2ca] py-24 lg:py-32">
        <div class="max-w-3xl mx-auto text-center">
            <div class="flex items-center justify-center mb-5 gap-4">
                <span class="h-px w-14 bg-yellow-900"></span>
                <i class="fa-solid fa-heart text-yellow-700"></i>
                <span class="h-px w-14 bg-yellow-900"></span>
            </div>
            <p id="word" class="mt-3 text-lg font-semibold tracking-[3px] uppercase text-yellow-900">What We Offer</p>
            <h1 class="mt-6 font-bold text-5xl lg:text-6xl text-yellow-900/60">More Than Just Coffee</h1>
        </div>
       
        <div class="mt-16 grid grid-cols-1 lg:grid-cols-4 gap-4 max-w-7xl mx-auto px-6">
            <div v-for="(service, index) in services" :key="service.title" class="group relative">
                <div data-aos="fade-up" data-aos-delay="200" class="flex flex-col relative overflow-hidden rounded-xl bg-white border border-yellow-900 transition-all duration-500 p-6">
                    <span class="text-5xl font-bold text-gray-300 absolute right-6 transition-all duration-500 group-hover:text-yellow-900/40">0{{ index + 1 }}</span>

                    <div class="relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-xl bg-yellow-800/30 transition-all duration-500 text-white group-hover:text-yellow-900 cursor-pointer">
                        <i class="fa-solid fa-heart"></i>
                    </div>
                    <div class="z-10 mt-8 relative">
                        <h3 class="text-xl text-yellow-900/90 font-bold">{{ service.title }}</h3>
                        <p class="mt-4 text-sm leading-7 text-yellow-800">{{ service.description }}</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="mt-28">
            <div class="text-center">
                <p class="text-xs font-bold uppercase tracking-[4px] text-yellow-800">Our Purpose</p>
                <h2 id="word" class="mt-4 text-4xl font-bold lg:text-5xl text-yellow-900/60">What We Believe</h2>
            </div>
            <div class="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-6 px-6">
                <div class="group relative overflow-hidden rounded-4xl bg-yellow-900 p-8 lg:p-10 transition-all duration-500 hover:-translate-y-2">
                    <i class="fa-solid fa-eye absolute -right-8 -top-8 text-[180px] text-[#3b2116]/30 transition-transform duration-700 group-hover:scale-95"></i>

                    <div class="relative z-10">
                        <div class="flex items-center justify-center rounded-full bg-yellow-500/30 h-14 w-14 text-yellow-500 text-xl group-hover:text-white">
                            <i class="fa-solid fa-eye"></i>
                        </div>
                        <p class="mt-6 text-sm font-bold uppercase tracking-[5px] text-white">Our Vision</p>
                        <h2 id="word" class="mt-4 font-bold leading-tight text-[#ebb5a0] lg:text-4xl">A Place Where <br> Coffee Brings People Together</h2>
                        <p class="mt-6 text-sm leading-8 lg:text-base text-[#dad4d1]">To create a welcoming coffee destination where exceptional coffee, meaningful connections and memorable experiences come together.</p>
                    </div>
                </div>

                <div class="group relative overflow-hidden rounded-4xl bg-yellow-600 p-8 lg:p-10 transition-all duration-500 hover:-translate-y-2">
                    <i class="fa-solid fa-bullseye absolute -right-8 -top-8 text-[180px] text-[#efa512] transition-transform duration-700 group-hover:scale-95"></i>

                    <div class="relative z-10">
                        <div class="flex items-center justify-center rounded-full bg-yellow-900/20 h-14 w-14 text-yellow-900 text-xl group-hover:text-white">
                            <i class="fa-solid fa-bullseye"></i>
                        </div>
                        <p class="mt-6 text-sm font-bold uppercase tracking-[5px] text-white">Our Mission</p>
                        <h2 id="word" class="mt-4 font-bold leading-tight text-[#4b2617] lg:text-4xl">A Place Where <br> Coffee Brings People Together</h2>
                        <p class="mt-6 text-sm leading-8 lg:text-base text-[#5c4337]">To create a welcoming coffee destination where exceptional coffee, meaningful connections and memorable experiences come together.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
 #word{
    font-family: 'Playfair Display', serif;
 }
</style>