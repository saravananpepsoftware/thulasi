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
    price: 2000,
    priceFormatted: '₹2,000',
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
    price: 4000,
    priceFormatted: '₹4,000',
    unit: 'Night',
    image: '/images/rooms/room-premium.jpg',
    alt: 'Premium Room at Thulasi Residency with spacious layout and warm lighting',
    shortDescription:
      'Our most refined private stay, offering calm ambience and elevated village hospitality.',
    detailDescription:
      'Designed as a tranquil retreat within Thulasi Residency, our single Premium Room blends simplicity with understated elegance. An ideal choice for guests looking for extra calm, privacy, and warm personal attention.',
  },
];

export const HOLIDAY_ROOMS = [
  {
    id: 'holiday-suit-room',
    name: 'Suit Room',
    capacity: 2,
    capacityLabel: '2 Persons',
    price: 2000,
    priceFormatted: '₹2,000',
    unit: 'Night',
    image: '/images/rooms/holiday-suit.jpg',
    alt: 'Thulasi Holidays Suit Room for 2 persons with crisp white linens and warm wood wardrobe',
    detailDescription:
      'A neat, private Suit Room at Thulasi Holidays designed comfortably for 2 persons, offering calm surroundings and warm village hospitality.',
  },
  {
    id: 'holiday-premium-suit',
    name: 'Premium Suit',
    capacity: 4,
    capacityLabel: '4 Persons',
    price: 3500,
    priceFormatted: '₹3,500',
    unit: 'Night',
    image: '/images/rooms/holiday-premium.jpg',
    alt: 'Thulasi Holidays Premium Suit spacious room for 4 persons',
    detailDescription:
      'A spacious Premium Suit at Thulasi Holidays ideal for families or small groups of up to 4 persons, featuring extra room to relax and unwind.',
  },
  {
    id: 'holiday-whole-cottage',
    name: 'Whole Cottage',
    capacity: 15,
    capacityLabel: '15 Persons',
    price: 15000,
    priceFormatted: '₹15,000',
    unit: 'Night',
    image: '/images/rooms/holiday-cottage.jpg',
    alt: 'Thulasi Holidays Whole Cottage surrounded by lush greenery for up to 15 persons',
    detailDescription:
      'Enjoy complete privacy with your entire family or group of up to 15 persons by booking the full Thulasi Holidays cottage surrounded by peaceful greenery.',
  },
];

