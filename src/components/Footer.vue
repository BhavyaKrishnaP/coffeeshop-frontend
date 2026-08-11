<script setup>
import { AlarmAlt, Envelope, Location, Phone } from '@boxicons/vue';

</script>
<template>
    <footer class="bg-[#0e0d0df6] py-12 px-6 lg:px-12">
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10">
            <div>
                <h3 class="text-2xl font-bold mb-4 text-yellow-700">Brew Haven Cafe</h3>
                <p class="text-white mb-4">
                    A cozy haven where coffee, comfort, and community come together. Every cup tells a story.
                </p>
                <p class="text-white/70 tracking-wider"><strong class="flex items-center gap-2 mb-1"><AlarmAlt />Open Hours:</strong></p>
                <p class="text-yellow-700">Mon - Fri: 8:00 AM - 9:00 PM</p>
                <p class="text-yellow-700">Sat - Sun: 9:00 AM - 11:00 PM</p>
            </div>
            <div>
                <h3 class="text-xl font-semibold mb-4 text-white tracking-wider">Contact Us</h3>
                <p class="text-white flex items-center gap-1 mb-4"><Location class="text-blue-500"/>Brew Haven Cafe, Main Street, India</p>
                <p class="text-white flex items-center gap-1 mb-4"><Phone class="text-mauve-400"/>0987654321</p>
                <p class="text-white flex items-center gap-1"><Envelope class="text-red-400"/>brewhavencafe@gmail.com</p>
            </div>
            <div>
                <h3 class="text-xl font-semibold mb-4 text-white tracking-wider">Quick Links</h3>
                <ul class="space-y-2 text-yellow-700">
                    <li><a href="/" class="hover:text-white">Home</a></li>
                    <li><a href="/about" class="hover:text-white">About</a></li>
                    <li><a href="/menu" class="hover:text-white">Menu</a></li>
                    <li><a href="/gallery" class="hover:text-white">Gallery</a></li>
                    <li><a href="/services" class="hover:text-white">Services</a></li>
                    <li><a href="/contact" class="hover:text-white">Contact</a></li>
                </ul>
            </div>
            <div>
                <h3 class="text-xl font-semibold mb-4 text-white tracking-wider">Follow Us</h3>
                <div class="space-x-4 flex text-white">
                    <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-blue-700">
                        <i class="fa-brands fa-facebook-f"></i>
                    </a>
                    <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-red-600">
                        <i class="fa-brands fa-youtube"></i>
                    </a>
                    <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-green-600">
                        <i class="fa-brands fa-whatsapp"></i>
                    </a>
                    <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-purple-600">
                        <i class="fa-brands fa-instagram"></i>
                    </a>
                </div>
            </div>
        </div>
        <div class="border-t border-white/20 mt-10 pt-6 text-center text-gray-400 text-sm">© 2026 Brew Haven Cafe. All rights reserved.</div>
    </footer>
</template>
<style></style>