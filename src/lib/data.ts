export type Service = {
  id: string;
  name: string;
  description: string;
  category: "hair" | "nails" | "skincare" | "makeup" | "spa";
  duration: number;
  price: number;
  image: string;
  popular?: boolean;
};

export type Stylist = {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  rating: number;
  reviews: number;
  image: string;
  experience: number;
};

export type TimeSlot = {
  time: string;
  available: boolean;
};

export type Booking = {
  id: string;
  customerName: string;
  customerEmail: string;
  serviceId: string;
  serviceName: string;
  stylistId: string;
  stylistName: string;
  date: string;
  time: string;
  duration: number;
  price: number;
  status: "confirmed" | "pending" | "completed" | "cancelled";
  createdAt: string;
};

export const services: Service[] = [
  {
    id: "svc-1",
    name: "Signature Hair Cut & Style",
    description: "Personalized cut with consultation, wash, and premium styling finish.",
    category: "hair",
    duration: 60,
    price: 85,
    image: "✂️",
    popular: true,
  },
  {
    id: "svc-2",
    name: "Luxury Color & Highlights",
    description: "Full-color treatment with hand-painted highlights using premium products.",
    category: "hair",
    duration: 150,
    price: 220,
    image: "🎨",
    popular: true,
  },
  {
    id: "svc-3",
    name: "Keratin Smoothing Treatment",
    description: "Frizz-free, silky smooth hair with our advanced keratin therapy.",
    category: "hair",
    duration: 120,
    price: 180,
    image: "💧",
  },
  {
    id: "svc-4",
    name: "Gel Manicure & Art",
    description: "Long-lasting gel manicure with custom nail art design.",
    category: "nails",
    duration: 75,
    price: 65,
    image: "💅",
    popular: true,
  },
  {
    id: "svc-5",
    name: "Luxury Pedicure Spa",
    description: "Relaxing pedicure with exfoliation, massage, and premium polish.",
    category: "nails",
    duration: 60,
    price: 75,
    image: "🦶",
  },
  {
    id: "svc-6",
    name: "Radiant Facial Treatment",
    description: "Deep-cleansing facial with LED therapy and hydrating mask.",
    category: "skincare",
    duration: 90,
    price: 145,
    image: "✨",
    popular: true,
  },
  {
    id: "svc-7",
    name: "Anti-Aging Facial",
    description: "Collagen-boosting treatment targeting fine lines and wrinkles.",
    category: "skincare",
    duration: 90,
    price: 165,
    image: "🌿",
  },
  {
    id: "svc-8",
    name: "Bridal Makeup Package",
    description: "Complete bridal look with trial session and day-of application.",
    category: "makeup",
    duration: 120,
    price: 250,
    image: "👰",
  },
  {
    id: "svc-9",
    name: "Evening Glam Makeup",
    description: "Show-stopping evening makeup with lashes and contouring.",
    category: "makeup",
    duration: 60,
    price: 95,
    image: "💃",
  },
  {
    id: "svc-10",
    name: "Hot Stone Massage",
    description: "Full-body massage with heated stones to melt away tension.",
    category: "spa",
    duration: 90,
    price: 130,
    image: "🔥",
    popular: true,
  },
  {
    id: "svc-11",
    name: "Aromatherapy Session",
    description: "Essential oil therapy massage for deep relaxation and balance.",
    category: "spa",
    duration: 60,
    price: 110,
    image: "🕯️",
  },
  {
    id: "svc-12",
    name: "Full Body Detox Wrap",
    description: "Detoxifying body wrap with seaweed extract and lymphatic drainage.",
    category: "spa",
    duration: 75,
    price: 140,
    image: "🍃",
  },
];

export const stylists: Stylist[] = [
  {
    id: "sty-1",
    name: "Isabella Rossi",
    role: "Master Stylist & Colorist",
    bio: "With 12+ years of experience, Isabella specializes in balayage and creative color transformations.",
    specialties: ["Balayage", "Color Correction", "Cuts"],
    rating: 4.9,
    reviews: 328,
    image: "👩‍🦰",
    experience: 12,
  },
  {
    id: "sty-2",
    name: "Marcus Chen",
    role: "Senior Barber & Stylist",
    bio: "Precision cuts and modern men's grooming with a traditional touch.",
    specialties: ["Men's Cuts", "Fades", "Beard Design"],
    rating: 4.8,
    reviews: 215,
    image: "👨",
    experience: 8,
  },
  {
    id: "sty-3",
    name: "Sophia Laurent",
    role: "Skincare Specialist",
    bio: "Licensed esthetician focused on results-driven skincare and anti-aging treatments.",
    specialties: ["Facials", "Anti-Aging", "LED Therapy"],
    rating: 5.0,
    reviews: 412,
    image: "👩‍🦱",
    experience: 10,
  },
  {
    id: "sty-4",
    name: "Aria Patel",
    role: "Nail Art Specialist",
    bio: "Award-winning nail artist creating intricate, custom designs for every occasion.",
    specialties: ["Nail Art", "Gel Extensions", "Manicure"],
    rating: 4.9,
    reviews: 287,
    image: "👩",
    experience: 6,
  },
  {
    id: "sty-5",
    name: "James Wilson",
    role: "Massage Therapist",
    bio: "Certified therapist specializing in deep tissue and hot stone therapy.",
    specialties: ["Deep Tissue", "Hot Stone", "Aromatherapy"],
    rating: 4.9,
    reviews: 356,
    image: "👨‍🦲",
    experience: 9,
  },
  {
    id: "sty-6",
    name: "Elena Volkov",
    role: "Lead Makeup Artist",
    bio: "Bridal and editorial makeup artist with a passion for enhancing natural beauty.",
    specialties: ["Bridal", "Editorial", "Evening Glam"],
    rating: 5.0,
    reviews: 198,
    image: "👩‍🦳",
    experience: 11,
  },
];

export function generateTimeSlots(date: Date, serviceDuration: number): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const day = date.getDay();
  if (day === 0) return slots;

  const startHour = day === 6 ? 10 : 9;
  const endHour = day === 6 ? 18 : 20;

  for (let hour = startHour; hour < endHour; hour++) {
    for (let min = 0; min < 60; min += 30) {
      const timeStr = `${hour.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;
      const random = Math.sin(hour * 60 + min + date.getDate()) * 10000;
      const available = (random - Math.floor(random)) > 0.35;
      slots.push({ time: timeStr, available });
    }
  }
  return slots;
}

export const testimonials = [
  {
    name: "Jessica M.",
    role: "Regular Client",
    content: "The AI booking assistant made scheduling so effortless! I just told it what I wanted and it found the perfect slot. Isabella's balayage is absolutely stunning!",
    rating: 5,
    image: "👩",
  },
  {
    name: "David K.",
    role: "New Client",
    content: "Booked a men's cut with Marcus through the AI chat in under a minute. Best haircut I've had in years. The whole experience felt premium.",
    rating: 5,
    image: "👨",
  },
  {
    name: "Amanda R.",
    role: "Bride",
    content: "Elena did my bridal makeup and it was flawless. The AI assistant even reminded me about my trial session. 10/10 would recommend for any bride!",
    rating: 5,
    image: "👰",
  },
  {
    name: "Michael T.",
    role: "Spa Client",
    content: "The hot stone massage with James was incredible. Booking through the AI chat felt like having a personal concierge. Will definitely be back!",
    rating: 5,
    image: "🧔",
  },
  {
    name: "Priya S.",
    role: "Regular Client",
    content: "Aria's nail art is next level! The AI booking system is so smart — it remembered my preferences and suggested the perfect design. Love this place!",
    rating: 5,
    image: "👩‍🦱",
  },
  {
    name: "Olivia B.",
    role: "Skincare Client",
    content: "Sophia transformed my skin with the anti-aging facial. The AI assistant recommended it based on my concerns. My skin has never looked better!",
    rating: 5,
    image: "👩‍🦰",
  },
];

export const stats = [
  { label: "Happy Clients", value: "12K+", icon: "😊" },
  { label: "Expert Stylists", value: "25+", icon: "✨" },
  { label: "5-Star Reviews", value: "4.9K", icon: "⭐" },
  { label: "Years of Excellence", value: "15+", icon: "🏆" },
];
