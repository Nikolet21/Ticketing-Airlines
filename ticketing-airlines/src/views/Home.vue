<template>
  <div class="pt-24">
    <section
      class="h-[80vh] flex flex-col justify-center items-center text-center bg-cover bg-center"
      style="background-image: url('https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1600&q=80');"
    >
      <div class="bg-black bg-opacity-40 p-10 rounded-2xl">
        <h2 class="text-5xl font-bold text-white mb-4">
          Fly the World with Comfort
        </h2>
        <p class="text-lg text-gray-200 mb-6">
          Discover amazing destinations at the best prices.
        </p>
        <RouterLink
          to="/booking"
          class="px-8 py-3 bg-sky-600 text-white font-semibold rounded-xl shadow hover:bg-sky-700"
        >
          Book a Flight
        </RouterLink>
      </div>
    </section>
  </div>
</template>
