import { create } from "zustand";

export type BookingStep = "service" | "stylist" | "datetime" | "confirm";

type BookingState = {
  selectedServiceId: string | null;
  selectedStylistId: string | null;
  selectedDate: string | null;
  selectedTime: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes: string;
  step: BookingStep;
  setService: (id: string | null) => void;
  setStylist: (id: string | null) => void;
  setDate: (date: string | null) => void;
  setTime: (time: string | null) => void;
  setCustomer: (data: { name: string; email: string; phone: string }) => void;
  setNotes: (notes: string) => void;
  setStep: (step: BookingStep) => void;
  reset: () => void;
};

export const useBookingStore = create<BookingState>((set) => ({
  selectedServiceId: null,
  selectedStylistId: null,
  selectedDate: null,
  selectedTime: null,
  customerName: "",
  customerEmail: "",
  customerPhone: "",
  notes: "",
  step: "service",
  setService: (id) => set({ selectedServiceId: id }),
  setStylist: (id) => set({ selectedStylistId: id }),
  setDate: (date) => set({ selectedDate: date }),
  setTime: (time) => set({ selectedTime: time }),
  setCustomer: (data) =>
    set({
      customerName: data.name,
      customerEmail: data.email,
      customerPhone: data.phone,
    }),
  setNotes: (notes) => set({ notes }),
  setStep: (step) => set({ step }),
  reset: () =>
    set({
      selectedServiceId: null,
      selectedStylistId: null,
      selectedDate: null,
      selectedTime: null,
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      notes: "",
      step: "service",
    }),
}));
