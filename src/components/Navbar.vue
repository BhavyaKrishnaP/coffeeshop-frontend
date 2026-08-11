<template>
  <nav class="fixed top-0 left-0 w-full z-50 bg-yellow-950/5 backdrop-blur-md text-white">
    <div class="max-w-7xl h-20 px-5 lg:px-6 mx-auto flex items-center justify-between">
        <a href="#home" class="flex items-center justify-center gap-3">
            <img src="https://png.pngtree.com/png-vector/20240722/ourmid/pngtree-minimalist-coffee-cup-logo-graphic-png-image_13184069.png" class="lg:w-14 lg:h-14 w-12 h-12">
            <h1 id="navTitle" class="lg:text-3xl text-2xl font-bold text-center bg-linear-to-r from-yellow-700 to-gray-100 bg-clip-text text-transparent p-2">
                Brew Haven Cafe
            </h1>
        </a>
        <ul class="hidden lg:flex items-center gap-10 text-[15px] font-medium">
            <li v-for="link in navLinks" :key="link.id">
                <a :href="link.id" class="relative pb-1 transition duration-300 after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-yellow-900 after:transition-all after:duration-300 hover:after:w-full">{{link.name}}</a>
            </li>
        </ul>
        
        <!-- Mobile menu button -->
         <button @click="toggleMenu" class="lg:hidden text-3xl text-yellow-500">
            <i :class="menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'"></i>
         </button>
    </div>
    <!-- mobile menu -->
     <transition enter-active-class="transition-all duration-300" enter-from-class="opacity-0 -translate-y-5" enter-to-class="opacity-100 translate-y-0" leave-active-class="transition-all duration-300" leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-5">
        <div v-if="menuOpen" class="lg:hidden bg-yellow-950/25 backdrop-blur-md">
            <ul class="flex flex-col items-center py-8 gap-6">
                <li v-for="link in navLinks" :key="link.id">
                    <a :href="link.id" @click="closeMenu" class="text-lg font-medium">{{link.name}}</a>
                </li>
            </ul>
        </div>
     </transition>
  </nav>
</template>

<script setup>
 import { ref } from 'vue';

 const menuOpen = ref(false)
 const toggleMenu = () =>{
    menuOpen.value = !menuOpen.value
 }
 const closeMenu = () =>{
    menuOpen.value = false
 }
 const navLinks = [
    {
        name: 'Home',
        id: '#home'
    },
    {
        name: 'About',
        id: '#about'
    },
    {
        name: 'Menu',
        id: '#menu'
    },
    {
        name: 'Gallery',
        id: '#gallery'
    },   
    {
        name: 'Services',
        id: '#services'
    },
    {
        name: 'Contact',
        id: '#contact'
    }
 ]
</script>

<style scoped>

#navTitle{
    font-family: "Dancing Script", cursive;
}


</style>
