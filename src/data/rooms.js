/**
 * Room inventory & tariff data.
 * Update room counts, tariffs, descriptions, or images here without modifying components.
 */
export const ROOM_INVENTORY_META = {
  totalAcRooms: 10,
};

export const ROOMS = [
  {
    id: 'suit-room',
    name: 'Suit Room',
    count: 7,
    countLabel: '7 Rooms',
    price: 1500,
    priceFormatted: '₹1,500',
    unit: 'Night',
    image: '/images/rooms/room-suit.jpg',
    alt: 'Suit Room at Thulasi Residency in Mannargudi with clean white linens and air conditioning',
    shortDescription:
      'A neat, comfortable private room crafted for restful stays in a peaceful village setting.',
    detailDescription:
      'Thoughtfully maintained for cleanliness and calm, our Suit Room offers a welcoming space to unwind during your visit to Mannargudi. Enjoy quiet surroundings and warm homestay care at an accessible tariff.',
  },
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    count: 2,
    countLabel: '2 Rooms',
    price: 3000,
    priceFormatted: '₹3,000',
    unit: 'Night',
    image: '/images/rooms/room-deluxe.jpg',
    alt: 'Deluxe Room at Thulasi Residency featuring spotless interiors and warm wood furnishings',
    shortDescription:
      'A spacious private accommodation designed for guests seeking added comfort and quiet elegance.',
    detailDescription:
      'Generously arranged with warm natural tones and soft daylight, the Deluxe Room provides a serene sanctuary to relax after a day in Mannargudi. Maintained to high standards of cleanliness and welcoming hospitality.',
  },
  {
    id: 'premium-room',
    name: 'Premium Room',
    count: 1,
    countLabel: '1 Room',
    price: 3500,
    priceFormatted: '₹3,500',
    unit: 'Night',
    image: '/images/rooms/room-premium.jpg',
    alt: 'Premium Room at Thulasi Residency with spacious layout and warm lighting',
    shortDescription:
      'Our most refined private stay, offering calm ambience and elevated village hospitality.',
    detailDescription:
      'Designed as a tranquil retreat within Thulasi Residency, our single Premium Room blends simplicity with understated elegance. An ideal choice for guests looking for extra calm, privacy, and warm personal attention.',
  },
];

