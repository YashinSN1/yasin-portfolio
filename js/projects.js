window.PROJECTS = [
  {
    id: "moms-cloth-shop",
    order: "01",
    tier: "main",
    category: "Shop app",
    status: "Demo",
    title: "Mom’s cloth shop",
    summary: "Speak or tap to log daily sales, payments, and who still owes what.",
    problem:
      "When sales and credit get written in paper notebooks, it’s way too easy to lose track of who paid part of a bill and what’s still left.",
    built:
      "A quick phone-first diary. Log a sale by voice or tap, mark cash, UPI, or credit, and check any customer’s remaining balance right away.",
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    image: "assets/projects/shop-diary.jpg",
    imageAlt: "Demo mockup of the Mom’s cloth shop sales and dues diary.",
    video: "",
    demoUrl: "",
    codeUrl: "",
    demoNote: "Demo preview with fake data only.",
    unsolved:
      "Voice input struggles when the shop gets noisy, and entries still need clean syncing when phone data cuts out.",
  },
  {
    id: "habit-builder",
    order: "02",
    tier: "main",
    category: "Daily habits",
    status: "Demo",
    title: "Habit builder",
    summary: "Made to help you restart after missing a day, instead of resetting to zero.",
    problem:
      "Most habit apps throw away your whole streak if you miss one day. After that, most people just stop opening the app.",
    built:
      "A simple check-in tracker focused on picking back up. Tap done, leave a quick note on missed days, and restart without losing your progress history.",
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    image: "assets/projects/habit-builder.jpg",
    imageAlt: "Demo mockup of the Habit builder check-in and restart screen.",
    video: "",
    demoUrl: "",
    codeUrl: "",
    demoNote: "Demo preview with fake data only.",
    unsolved:
      "Figuring out reminders that actually help you restart without turning into annoying spam notifications.",
  },
  {
    id: "rental-booking-system",
    order: "03",
    tier: "more",
    category: "Bookings",
    status: "Demo",
    title: "Rental booking system",
    summary: "Stops the same chairs or tents from getting booked twice on the same date.",
    problem:
      "Taking bookings over phone calls and notebooks makes it easy to promise the same chairs or tents to two events on the same day.",
    built:
      "A booking calendar that checks available stock on the server before confirming dates, so overlapping orders get blocked early.",
    stack: ["Node.js", "Express.js", "MongoDB", "REST API"],
    image: "assets/projects/rental-booking.jpg",
    imageAlt: "Demo mockup of the Rental booking system date calendar.",
    video: "",
    demoUrl: "",
    codeUrl: "",
    demoNote: "Demo preview with fake data only.",
    unsolved:
      "Blocking race conditions if two people try to book the exact same slot at the same second, plus buffer days for pickup and cleaning.",
  },
  {
    id: "home-baker-orders",
    order: "04",
    tier: "more",
    category: "Orders",
    status: "Demo",
    title: "Home baker orders",
    summary: "Simple order form, open pickup dates, and order status in one place.",
    problem:
      "Managing custom cake orders inside random chat messages makes it easy to forget a flavor note or overbook a busy weekend.",
    built:
      "One clean order page with pickup date limits and a simple status tracker so buyers can see Received, Baking, or Ready.",
    stack: ["HTML5", "CSS3", "JavaScript", "Node.js"],
    image: "assets/projects/baker-orders.jpg",
    imageAlt: "Demo mockup of the Home baker orders form and status page.",
    video: "",
    demoUrl: "",
    codeUrl: "",
    demoNote: "Demo preview with fake data only.",
    unsolved:
      "Handling custom pricing for multi-tier cakes without making the mobile order form long and annoying.",
  },
];
