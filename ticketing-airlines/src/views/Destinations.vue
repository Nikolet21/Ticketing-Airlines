<template>
  <div class="pt-24 px-10">
    <h3 class="text-3xl font-bold text-center mb-10">Popular Destinations</h3>
    <div class="grid md:grid-cols-3 gap-8">
      <div
        v-for="dest in destinations"
        :key="dest.id"
        class="bg-white rounded-2xl shadow hover:shadow-lg transition"
      >
        <img :src="dest.image" :alt="dest.name" class="rounded-t-2xl h-56 w-full object-cover" />
        <div class="p-5">
          <h4 class="text-xl font-semibold">{{ dest.name }}</h4>
          <p class="text-gray-600 mt-2">{{ dest.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const destinations = [
  {
    id: 1,
    name: "Tokyo, Japan",
    description: "Experience the perfect blend of tradition and technology.",
    image:
      "https://images.unsplash.com/photo-1549693578-d683be217e58?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Paris, France",
    description: "The city of lights, romance, and culture.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "New York, USA",
    description: "Discover the city that never sleeps.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
  },
];
</script>
