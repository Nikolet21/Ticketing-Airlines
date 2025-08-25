<template>
  <header class="flex items-center justify-between px-10 py-6 bg-white shadow-md fixed w-full top-0 z-50">
    <h1 class="text-2xl font-bold text-sky-600">SkyWings Airlines</h1>
    <nav class="space-x-6 text-gray-700 font-medium">
      <RouterLink to="/" class="hover:text-sky-600">Home</RouterLink>
      <RouterLink to="/destinations" class="hover:text-sky-600">Destinations</RouterLink>
      <RouterLink to="/booking" class="hover:text-sky-600">Book Now</RouterLink>
      <RouterLink to="/contact" class="hover:text-sky-600">Contact</RouterLink>
    </nav>
    <button class="px-5 py-2 bg-sky-600 text-white rounded-xl shadow hover:bg-sky-700">
      Sign In
    </button>
  </header>
</template>
