import { services, stylists } from "@/lib/data";

export const runtime = "edge";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(req: Request) {
  try {
    const { message, history = [] } = (await req.json()) as {
      message: string;
      history: ChatMessage[];
    };

    const lower = message.toLowerCase();

    let content = "";
    let suggestions: string[] | undefined;
    let action: string | undefined;
    let serviceId: string | undefined;

    if (lower.includes("book") && lower.includes("haircut")) {
      const svc = services.find((s) => s.id === "svc-1")!;
      content = `Great choice! Our ${svc.name} is $${svc.price} and takes about ${svc.duration} minutes. Isabella, our top-rated stylist (4.9★), is available this week. Shall I take you to the booking page?`;
      suggestions = ["Yes, book it", "Show other hair services"];
      action = "book";
      serviceId = svc.id;
    } else if (lower.includes("book") && (lower.includes("manicure") || lower.includes("nail"))) {
      const svc = services.find((s) => s.id === "svc-4")!;
      content = `Our ${svc.name} is $${svc.price} with Aria, our nail art specialist. She's available this weekend. Want me to set that up?`;
      suggestions = ["Yes, book it", "Show pedicure options"];
      action = "book";
      serviceId = svc.id;
    } else if (lower.includes("book") && (lower.includes("facial") || lower.includes("skincare"))) {
      const svc = services.find((s) => s.id === "svc-6")!;
      content = `The ${svc.name} is $${svc.price} with Sophia, our skincare specialist. She's amazing! Want to book?`;
      suggestions = ["Yes, book it", "Show anti-aging options"];
      action = "book";
      serviceId = svc.id;
    } else if (lower.includes("book") && (lower.includes("massage") || lower.includes("spa"))) {
      const svc = services.find((s) => s.id === "svc-10")!;
      content = `Our ${svc.name} is $${svc.price} with James. Pure relaxation! Shall I book it?`;
      suggestions = ["Yes, book it", "Show aromatherapy"];
      action = "book";
      serviceId = svc.id;
    } else if (lower.includes("book") && lower.includes("makeup")) {
      const svc = services.find((s) => s.id === "svc-9")!;
      content = `Our ${svc.name} is $${svc.price} with Elena. You'll look stunning! Want to book?`;
      suggestions = ["Yes, book it", "Show bridal package"];
      action = "book";
      serviceId = svc.id;
    } else if (lower.includes("book") && lower.includes("color")) {
      const svc = services.find((s) => s.id === "svc-2")!;
      content = `Our ${svc.name} is $${svc.price} with Isabella. She's a color expert! Want to book?`;
      suggestions = ["Yes, book it"];
      action = "book";
      serviceId = svc.id;
    } else if (lower.includes("book") || lower.includes("appointment")) {
      content = "I'd love to help you book! Here are our most popular services. Which one interests you?";
      suggestions = services
        .filter((s) => s.popular)
        .map((s) => `Book ${s.name}`);
    } else if (lower.includes("service") || lower.includes("offer") || lower.includes("do you")) {
      content = `We offer ${services.length} services across hair, nails, skincare, makeup, and spa. Prices range from $${Math.min(...services.map((s) => s.price))} to $${Math.max(...services.map((s) => s.price))}. What are you interested in?`;
      suggestions = ["Hair services", "Nail services", "Spa services", "Skincare"];
    } else if (lower.includes("price") || lower.includes("cost") || lower.includes("how much")) {
      content = `Our services range from $${Math.min(...services.map((s) => s.price))} to $${Math.max(...services.map((s) => s.price))}. Hair cuts start at $85, nails at $65, facials at $145, and spa at $110. What interests you?`;
      suggestions = ["Book a haircut", "Book a manicure", "See all services"];
    } else if (lower.includes("stylist") || lower.includes("who") || lower.includes("staff")) {
      content = `We have ${stylists.length} expert stylists! Our top-rated are Isabella (hair color, 4.9★), Sophia (skincare, 5.0★), and Aria (nails, 4.9★). Who would you like to book with?`;
      suggestions = stylists
        .slice(0, 3)
        .map((s) => `Book with ${s.name.split(" ")[0]}`);
    } else if (lower.includes("hour") || lower.includes("open") || lower.includes("time")) {
      content = "We're open Mon-Fri 9AM-8PM, Saturday 10AM-6PM, and closed Sundays. When would you like to visit?";
      suggestions = ["Book this week", "Book this weekend"];
    } else if (lower.includes("where") || lower.includes("location") || lower.includes("address")) {
      content = "We're located at 123 Luxury Avenue, NYC. Right in the heart of the city! Want to book a visit?";
      suggestions = ["Book an appointment"];
    } else if (lower.includes("hi") || lower.includes("hello") || lower.includes("hey")) {
      content = "Hello! Welcome to Aurea. I'm here to help you book the perfect salon appointment. What are you looking for today?";
      suggestions = ["Book a haircut", "See services", "Check prices"];
    } else if (lower.includes("thank")) {
      content = "You're so welcome! Is there anything else I can help you with?";
      suggestions = ["Book another service", "That's all"];
    } else {
      content = "I can help you book appointments, find services, check prices, or answer questions about our salon. What would you like to do?";
      suggestions = ["Book an appointment", "See services", "Check prices"];
    }

    return Response.json({ content, suggestions, action, serviceId });
  } catch {
    return Response.json(
      {
        content: "Sorry, I had trouble processing that. Could you try again?",
        suggestions: ["Book an appointment", "See services"],
      },
      { status: 200 }
    );
  }
}
