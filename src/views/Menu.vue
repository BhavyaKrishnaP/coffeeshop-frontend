<script setup>
 import { FlowerAlt } from '@boxicons/vue'
import { ref, computed } from 'vue'

 const activeCategory = ref('Espresso')

 const categories = [
    {
        name: 'Espresso',
        icon: 'fa-solid fa-mug-hot'
    },
    {
        name: 'Latte',
        icon: 'fa-solid fa-mug-saucer'
    },
    {
        name: 'Cold Coffee',
        icon: 'fa-solid fa-glass-water'
    },
    {
        name: 'Desserts',
        icon: 'fa-solid fa-cookie-bite'
    }
 ]

 const menuItems = [
    {
        name: 'Classic Espresso',
        description: 'Rich, bold and beautifully balanced with a deep roasted aroma.',
        price: '₹120',
        category: 'Espresso',
        icon: 'fa-solid fa-mug-hot',
        tag: 'Classic'
    },
    {
        name: 'Double Espresso',
        description: 'A stronger double shot for those who love their coffee intense.',
        price: '₹150',
        category: 'Espresso',
        icon: 'fa-solid fa-mug-hot',
        tag: 'Strong'
    },
    {
        name: 'Macchiato',
        description: 'A bold espresso topped with a delicate layer of frothy milk for a smooth finish.',
        price: '₹140',
        category: 'Espresso',
        icon: 'fa-solid fa-mug-hot',
        tag: 'Smooth'
    },
    {
        name: 'Cappuccino',
        description: 'Velvety espresso topped with silky steamed milk and rich foam.',
        price: '₹120',
        category: 'Latte',
        icon: 'fa-solid fa-mug-saucer',
        tag: 'Popular'
    },
    {
        name: 'Caramel Latte',
        description: 'Smooth espresso blended with creamy milk and golden caramel.',
        price: '₹190',
        category: 'Latte',
        icon: 'fa-solid fa-mug-saucer',
        tag: 'Favourite'
    },
    {
        name: 'Vanila Latte',
        description: 'Aromatic vanilla meets freshly brewed espresso and steamed milk.',
        price: '₹180',
        category: 'Latte',
        icon: 'fa-solid fa-mug-saucer',
        tag: 'Smooth'
    },
    {
        name: 'Mocha Delight',
        description: 'A luxurious combination of espresso, chocolate and creamy milk.',
        price: '₹200',
        category: 'Latte',
        icon: 'fa-solid fa-mug-saucer',
        tag: 'Signature'
    },
    {
        name: 'Iced Americano',
        description: 'Bold espresso chilled over ice for a refreshing coffee experience.',
        price: '₹150',
        category: 'Cold Coffee',
        icon: 'fa-solid fa-glass-water',
        tag: 'Refreshing'
    },
    {
        name: 'Cold Caramel Brew',
        description: 'Cold brewed coffee finished with creamy caramel and ice.',
        price: '₹210',
        category: 'Cold Coffee',
        icon: 'fa-solid fa-glass-water',
        tag: 'Trending'
    },
    {
        name: 'Iced Mocha',
        description: 'Chilled espresso, chocolate and milk topped with delicate foam.',
        price: '₹220',
        category: 'Cold Coffee',
        icon: 'fa-solid fa-glass-water',
        tag: 'Special'
    },
    {
        name: 'Chocolate Brownie',
        description: 'Warm, rich chocolate brownie with a soft and fudgy centre.',
        price: '₹110',
        category: 'Desserts',
        icon: 'fa-solid fa-cookie-bite',
        tag: 'Sweet'
    },
    {
        name: 'Classic Cheesecake',
        description: 'Creamy cheesecake with a delicate biscuit base and vanilla notes.',
        price: '₹190',
        category: 'Desserts',
        icon: 'fa-solid fa-cookie-bite',
        tag: 'Classic'
    },
    {
        name: 'Tiramisu',
        description: 'Layers of mascarpone, espresso and cocoa for the perfect finish.',
        price: '₹230',
        category: 'Desserts',
        icon: 'fa-solid fa-cookie-bite',
        tag: 'Premium'
    }
 ]

 const filteredItems = computed(()=>{
    return menuItems.filter(item=> item.category === activeCategory.value)
 })
</script>

<template>
    <section id="menu" class="relative overflow-hidden bg-[#eee2d0] py-24">
       <div class="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-yellow-900 blur-3xl"></div> 
       <div class="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-yellow-900 blur-3xl"></div>

       <div class="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <div class="mx-auto max-w-3xl text-center">
            <div class="mb-5 flex items-center justify-center gap-4">
                <span class="h-px w-18 bg-yellow-800/40"></span>
                <i class="fa-solid fa-mug-hot text-2xl lg:text-yellow-800 text-amber-100"></i>
                <span class="h-px w-18 bg-yellow-800/40"></span>
            </div>
            <p class="text-sm uppercase tracking-[7px] font-semibold lg:text-yellow-800 text-amber-100">Crafted With Passion</p>
            
            <h1 class="mt-4 text-5xl font-bold lg:text-6xl text-[#45271a]" style="font-family: 'Playfair Display', serif;">Our Coffee Menu</h1>

            <p class="mt-6 text-sm leading-8 mx-auto text-yellow-800 max-w-2xl lg:text-base">From bold espresso classics to creamy signature lattes,every cup at Brew Haven Cafe is carefully crafted to make your coffee moment extraordinary.</p>
        </div>

        <!-- buttons -->
         <div class="mt-12 flex flex-col lg:flex-row items-center justify-center gap-3">
            <button v-for="category in categories" :key="category.name" @click="activeCategory = category.name" :class="activeCategory === category.name ? 'bg-[#4a281b] text-yellow-100 shadow-lg' : 'bg-white text-[#5a3a2b] hover:bg-[#eadbc9]'" class="group flex items-center gap-2 rounded-full border border-[#d9c7b4] px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1">
                <i :class="category.icon" class="text-sm transition-transform duration-300 group-hover:scale-110"></i>
                {{ category.name }}
            </button>
         </div>

         <div class="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div class="group relative min-h-130 overflow-hidden rounded-4xl bg-[#4c261e] p-8 text-white shadow-2xl transition-all duration-500 hover:-translate-y-3 shadow-yellow-950 lg:col-span-1">
                <div class="absolute -right-20 -top-20 h-52 w-52 rounded-full border-38 border-yellow-900/60 transition-transform duration-700 group-hover:scale-125 bg-yellow-500/20"></div>
                <div class="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-yellow-700/80 blur-2xl border-20 border-amber-300"></div>
                <div class="relative z-10 flex h-full flex-col">
                    <div class="flex h-26 w-26 items-center justify-center">
                        <img src="https://png.pngtree.com/png-vector/20240722/ourmid/pngtree-minimalist-coffee-cup-logo-graphic-png-image_13184069.png">                       
                    </div>
                    <p class="mt-10 text-sm font-semibold uppercase tracking-[6px]">Brew Haven Cafe</p>
                    <h2 class="mt-4 text-3xl leading-tight font-bold  text-transparent bg-clip-text bg-linear-to-r from-white to-yellow-500" style="font-family: 'Playfair Display',serif;">
                        The Perfect Coffee Moment With Us
                    </h2>
                    <ul class="mt-8 space-y-3 mx-auto text-white font-serif text-lg">
                        <li>⭐ Carefully selected beans.</li>
                        <li>⭐ Expertly roasted.</li>
                        <li>⭐ Beautifully brewed.</li>
                    </ul>
                    <div class="mx-auto pt-10">
                        <div class="flex items-center gap-3 text-white font-bold">
                            <span class="h-px w-10 bg-white"></span>
                            <span class="text-xs uppercase lg:tracking-[3px] tracking-normal">Our Menu</span>
                            <span class="h-px w-10 bg-white"></span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- menu cards -->
             <div class="grid grid-cols-1 sm:grid-cols-2 lg:col-span-2 gap-6">
                <div v-for="item in filteredItems" :key="item.name" class="group relative overflow-hidden rounded-3xl bg-white border border-amber-900 p-6 transition-all duration-500 hover:-translate-y-3">
                    <div class="absolute -right-10 -top-10 h-28 w-28 rounded-4xl bg-yellow-500/50 blur-xl transition-all duration-500 group-hover:scale-150"></div>
                    <div class="relative z-10">
                        <div class="flex items-start justify-between gap-4">
                            <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#f4e4d0] text-xl text-[#60402f] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#4a281b] group-hover:text-yellow-400">
                                <i :class="item.icon"></i>
                            </div>
                            <span class="bg-yellow-700/20 rounded-full px-5 py-1 text-[10px] font-bold text-yellow-800 uppercase tracking-wider">{{ item.tag }}</span>
                        </div>
                        <h3 class="mt-6 text-xl font-bold text-[#553121]">{{ item.name }}</h3>
                        <p class="mt-3 text-sm leading-6 text-[#806a5c] min-h-18">{{ item.description }}</p>

                        <!-- divider -->
                         <div class="my-5 flex items-center gap-3">
                            <span class="h-px flex-1 bg-[#e4d7c9]"></span>
                            <FlowerAlt class="text-yellow-800" />
                            <span class="h-px flex-1 bg-[#e4d7c9]"></span>
                         </div>

                         <div class="flex items-center justify-between">
                            <span class="text-xs font-semibold uppercase tracking-[2px] text-[#a08776]">{{ item.category }}</span>
                            <span class="text-2xl font-bold text-yellow-700">{{ item.price }}</span>
                         </div>
                    </div>
                </div>
             </div>
         </div>
         <div class="mt-16 overflow-hidden text-center px-6 lg:px-12">
            <div class="flex flex-col items-center justify-center gap-5 lg:flex-row">
                <div class="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-700/20 text-green-600">
                    <i class="fa-solid fa-seedling"></i>
                </div>
                <div class="text-center lg:text-left">
                    <h3 class="text-lg font-bold text-yellow-800">Fresh Beans. Beautiful Brews. Every Day.</h3>
                    <p class="mt-2 text-sm text-amber-900">Visit Brew Haven Cafe and discover your perfect cup.</p>
                </div>
                <a href="#contact" class="rounded-full bg-yellow-700/20 px-7 py-3 text-sm font-bold text-yellow-800">Visit Us
                    <i class="fa-solid fa-circle-arrow-right ml-3 text-white text-lg"></i>
                </a>

            </div>
         </div>
       </div>
    </section>
</template>


 