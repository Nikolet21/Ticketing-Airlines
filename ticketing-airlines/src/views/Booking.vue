<template>
  <div class="pt-24 px-10">
    <h3 class="text-3xl font-bold text-center mb-10">Book Your Flight</h3>
    <form @submit.prevent="bookFlight" class="max-w-3xl mx-auto bg-gray-50 p-8 rounded-2xl shadow-md space-y-6">
      <div class="grid md:grid-cols-2 gap-6">
        <div>
          <label class="block text-gray-700 font-medium">From</label>
          <input v-model="from" type="text" placeholder="Departure City" class="w-full mt-2 px-4 py-2 border rounded-xl" />
        </div>
        <div>
          <label class="block text-gray-700 font-medium">To</label>
          <input v-model="to" type="text" placeholder="Destination City" class="w-full mt-2 px-4 py-2 border rounded-xl" />
        </div>
      </div>
      <div class="grid md:grid-cols-2 gap-6"> 
        <div>
          <label class="block text-gray-700 font-medium">Departure</label>
          <input v-model="departure" type="date" class="w-full mt-2 px-4 py-2 border rounded-xl" />
        </div>
        <div>
          <label class="block text-gray-700 font-medium">Return</label>
          <input v-model="returnDate" type="date" class="w-full mt-2 px-4 py-2 border rounded-xl" />
        </div>
      </div>
      <button
        type="submit"
        class="w-full py-3 bg-sky-600 text-white font-semibold rounded-xl shadow hover:bg-sky-700"
      >
        Search Flights
      </button>
    </form>

    <div v-if="bookingStore.from" class="mt-10 max-w-2xl mx-auto text-center bg-green-50 p-6 rounded-xl shadow">
      <h4 class="text-xl font-bold text-green-700">Booking Confirmed!</h4>
      <p class="text-gray-700 mt-2">
        {{ bookingStore.from }} → {{ bookingStore.to }} <br />
        Departure: {{ bookingStore.departure }} | Return: {{ bookingStore.return }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import {useBookingStore} from  "../store/booking"

const bookingStore = useBookingStore();

const from = ref("");
const to = ref("");
const departure = ref("");
const returnDate = ref("");

const bookFlight = () => {
  bookingStore.setBooking({
    from: from.value,
    to: to.value,
    departure: departure.value,
    return: returnDate.value,
  });
};
</script>
