export const contactInfo = {
  addressLines: ["128 Sunrise Lane", "Riverton, ST 84001"] as const,
  phoneDisplay: "+1 (555) 123-4567",
  phoneHref: "tel:+15551234567",
  email: "hello@brewedawakening.com",
  emailHref: "mailto:hello@brewedawakening.com",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=128+Sunrise+Lane+Riverton+ST+84001",
  hours: [
    { days: "Monday – Friday", time: "7:00 a.m. – 8:00 p.m." },
    { days: "Saturday", time: "8:00 a.m. – 9:00 p.m." },
    { days: "Sunday", time: "8:00 a.m. – 6:00 p.m." },
  ] as const,
} as const;
