import type {
  DestinationMasonryItem,
  TourPackage,
  TravelerReview,
  TravelVibeId,
} from '../types/travel';

export interface TravelVibeOption {
  id: TravelVibeId;
  label: string;
  iconName:
    | 'Compass'
    | 'Heart'
    | 'Users'
    | 'Sparkles'
    | 'Mountain'
    | 'Tent'
    | 'Sun';
}

export const travelVibes: TravelVibeOption[] = [
  { id: 'all', label: 'All Trips', iconName: 'Compass' },
  { id: 'honeymoon', label: 'Honeymoon', iconName: 'Heart' },
  { id: 'family', label: 'Family Holidays', iconName: 'Users' },
  { id: 'wellness', label: 'Wellness & Slow Travel', iconName: 'Sparkles' },
  { id: 'adventure', label: 'Adventure & Treks', iconName: 'Mountain' },
  { id: 'group', label: 'Community Group Trips', iconName: 'Tent' },
  { id: 'spiritual', label: 'Spiritual / Pilgrimage', iconName: 'Sun' },
];

export const tourPackages: TourPackage[] = [
  {
    id: 'kashmir-paradise',
    title: 'Kashmir Valley & Dal Lake Escape',
    destination: 'Kashmir',
    category: 'domestic',
    duration: '5N / 6D',
    badge: 'Bestseller',
    highlight: 'Srinagar • Gulmarg • Pahalgam • Sonamarg',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80',
    startingPrice: 21500,
    tierPrices: {
      '3★': 21500,
      '4★': 29900,
      '5★': 44500,
    },
    vibes: ['honeymoon', 'family', 'wellness'],
    bestTime: 'Mar–Jun & Sep–Nov',
    inclusions: ['Hotels', 'Meals', 'Cab', 'Sightseeing'],
    includedDetails: [
      '4 nights boutique hotel + 1 night luxury Dal Lake Houseboat',
      'Daily breakfast and authentic Wazwan/Indian dinner',
      'Private AC Innova/Sedan for all transfers & sightseeing',
      '1-hour sunset Shikara ride on Dal Lake',
      'Driver allowance, tolls, parking & all applicable taxes',
    ],
    excludedDetails: [
      'Airfare / train tickets (can be added on request)',
      'Gulmarg Gondola Phase 1 & 2 tickets',
      'Pony rides & Aru/Betaab Valley local union cabs',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive Srinagar & Dal Lake Shikara Ride',
        description:
          'Meet our airport representative and transfer to your heritage houseboat. Enjoy a serene sunset Shikara ride past floating gardens and Lotus beds.',
        meals: 'Dinner',
        stay: 'Deluxe Houseboat, Dal Lake',
      },
      {
        day: 2,
        title: 'Srinagar to Gulmarg Meadow & Gondola',
        description:
          'Drive past willow-lined avenues to Gulmarg. Ride the Gondola to Kongdoori & Apharwat Peak for panoramic snow views and optional skiing.',
        meals: 'Breakfast & Dinner',
        stay: 'Gulmarg Mountain Resort',
      },
      {
        day: 3,
        title: 'Gulmarg to Pahalgam via Saffron Fields',
        description:
          'Scenic drive through Pampore saffron fields and Avantipura ruins into the pine-clad Lidder Valley of Pahalgam.',
        meals: 'Breakfast & Dinner',
        stay: 'Riverside Hotel, Pahalgam',
      },
      {
        day: 4,
        title: 'Aru, Betaab Valley & Chandanwari',
        description:
          'Explore lush alpine meadows, crystal mountain streams, and leisurely riverside cafes at your own pace.',
        meals: 'Breakfast & Dinner',
        stay: 'Riverside Hotel, Pahalgam',
      },
      {
        day: 5,
        title: 'Return to Srinagar & Mughal Gardens',
        description:
          'Visit Nishat Bagh, Shalimar Bagh, and Shankaracharya Temple before an evening stroll through Lal Chowk handicraft markets.',
        meals: 'Breakfast & Dinner',
        stay: 'Boutique Hotel, Srinagar',
      },
      {
        day: 6,
        title: 'Srinagar Departure',
        description:
          'Relaxed breakfast followed by private airport drop-off with fresh Kashmiri kahwa & memories.',
        meals: 'Breakfast',
      },
    ],
  },
  {
    id: 'kerala-backwaters',
    title: 'Kerala Mist, Tea Hills & Backwaters',
    destination: 'Kerala',
    category: 'domestic',
    duration: '5N / 6D',
    badge: '5N / 6D',
    highlight: 'Munnar • Thekkady • Alleppey Houseboat',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    startingPrice: 18500,
    tierPrices: {
      '3★': 18500,
      '4★': 26500,
      '5★': 39800,
    },
    vibes: ['honeymoon', 'family', 'wellness'],
    bestTime: 'Sep–Mar',
    inclusions: ['Hotels', 'Meals', 'Cab', 'Sightseeing'],
    includedDetails: [
      '5 nights stay across Munnar, Thekkady & private Alleppey Houseboat',
      'Daily breakfast + all meals onboard the Alleppey Houseboat',
      'Private AC cab from Kochi Airport to Kochi Airport',
      'Guided spice plantation & tea museum visit',
    ],
    excludedDetails: [
      'Flight or rail tickets to Kochi',
      'Periyar boat safari & Kathakali show tickets',
      'Ayurvedic spa treatments (optional add-on)',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Kochi Arrival & Drive to Munnar',
        description:
          'Scenic ascent past Cheeyappara and Valara waterfalls into Munnar’s rolling emerald tea estates.',
        meals: 'Breakfast',
        stay: 'Tea Estate Resort, Munnar',
      },
      {
        day: 2,
        title: 'Munnar Tea Gardens & Eravikulam',
        description:
          'Visit Eravikulam National Park, Mattupetty Dam, Echo Point, and a curated tea-tasting session.',
        meals: 'Breakfast',
        stay: 'Tea Estate Resort, Munnar',
      },
      {
        day: 3,
        title: 'Munnar to Thekkady Spice Country',
        description:
          'Drive to Periyar Wildlife Sanctuary. Afternoon spice garden walk and optional traditional Kathakali & Kalaripayattu show.',
        meals: 'Breakfast',
        stay: 'Jungle Lodge, Thekkady',
      },
      {
        day: 4,
        title: 'Alleppey Private Backwater Houseboat',
        description:
          'Board your private Kettuvallam houseboat by noon. Glide through palm-fringed canals with freshly cooked Kerala lunch & dinner.',
        meals: 'Breakfast, Lunch & Dinner',
        stay: 'Private AC Houseboat, Alleppey',
      },
      {
        day: 5,
        title: 'Marari Beach Sunset & Kochi',
        description:
          'Disembark after breakfast, unwind by Marari’s quiet sands, and explore Fort Kochi’s Chinese fishing nets.',
        meals: 'Breakfast',
        stay: 'Heritage Hotel, Fort Kochi',
      },
      {
        day: 6,
        title: 'Kochi Departure',
        description:
          'Morning Jew Town & Mattancherry stroll before airport transfer.',
        meals: 'Breakfast',
      },
    ],
  },
  {
    id: 'rajasthan-royal',
    title: 'Royal Rajasthan: Palaces & Lakes',
    destination: 'Rajasthan',
    category: 'domestic',
    duration: '6N / 7D',
    badge: 'Family Pick',
    highlight: 'Jaipur • Jodhpur • Udaipur',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    startingPrice: 23900,
    tierPrices: {
      '3★': 23900,
      '4★': 34500,
      '5★': 56000,
    },
    vibes: ['family', 'wellness', 'spiritual'],
    bestTime: 'Oct–Mar',
    inclusions: ['Hotels', 'Meals', 'Cab', 'Sightseeing'],
    includedDetails: [
      '6 nights in handpicked heritage havelis & palace-view hotels',
      'Daily breakfast & 1 traditional Rajasthani cultural dinner',
      'Private AC SUV/Sedan with experienced chauffeur',
      'Lake Pichola sunset boat ride in Udaipur',
    ],
    excludedDetails: [
      'Monument entry fees & camera charges',
      'Flights / train transfers',
      'Lunches & personal expenses',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive Jaipur — The Pink City',
        description:
          'Check into your heritage haveli. Evening visit to Birla Temple and Patrika Gate.',
        meals: 'Breakfast',
        stay: 'Heritage Haveli, Jaipur',
      },
      {
        day: 2,
        title: 'Amer Fort, Hawa Mahal & City Palace',
        description:
          'Full-day guided exploration of Amer Fort, Jal Mahal, Jantar Mantar, and Johari Bazaar.',
        meals: 'Breakfast & Dinner',
        stay: 'Heritage Haveli, Jaipur',
      },
      {
        day: 3,
        title: 'Jaipur to Jodhpur — The Blue City',
        description:
          'Drive to Jodhpur via Ajmer/Pushkar. Evening walk around the Clock Tower spice market.',
        meals: 'Breakfast',
        stay: 'Boutique Hotel, Jodhpur',
      },
      {
        day: 4,
        title: 'Mehrangarh Fort & Jaswant Thada',
        description:
          'Explore towering Mehrangarh Fort overlooking blue-washed lanes and marble cenotaphs.',
        meals: 'Breakfast',
        stay: 'Boutique Hotel, Jodhpur',
      },
      {
        day: 5,
        title: 'Jodhpur to Udaipur via Ranakpur',
        description:
          'Stop at the intricate marble Jain temples of Ranakpur before reaching the City of Lakes.',
        meals: 'Breakfast',
        stay: 'Lakeview Hotel, Udaipur',
      },
      {
        day: 6,
        title: 'Udaipur City Palace & Lake Pichola',
        description:
          'Tour City Palace, Saheliyon-ki-Bari, and enjoy a golden-hour boat cruise on Lake Pichola.',
        meals: 'Breakfast',
        stay: 'Lakeview Hotel, Udaipur',
      },
      {
        day: 7,
        title: 'Udaipur Departure',
        description:
          'Leisurely morning and private drop at Udaipur Airport.',
        meals: 'Breakfast',
      },
    ],
  },
  {
    id: 'ladakh-expedition',
    title: 'Ladakh High Passes & Pangong Trail',
    destination: 'Ladakh',
    category: 'domestic',
    duration: '5N / 6D',
    badge: 'Adventure',
    highlight: 'Leh • Nubra Valley • Pangong Tso',
    image: 'https://images.unsplash.com/photo-1589793907316-f94025b46850?auto=format&fit=crop&w=1200&q=80',
    startingPrice: 24500,
    tierPrices: {
      '3★': 24500,
      '4★': 33000,
      '5★': 46000,
    },
    vibes: ['adventure', 'group', 'spiritual'],
    bestTime: 'May–Sep',
    upcomingBatches: [
      { date: '15 May 2027', seatsLeft: 4 },
      { date: '12 Jun 2027', seatsLeft: 6 },
      { date: '10 Jul 2027', seatsLeft: 8 },
    ],
    inclusions: ['Hotels', 'Meals', 'Cab', 'Sightseeing'],
    includedDetails: [
      '5 nights in warm Leh hotels, Nubra luxury tents & Pangong cottages',
      'Daily breakfast & dinner',
      'Private Innova / Tempo Traveller + Inner Line Permits',
      'Oxygen cylinder & basic medical kit on board',
    ],
    excludedDetails: [
      'Flights to Leh (IXL)',
      'Double-humped camel safari & ATV rides in Hunder',
      'Personal winter gear & monastery entry fees',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive Leh & Acclimatization',
        description:
          'Airport pickup and complete rest for altitude acclimatization. Evening walk at Leh Market & Shanti Stupa.',
        meals: 'Dinner',
        stay: 'Leh Boutique Hotel',
      },
      {
        day: 2,
        title: 'Sham Valley, Magnetic Hill & Sangam',
        description:
          'Visit Hall of Fame, Pathar Sahib Gurudwara, Magnetic Hill, and Indus-Zanskar confluence.',
        meals: 'Breakfast & Dinner',
        stay: 'Leh Boutique Hotel',
      },
      {
        day: 3,
        title: 'Leh to Nubra Valley via Khardung La',
        description:
          'Cross iconic Khardung La pass into Nubra Valley. Visit Diskit Monastery and Hunder sand dunes.',
        meals: 'Breakfast & Dinner',
        stay: 'Luxury Swiss Camp, Nubra',
      },
      {
        day: 4,
        title: 'Nubra to Pangong Tso via Shyok',
        description:
          'Scenic riverside drive along the Shyok river to the shifting turquoise waters of Pangong Lake.',
        meals: 'Breakfast & Dinner',
        stay: 'Lakeside Cottage, Pangong',
      },
      {
        day: 5,
        title: 'Pangong Sunrise to Leh via Chang La',
        description:
          'Witness golden sunrise over Pangong, then cross Chang La pass stopping at Thiksey Monastery.',
        meals: 'Breakfast & Dinner',
        stay: 'Leh Boutique Hotel',
      },
      {
        day: 6,
        title: 'Leh Departure',
        description:
          'Early morning transfer to Leh Airport for your onward flight.',
        meals: 'Breakfast',
      },
    ],
  },
  {
    id: 'bali-island-bliss',
    title: 'Bali: Ubud Jungles & Nusa Penida',
    destination: 'Bali',
    category: 'international',
    duration: '6N / 7D',
    badge: 'Honeymoon Pick',
    highlight: 'Ubud • Kintamani • Nusa Penida • Seminyak',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    startingPrice: 36500,
    tierPrices: {
      '3★': 36500,
      '4★': 49500,
      '5★': 74000,
    },
    vibes: ['honeymoon', 'wellness', 'adventure'],
    bestTime: 'Apr–Oct',
    visaNote: 'Visa on Arrival (~USD 35)',
    inclusions: ['Hotels', 'Meals', 'Cab', 'Sightseeing'],
    includedDetails: [
      '6 nights stay (3N Ubud pool resort + 3N Seminyak beach resort)',
      'Daily breakfast + 1 romantic floating breakfast / candlelight dinner',
      'Private AC car with English-speaking driver-guide',
      'Nusa Penida West Island day tour with fast boat transfers',
    ],
    excludedDetails: [
      'International flights & Bali Visa on Arrival (~USD 35)',
      'Bali Swing & water sports packages',
      'Personal expenses & travel insurance',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive Denpasar & Transfer to Ubud',
        description:
          'Warm flower-garland welcome at Ngurah Rai Airport and private transfer to your lush Ubud resort.',
        meals: 'Breakfast',
        stay: 'Forest Resort, Ubud',
      },
      {
        day: 2,
        title: 'Kintamani Volcano, Tegalalang & Tirta Empul',
        description:
          'Witness Mount Batur views, walk emerald rice terraces, and visit the sacred Tirta Empul water temple.',
        meals: 'Breakfast',
        stay: 'Forest Resort, Ubud',
      },
      {
        day: 3,
        title: 'Ubud Wellness & Waterfall Trail',
        description:
          'Visit Tegenungan Waterfall, Ubud Art Market, and unwind with a complimentary Balinese spa session.',
        meals: 'Breakfast',
        stay: 'Forest Resort, Ubud',
      },
      {
        day: 4,
        title: 'Nusa Penida Island Day Expedition',
        description:
          'Speedboat to Nusa Penida for iconic Kelingking Cliff, Broken Beach, and Angel’s Billabong.',
        meals: 'Breakfast & Local Lunch',
        stay: 'Beach Resort, Seminyak',
      },
      {
        day: 5,
        title: 'Uluwatu Cliff Temple & Kecak Fire Dance',
        description:
          'Relaxed morning by Seminyak beach, followed by sunset at Uluwatu Temple and Kecak performance.',
        meals: 'Breakfast & Dinner',
        stay: 'Beach Resort, Seminyak',
      },
      {
        day: 6,
        title: 'Tanah Lot Sunset & Beach Club Leisure',
        description:
          'Free day for shopping, surfing, or beach club lounging before Tanah Lot sea temple sunset.',
        meals: 'Breakfast',
        stay: 'Beach Resort, Seminyak',
      },
      {
        day: 7,
        title: 'Bali Departure',
        description:
          'Private transfer to Denpasar Airport for your flight home.',
        meals: 'Breakfast',
      },
    ],
  },
  {
    id: 'dubai-luxury',
    title: 'Dubai Skyline & Golden Desert Safari',
    destination: 'Dubai',
    category: 'international',
    duration: '4N / 5D',
    badge: 'Bestseller',
    highlight: 'Burj Khalifa • Desert Safari • Abu Dhabi',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    startingPrice: 32900,
    tierPrices: {
      '3★': 32900,
      '4★': 43500,
      '5★': 68000,
    },
    vibes: ['family', 'group', 'honeymoon'],
    bestTime: 'Oct–Apr',
    visaNote: 'UAE Tourist Visa Included',
    inclusions: ['Hotels', 'Meals', 'Cab', 'Sightseeing'],
    includedDetails: [
      '4 nights in centrally located Dubai hotel',
      'Daily breakfast + Marina Dhow Cruise dinner + Desert Safari BBQ',
      'Burj Khalifa 124th/125th Floor non-prime entry ticket',
      'UAE Tourist Visa & return airport transfers',
    ],
    excludedDetails: [
      'Return international airfare',
      'Tourism Dirham fee (paid directly at hotel)',
      'Museum of the Future / Ferrari World upgrades',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive Dubai & Marina Dhow Cruise',
        description:
          'Airport pickup and check-in. Evening luxury wooden Dhow Cruise along Dubai Marina with live Tanoura & dinner.',
        meals: 'Dinner',
        stay: 'Downtown / Sheikh Zayed Hotel',
      },
      {
        day: 2,
        title: 'Dubai City Tour & Burj Khalifa',
        description:
          'Half-day city tour covering Jumeirah Mosque, Palm Jumeirah photo stop, Dubai Mall, and Burj Khalifa At The Top.',
        meals: 'Breakfast',
        stay: 'Downtown / Sheikh Zayed Hotel',
      },
      {
        day: 3,
        title: '4x4 Red Dunes Desert Safari',
        description:
          'Morning leisure for shopping. Afternoon 4x4 Land Cruiser dune bashing, camel ride, and starlit BBQ camp.',
        meals: 'Breakfast & BBQ Dinner',
        stay: 'Downtown / Sheikh Zayed Hotel',
      },
      {
        day: 4,
        title: 'Abu Dhabi Grand Mosque & Yas Island',
        description:
          'Full-day excursion to the Sheikh Zayed Grand Mosque and Yas Island photo stops.',
        meals: 'Breakfast',
        stay: 'Downtown / Sheikh Zayed Hotel',
      },
      {
        day: 5,
        title: 'Dubai Departure',
        description:
          'Last-minute souk shopping and private transfer to DXB Airport.',
        meals: 'Breakfast',
      },
    ],
  },
  {
    id: 'vietnam-explorer',
    title: 'Vietnam Heritage & Ha Long Bay Cruise',
    destination: 'Vietnam',
    category: 'international',
    duration: '6N / 7D',
    badge: '6N / 7D',
    highlight: 'Hanoi • Ha Long Bay • Da Nang • Hoi An',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
    startingPrice: 39900,
    tierPrices: {
      '3★': 39900,
      '4★': 52000,
      '5★': 76500,
    },
    vibes: ['group', 'family', 'adventure', 'wellness'],
    bestTime: 'Feb–May & Sep–Nov',
    visaNote: 'E-Visa Assistance Included',
    upcomingBatches: [
      { date: '20 Feb 2027', seatsLeft: 3 },
      { date: '18 Mar 2027', seatsLeft: 5 },
    ],
    inclusions: ['Hotels', 'Meals', 'Cab', 'Sightseeing'],
    includedDetails: [
      '5 nights in boutique hotels + 1 night luxury Ha Long Bay overnight cruise',
      'Daily breakfast + all meals on Ha Long Bay cruise',
      'Private AC transfers & guided Ba Na Hills Golden Bridge tour',
      'Vietnam E-Visa assistance',
    ],
    excludedDetails: [
      'International & internal Hanoi–Da Nang flights',
      'Vietnam E-Visa government fee (~USD 25)',
      'Personal expenses & tips',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive Hanoi & Old Quarter Walk',
        description:
          'Airport pickup and check-in. Evening cyclo tour around Hoan Kiem Lake and famous Train Street.',
        meals: 'Breakfast',
        stay: 'Hanoi Old Quarter Hotel',
      },
      {
        day: 2,
        title: 'Ha Long Bay Overnight Cruise',
        description:
          'Board your wooden cruise ship. Kayak through Sung Sot Cave, swim in emerald bays, and dine under the stars.',
        meals: 'Breakfast, Lunch & Dinner',
        stay: 'Overnight Cruise, Ha Long Bay',
      },
      {
        day: 3,
        title: 'Ha Long Sunrise & Flight to Da Nang',
        description:
          'Tai Chi on deck, brunch cruise back to harbor, and afternoon flight to coastal Da Nang.',
        meals: 'Breakfast & Brunch',
        stay: 'Beachfront Hotel, Da Nang',
      },
      {
        day: 4,
        title: 'Ba Na Hills & Golden Hand Bridge',
        description:
          'Ride one of the world’s longest cable cars to the iconic Golden Bridge held by giant stone hands.',
        meals: 'Breakfast & Buffet Lunch',
        stay: 'Beachfront Hotel, Da Nang',
      },
      {
        day: 5,
        title: 'Coconut Forest & Hoi An Lantern Town',
        description:
          'Basket boat ride in Cam Thanh coconut forest followed by glowing lantern-lit streets of Hoi An.',
        meals: 'Breakfast',
        stay: 'Boutique Hotel, Hoi An',
      },
      {
        day: 6,
        title: 'Marble Mountains & Leisure',
        description:
          'Explore Marble Mountains caves and enjoy coastal cafés or tailor shopping in Hoi An.',
        meals: 'Breakfast',
        stay: 'Boutique Hotel, Hoi An',
      },
      {
        day: 7,
        title: 'Da Nang Departure',
        description:
          'Private transfer to Da Nang International Airport.',
        meals: 'Breakfast',
      },
    ],
  },
  {
    id: 'thailand-krabi-phuket',
    title: 'Phuket & Krabi Island Hopping',
    destination: 'Thailand',
    category: 'international',
    duration: '5N / 6D',
    badge: 'Group Favorite',
    highlight: 'Phuket • Phi Phi Islands • Krabi',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80',
    startingPrice: 28500,
    tierPrices: {
      '3★': 28500,
      '4★': 38900,
      '5★': 58500,
    },
    vibes: ['group', 'honeymoon', 'adventure'],
    bestTime: 'Nov–Apr',
    visaNote: 'Visa-Free / ETA for Indians',
    upcomingBatches: [
      { date: '26 Jan 2027', seatsLeft: 2 },
      { date: '14 Feb 2027', seatsLeft: 5 },
    ],
    inclusions: ['Hotels', 'Meals', 'Cab', 'Sightseeing'],
    includedDetails: [
      '3 nights in Phuket + 2 nights in Krabi',
      'Daily breakfast + island-hopping buffet lunches',
      'Phi Phi Islands & 4-Island Krabi speedboat tours',
      'Private airport & inter-city transfers',
    ],
    excludedDetails: [
      'International airfare',
      'National Park entry fees (~THB 400 per tour)',
      'Optional scuba diving & nightlife',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive Phuket & Old Town Evening',
        description:
          'Airport pickup and check-in. Evening stroll through colorful Sino-Portuguese Phuket Old Town.',
        meals: 'Breakfast',
        stay: 'Patong / Kata Resort, Phuket',
      },
      {
        day: 2,
        title: 'Phi Phi Islands & Maya Bay Speedboat',
        description:
          'Full-day island hopping to Maya Bay, Pileh Lagoon, and Monkey Beach with snorkeling.',
        meals: 'Breakfast & Lunch',
        stay: 'Patong / Kata Resort, Phuket',
      },
      {
        day: 3,
        title: 'Big Buddha & Phuket City Highlights',
        description:
          'Visit Big Buddha hilltop, Wat Chalong, and Promthep Cape sunset viewpoint.',
        meals: 'Breakfast',
        stay: 'Patong / Kata Resort, Phuket',
      },
      {
        day: 4,
        title: 'Scenic Transfer to Krabi Ao Nang',
        description:
          'Drive past Phang Nga limestone karsts into Krabi. Evening fire show on Ao Nang beach.',
        meals: 'Breakfast',
        stay: 'Cliffview Resort, Krabi',
      },
      {
        day: 5,
        title: 'Krabi 4-Island Longtail Tour',
        description:
          'Sail to Railay Beach, Chicken Island, Poda Island, and Tub Island sandbar.',
        meals: 'Breakfast & Picnic Lunch',
        stay: 'Cliffview Resort, Krabi',
      },
      {
        day: 6,
        title: 'Krabi / Phuket Departure',
        description:
          'Private transfer to airport for your flight home.',
        meals: 'Breakfast',
      },
    ],
  },
];

export const trendingDestinations: DestinationMasonryItem[] = [
  {
    id: 'dest-kashmir',
    name: 'Kashmir',
    countryOrRegion: 'India',
    packagesCount: 12,
    startingPrice: 18500,
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80',
    category: 'domestic',
    tall: true,
  },
  {
    id: 'dest-bali',
    name: 'Bali',
    countryOrRegion: 'Indonesia',
    packagesCount: 9,
    startingPrice: 36500,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    category: 'international',
  },
  {
    id: 'dest-kerala',
    name: 'Kerala',
    countryOrRegion: 'India',
    packagesCount: 10,
    startingPrice: 16900,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    category: 'domestic',
  },
  {
    id: 'dest-dubai',
    name: 'Dubai',
    countryOrRegion: 'UAE',
    packagesCount: 8,
    startingPrice: 32900,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    category: 'international',
    tall: true,
  },
  {
    id: 'dest-rajasthan',
    name: 'Rajasthan',
    countryOrRegion: 'India',
    packagesCount: 14,
    startingPrice: 19500,
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    category: 'domestic',
  },
  {
    id: 'dest-himachal',
    name: 'Himachal',
    countryOrRegion: 'India',
    packagesCount: 11,
    startingPrice: 14500,
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    category: 'domestic',
  },
];

export const travelerReviews: TravelerReview[] = [
  {
    id: 'rev-1',
    name: 'Aarav & Meera Nair',
    city: 'Bengaluru',
    tripName: 'Bali Honeymoon • Oct 2026',
    rating: 5,
    quote:
      'Compass & Co. planned every transfer and Ubud pool villa flawlessly. Having our trip captain one WhatsApp text away made the entire week completely stress-free.',
    initials: 'AM',
  },
  {
    id: 'rev-2',
    name: 'Rajeshwari & Family',
    city: 'Pune',
    tripName: 'Kashmir Family Escape • Nov 2026',
    rating: 5,
    quote:
      'Traveling with parents and kids can be tricky, but our driver Tariq and the verified 4★ hotels in Pahalgam and Dal Lake exceeded every expectation. Zero hidden costs!',
    initials: 'RF',
  },
  {
    id: 'rev-3',
    name: 'Kabir Malhotra',
    city: 'New Delhi',
    tripName: 'Ladakh Expedition • Sep 2026',
    rating: 5,
    quote:
      'Received a custom day-by-day PDF within 2 hours of messaging. Permits, Nubra camps, and Pangong cottages were all pre-arranged cleanly.',
    initials: 'KM',
  },
];
