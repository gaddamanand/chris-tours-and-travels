import { Plane, Map, Compass, Users, Hotel, Umbrella } from "lucide-react"

export const content = {
  site: {
    name: "Chris Travel and Tours",
  },
  navigation: {
    links: [
      { href: "#", label: "Home" },
      { href: "#destinations", label: "Destinations" },
      { href: "#services", label: "Services" },
      { href: "#about", label: "About" },
      { href: "#testimonials", label: "Testimonials" },
      { href: "#contact", label: "Contact" },
    ],
  },
  hero: {
    title: "VISIT THE BEAUTIFUL LANDSCAPES! THAILAND AWAITS",
    description: "YOUR ADVENTURE STARTS HERE",
    primaryCta: "Explore Thailand",
    secondaryCta: "Learn More",
    backgroundImages: [
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1920&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=1920&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?q=80&w=1920&auto=format&fit=crop",
    ],
  },
  featuredDestinations: {
    title: "Choose Your Destinations",
    description:
      "Choose from a variety of handpicked destinations, each offering unique experiences to suit your travel style and preferences.",
    destinations: [
      {
        id: 1,
        name: "PATTAYA",
        location: "Thailand",
        description:
          "Pattaya is a bustling Thai city known for its vibrant nightlife, stunning beaches, and diverse attractions.",
        price: 599,
        rating: 4.7,
        badge: "Popular",
        image: "https://images.unsplash.com/photo-1503788311183-fa3bf9c4bc32?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        id: 2,
        name: "BANGKOK",
        location: "Thailand",
        description:
          "Bangkok, Thailand's capital, is a dynamic city known for bustling street markets, vibrant nightlife, and modern skyscrapers.",
        price: 649,
        rating: 4.8,
        badge: "Best Seller",
        image: "https://images.unsplash.com/photo-1547640084-1dfcc7ef3b22?q=80&w=2318&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        id: 3,
        name: "KRABI",
        location: "Thailand",
        description:
          "Krabi is a serene province in southern Thailand, famed for its stunning limestone cliffs, clear turquoise waters, lush islands, and vibrant marine life.",
        price: 749,
        rating: 4.9,
        badge: "Hot Deal",
        image: "https://images.unsplash.com/photo-1537956965359-7573183d1f57?q=80&w=800&auto=format&fit=crop",
      },
      {
        id: 4,
        name: "PHUKET",
        location: "Thailand",
        description:
          "Phuket, Thailand's largest island, is renowned for its picturesque beaches, luxury resorts, vibrant nightlife, and rich cultural heritage.",
        price: 799,
        rating: 4.9,
        badge: "Luxury",
        image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?q=80&w=800&auto=format&fit=crop",
      },
      {
        id: 5,
        name: "CHIANG MAI",
        location: "Thailand",
        description:
          "Chiang Mai, a cultural gem in northern Thailand, is celebrated for its ancient temples, vibrant festivals, lush mountains, and rich heritage.",
        price: 699,
        rating: 4.8,
        badge: "Cultural",
        image: "https://images.unsplash.com/photo-1598935898639-81586f7d2129?q=80&w=800&auto=format&fit=crop",
      },
      {
        id: 6,
        name: "KOH SAMET",
        location: "Thailand",
        description:
          "Koh Samet is a tranquil Thai island known for its white sandy beaches, clear waters, and relaxed atmosphere, making it a perfect tropical escape.",
        price: 649,
        rating: 4.7,
        badge: "Island",
        image: "https://images.unsplash.com/photo-1490077476659-095159692ab5?q=80&w=800&auto=format&fit=crop",
      },
    ],
  },
  services: {
    title: "Our Popular Services!",
    description:
      "Discover the beauty of Thailand with our popular services, including customized tour packages, island-hopping adventures, cultural excursions, and hassle-free bookings to make your Thai getaway truly unforgettable!",
    items: [
      {
        id: 1,
        title: "Flight Booking",
        description:
          "Book your flights easily with our platform, offering the best deals and a seamless booking experience.",
        icon: Plane,
        features: ["Competitive fares", "Flexible options", "Reliable support", "Stress-free journey"],
      },
      {
        id: 2,
        title: "Family Tour",
        description: "A family tour is a wonderful way to explore new places and create lasting memories together.",
        icon: Users,
        features: [
          "Activities for all ages",
          "Family-friendly accommodations",
          "Perfect blend of adventure",
          "Relaxation options",
        ],
      },
      {
        id: 3,
        title: "Hotel Booking",
        description:
          "Book your ideal stay effortlessly with our wide range of hotel options, from budget-friendly to luxurious.",
        icon: Hotel,
        features: ["Exclusive deals", "Secure bookings", "Stress-free experience", "Wide range of options"],
      },
      {
        id: 4,
        title: "Island Hopping",
        description: "Explore Thailand's stunning islands with our carefully curated island-hopping tours.",
        icon: Umbrella,
        features: ["Visit multiple islands", "Snorkeling opportunities", "Beach relaxation", "Local experiences"],
      },
      {
        id: 5,
        title: "Cultural Excursions",
        description: "Immerse yourself in Thai culture with our guided cultural excursions.",
        icon: Compass,
        features: ["Temple visits", "Local cuisine experiences", "Traditional performances", "Authentic interactions"],
      },
      {
        id: 6,
        title: "Private Tours",
        description: "Enjoy personalized experiences with our private tour options throughout Thailand.",
        icon: Map,
        features: ["Customized itineraries", "Private transportation", "Dedicated guides", "Flexible scheduling"],
      },
    ],
  },
  testimonials: {
    title: "What Our Travelers Say",
    description: "Hear from our satisfied customers about their experiences with Chris Travel and Tours in Thailand.",
    items: [
      {
        name: "Gautham P Anil",
        title: "Satisfied Traveler",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
        quote:
          "Thanks to Chris Travel and Tours… It was very awesome experience with them that our Thailand trip was memorable one ❤️",
      },
      {
        name: "Praveen KV",
        title: "Happy Customer",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
        quote:
          "The best trip ever.... The trip to Thailand was fantastic and memorable, thanks to the 'Chris travel & tours Co Ltd' team. Perfectly organized and planned and even more excellently executed as well. The overall trip for 4 nights was surely enduring and memorable. Special thanks to Baby Mathew and Bijoy.",
      },
      {
        name: "Abin Baby",
        title: "Repeat Customer",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
        quote:
          "Thankz Chris Travel & Tours for lovely and memorable vacation for us in Thailand…well organised and economical..Stay and food were customised as per our requirement…consultation and their guidance throughout the trip was appreciative….Recommended for Indian, especially mallusss…",
      },
    ],
  },
  about: {
    title: "Create Memories That Last a Lifetime",
    description:
      "Experience the Magic of Thailand. Thailand is a captivating destination that promises a perfect blend of culture, adventure, and relaxation. From the bustling streets of Bangkok to the peaceful temples of Chiang Mai, and the stunning beaches of Phuket, Krabi, and Pattaya, this vibrant country offers something for every traveler. Whether you're seeking thrilling water sports, rich cultural experiences, or serene beach retreats, Thailand has it all. Let us craft your ideal Thai getaway and help you discover the beauty and charm of the Land of Smiles!",
    image: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?q=80&w=800&auto=format&fit=crop",
    features: [
      "Customized tour packages for Thailand",
      "Island-hopping adventures",
      "Cultural excursions and temple visits",
      "Best and cheap rates",
      "Malabar restaurant which provides South Indian food",
      "Well organized packages",
    ],
  },
  footer: {
    description:
      "Chris Travel and Tours is a Thailand travel agency offering unforgettable experiences tailored to your preferences.",
    quickLinks: [
      { label: "Destinations", href: "#destinations" },
      { label: "Services", href: "#services" },
      { label: "About Us", href: "#about" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Blog", href: "/blog" },
      { label: "FAQs", href: "/faqs" },
    ],
    contact: {
      address: "27, 51 S Pattaya Rd, Pattaya City, Pattaya, Chon Buri 20150",
      phone: "+66 90 927 4735",
      whatsapp: "+66 86 817 6921",
      email: "info@christravelandtours.com",
      hours: "Open ⋅ Closes 11:30 PM",
    },
    social: {
      facebook: "https://facebook.com",
      twitter: "https://twitter.com",
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
    },
  },
}

