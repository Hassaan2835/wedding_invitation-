export const DEFAULT_WEDDING_CONFIG = {
  couple: {
    groomFirst: 'Zain',
    groomFull: 'Zain Ali Khan',
    groomParents: 'Son of Mrs. Samina & Mr. Tariq Mehmood Khan',
    brideFirst: 'Ayesha',
    brideFull: 'Ayesha Noor Siddiqui',
    brideParents: 'Daughter of Mrs. Farzana & Dr. Kamran Siddiqui',
    monogram: 'Z & A',
    hashtag: '#ZainKiAyesha',
    city: 'Lahore, Pakistan',
    blessingArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
    blessingTranslation: 'In the Name of Allah, the Most Gracious, the Most Merciful',
    quranVerse:
      '“And among His signs is that He created for you spouses from among yourselves so that you may find tranquility in them, and He placed between you affection and mercy.”',
    quranRef: 'Surah Ar-Rum · 30:21',
    heroTagline: 'Together with their families, joyfully invite you to grace the auspicious celebrations of their union',
    mainDateISO: '2027-02-19T19:00:00+05:00',
    mainDateDisplay: 'February 17 – 20, 2027',
  },
  images: {
    hero: '/images/hero-royal-palace.png',
    mehndi: '/images/mehndi-celebration.png',
    pavilion: '/images/royal-pavilion.png',
    crest: '/images/royal-crest-frame.png',
  },
  story: [
    {
      year: 'Autumn 2024',
      title: 'A Serendipitous Beginning',
      subtitle: 'Islamabad Literature Festival',
      description:
        'Over a shared table at a quiet courtyard bookshop, a conversation about classic Urdu poetry turned into four effortless hours—and the beginning of everything.',
    },
    {
      year: 'Spring 2025',
      title: 'Two Families Become One',
      subtitle: 'The Baat Pakki Evening',
      description:
        'Surrounded by warm candlelight, white jasmine garlands, and the blessings of both elders, our families formally sealed a bond of love, respect, and lifelong companionship.',
    },
    {
      year: 'Winter 2027',
      title: 'The Royal Union',
      subtitle: 'Four Nights of Celebration',
      description:
        'Now we invite our dearest family and friends from near and far to gather under the starlit skies of Lahore as we begin our forever together.',
    },
  ],
  events: [
    {
      id: 'mehndi',
      name: 'Mehndi',
      urduTitle: 'رسمِ حنا و مہندی',
      tagline: 'An Evening of Marigolds, Music & Dholki',
      date: 'Wednesday, February 17, 2027',
      time: '7:30 PM Onwards',
      startISO: '20270217T193000',
      endISO: '20270217T233000',
      venue: 'The Haveli Courtyard, Gulberg III',
      address: '42-B Main Boulevard, Gulberg III, Lahore',
      mapUrl: 'https://maps.google.com/?q=Gulberg+III+Lahore',
      dressCode: 'Marigold Yellow, Lime Moss & Emerald Gold',
      swatches: ['#D4AF37', '#E89B2D', '#5D7B46', '#0F4C3A'],
      highlights: [
        'Live Sufi & Acoustic Dholki',
        'Artisanal Henna & Motia Gajray Bar',
        'Traditional Lahori Chaat & Mughal Feast',
      ],
      image: '/images/mehndi-celebration.png',
    },
    {
      id: 'nikah',
      name: 'Nikah',
      urduTitle: 'عقدِ نکاح',
      tagline: 'A Sacred Promise Under Morning Sunbeams',
      date: 'Thursday, February 18, 2027',
      time: '4:00 PM — Asr to Maghrib',
      startISO: '20270218T160000',
      endISO: '20270218T183000',
      venue: 'Serena Royal Rose Mosque & Pavilion',
      address: 'Canal Bank Heritage Gardens, Lahore',
      mapUrl: 'https://maps.google.com/?q=Canal+Bank+Lahore',
      dressCode: 'Ivory, Champagne Silk & Soft Gold',
      swatches: ['#FBF8F1', '#E6D6B8', '#C9A86A', '#1B4332'],
      highlights: [
        'Sacred Nikah Khutbah & Dua',
        'Traditional Choharay & Rose Petal Shower',
        'High Tea & Artisanal Mithai Reception',
      ],
      image: '/images/hero-royal-palace.png',
    },
    {
      id: 'barat',
      name: 'Barat',
      urduTitle: 'تقریبِ برات',
      tagline: 'A Grand Procession of Crimson & Royalty',
      date: 'Friday, February 19, 2027',
      time: '7:00 PM — Sehra Bandi & Rukhsati',
      startISO: '20270219T190000',
      endISO: '20270219T233000',
      venue: 'Royal Palm Grand Ballroom',
      address: '52 Canal Bank Road, Mughalpura, Lahore',
      mapUrl: 'https://maps.google.com/?q=Royal+Palm+Golf+and+Country+Club+Lahore',
      dressCode: 'Royal Crimson, Emerald Velvet & Antique Gold',
      swatches: ['#7A1C24', '#06231D', '#D4AF37', '#F3E5AB'],
      highlights: [
        'Grand Barat Welcome & Brass Band',
        'Royal Wazwan & Mughlai Banquets',
        'Heartfelt Rukhsati Under Sparklers',
      ],
      image: '/images/royal-pavilion.png',
    },
    {
      id: 'walima',
      name: 'Walima',
      urduTitle: 'دعوتِ ولیمہ',
      tagline: 'An Elegant Soirée Hosted by the Groom’s Family',
      date: 'Saturday, February 20, 2027',
      time: '7:30 PM — Royal Dinner Reception',
      startISO: '20270220T193000',
      endISO: '20270220T230000',
      venue: 'Pearl Continental Crystal Marquee',
      address: 'Shahrah-e-Quaid-e-Azam, Mall Road, Lahore',
      mapUrl: 'https://maps.google.com/?q=Pearl+Continental+Hotel+Lahore',
      dressCode: 'Sage Mint, Midnight Emerald & Silver-Gold',
      swatches: ['#A3BFA8', '#0B3B2E', '#D8C39E', '#1F2421'],
      highlights: [
        'Red Carpet Welcome & String Quartet',
        'Couple’s Grand Entrance',
        'Seven-Course Continental & Desi Dinner',
      ],
      image: '/images/hero-royal-palace.png',
    },
  ],
  etiquette: [
    {
      title: 'Valet & Arrival',
      detail:
        'Complimentary VIP valet service is available at all four venues. Please arrive 20 minutes prior to the Nikah & Barat processions.',
    },
    {
      title: 'No Boxed Gifts, Please',
      detail:
        'Your warm presence, prayers, and heartfelt duas are the greatest gifts we could ever ask for.',
    },
    {
      title: 'Photography & Moments',
      detail:
        'Our photography team will capture every cherished memory. During the Nikah Dua, we kindly request phones be kept on silent.',
    },
    {
      title: 'RSVP Concierge',
      detail:
        'Kindly confirm your attendance by January 25, 2027 so we may reserve your seats and prepare your hospitality pass.',
    },
  ],
  initialWishes: [
    {
      id: 'w1',
      name: 'Tariq & Samina Khan',
      relation: 'Groom’s Parents',
      message:
        'May Allah bless Zain and Ayesha with barakah, endless kindness, and a home filled with laughter and peace. Ameen.',
      events: ['Mehndi', 'Nikah', 'Barat', 'Walima'],
      createdAt: '2 days ago',
    },
    {
      id: 'w2',
      name: 'Hira & Hamza Raza',
      relation: 'Close Friends',
      message:
        'From late-night chai debates to the grand royal wedding! Counting down the days to dance at the Mehndi.',
      events: ['Mehndi', 'Barat', 'Walima'],
      createdAt: 'Yesterday',
    },
    {
      id: 'w3',
      name: 'Dr. Kamran & Farzana Siddiqui',
      relation: 'Bride’s Parents',
      message:
        'Our dearest Ayesha and Zain—may your journey together always mirror grace, faith, and eternal affection.',
      events: ['Mehndi', 'Nikah', 'Barat', 'Walima'],
      createdAt: '5 hours ago',
    },
  ],
  contact: {
    whatsappNumber: '+92 327 6530094',
    email: 'rsvp@zainandayesha.pk',
  },
};
