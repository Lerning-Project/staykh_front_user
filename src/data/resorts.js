export const resorts = [
  {
    id: 1,
    slug: 'koh-rong-sanctuary',
    name: 'Koh Rong Sanctuary',
    location: 'Koh Rong Island, Sihanoukville',
    province: 'Sihanoukville',
    rating: 4.9,
    price: 250,
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
    rooms: [
      {
        id: 101,
        type: 'Ocean Villa',
        price: 450,
        capacity: 2,
        description: 'Overwater villa with private deck and crystal clear views.',
        image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80',
        amenities: [
          { name: '1 King Bed', icon: 'bed' },
          { name: 'Free WiFi', icon: 'wifi' },
          { name: 'Mini Bar', icon: 'glass-water' },
          { name: 'Air Conditioning', icon: 'wind' }
        ]
      },
      {
        id: 102,
        type: 'Garden Suite',
        price: 250,
        capacity: 3,
        description: 'Surrounded by lush tropical gardens and exotic birds.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
        amenities: [
          { name: '1 Queen Bed', icon: 'bed' },
          { name: 'Free WiFi', icon: 'wifi' },
          { name: 'Garden View', icon: 'leaf' }
        ]
      }
    ]
  },
  {
    id: 2,
    slug: 'angkor-heritage-resort',
    name: 'Angkor Heritage Resort',
    location: 'Siem Reap, Cambodia',
    province: 'Siem Reap',
    rating: 4.8,
    price: 180,
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc183fdf?auto=format&fit=crop&w=1200&q=80',
    rooms: [
      {
        id: 201,
        type: 'Temple View Suite',
        price: 320,
        capacity: 2,
        description: 'Watch the sunrise over Angkor Wat from your private balcony.',
        image: 'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&w=1200&q=80',
        amenities: [
          { name: '1 King Bed', icon: 'bed' },
          { name: 'Pool Access', icon: 'water' },
          { name: 'Bathtub', icon: 'bath' }
        ]
      }
    ]
  },
  {
    id: 3,
    slug: 'kep-blue-horizon',
    name: 'Kep Blue Horizon',
    location: 'Kep Beach, Cambodia',
    province: 'Kep',
    rating: 4.7,
    price: 120,
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
    rooms: []
  }
]
