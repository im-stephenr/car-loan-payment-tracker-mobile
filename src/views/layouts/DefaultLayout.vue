<script setup>
import Navbar from "../components/Navbar.vue";
import Sidebar from "../components/Sidebar.vue";
import { ref } from "vue";

const isMenuOpen = ref(false);

const toggleMenu = () => {
  if (!isMenuOpen.value) {
    isMenuOpen.value = true;
    // Remove overflow to html to prevent scrolling when sidebar is open
    document.querySelector("html").style.overflow = "hidden";
  } else {
    isMenuOpen.value = false;
    document.querySelector("html").style.overflow = "auto";
  }
};
</script>
<template>
  <Navbar :isMenuOpen="isMenuOpen" :toggleMenu="toggleMenu" />
  <!-- closeMenu emitted from Sidebar component -->
  <Sidebar @closeMenu="isMenuOpen = false" :isMenuOpen="isMenuOpen" />
  <!-- Add this so the main content will be visible to the screen, acts like <SLOT /> -->
  <router-view />
</template>
