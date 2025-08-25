import { defineStore } from "pinia";

export const useBookingStore = defineStore("booking", {
  state: () => ({
    from: "",
    to: "",
    departure: "",
    return: "",
  }),
  actions: {
    setBooking(data) {
      this.from = data.from;
      this.to = data.to;
      this.departure = data.departure;
      this.return = data.return;
    },
  },
});
