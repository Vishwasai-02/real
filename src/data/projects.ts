export interface Project {
  id: number;
  name: string;
  location: string;
  pricePerSqYard: number;
  totalArea: string;
  description: string;
  image: string;
  features: string[];
  amenities: string[];
  isDTCPApproved: boolean;
  nearbyLandmarks: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const projects: Project[] = [
  {
    id: 1,
    name: "Green Valley Estates",
    location: "Electronic City, Bangalore",
    pricePerSqYard: 8500,
    totalArea: "50 Acres",
    description: "Premium residential plots in the heart of Electronic City with excellent connectivity and infrastructure.",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    features: ["DTCP Approved", "Black Top Roads", "Underground Drainage", "Avenue Plantation"],
    amenities: ["24/7 Security", "Children's Play Area", "Community Hall", "Jogging Track", "Rain Water Harvesting"],
    isDTCPApproved: true,
    nearbyLandmarks: ["Infosys Campus - 2 km", "Hosur Road - 1 km", "Metro Station - 3 km", "International School - 1.5 km"],
    coordinates: { lat: 12.8399, lng: 77.6770 }
  },
  {
    id: 2,
    name: "Royal Garden Township",
    location: "Whitefield, Bangalore",
    pricePerSqYard: 12000,
    totalArea: "35 Acres",
    description: "Luxury plotted development with world-class amenities and strategic location near IT hub.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    features: ["RERA Registered", "Gated Community", "Compound Wall", "Street Lights"],
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Gardens", "Power Backup"],
    isDTCPApproved: true,
    nearbyLandmarks: ["ITPL - 3 km", "Phoenix Marketcity - 4 km", "Whitefield Railway Station - 2 km", "International Tech Park - 2.5 km"],
    coordinates: { lat: 12.9698, lng: 77.7499 }
  },
  {
    id: 3,
    name: "Sunny Meadows",
    location: "Sarjapur, Bangalore",
    pricePerSqYard: 7500,
    totalArea: "40 Acres",
    description: "Affordable residential plots with great potential for appreciation in rapidly developing area.",
    image: "https://images.unsplash.com/photo-1600607687936-cea56be8512a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    features: ["DTCP Approved", "Water Connection", "Electricity", "Compound Wall"],
    amenities: ["Park", "Temple", "Shopping Complex", "School", "Hospital"],
    isDTCPApproved: true,
    nearbyLandmarks: ["Wipro Campus - 5 km", "Sarjapur Road - 1 km", "Attibele - 8 km", "Hosur - 15 km"],
    coordinates: { lat: 12.8463, lng: 77.7839 }
  },
  {
    id: 4,
    name: "Heritage Farms",
    location: "Devanahalli, Bangalore",
    pricePerSqYard: 4500,
    totalArea: "60 Acres",
    description: "Large farm plots perfect for weekend homes and agricultural activities near international airport.",
    image: "https://images.unsplash.com/photo-1548190596-094baba42877?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    features: ["Farm Land", "Well Water", "Electricity", "Access Road"],
    amenities: ["Natural Lake", "Fenced Property", "Fruit Trees", "Storage Shed"],
    isDTCPApproved: false,
    nearbyLandmarks: ["Kempegowda Airport - 8 km", "Devanahalli Town - 3 km", "NH-44 - 2 km", "IT Investment Region - 10 km"],
    coordinates: { lat: 13.1265, lng: 77.7008 }
  },
  {
    id: 5,
    name: "Paradise Gardens",
    location: "Hoskote, Bangalore",
    pricePerSqYard: 5500,
    totalArea: "45 Acres",
    description: "Scenic residential plots with beautiful views and peaceful environment away from city hustle.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    features: ["DTCP Approved", "Landscaped", "Water Supply", "Power Backup"],
    amenities: ["Community Center", "Sports Ground", "Senior Citizen Park", "Yoga Area"],
    isDTCPApproved: true,
    nearbyLandmarks: ["Hoskote Lake - 2 km", "NH-4 - 1 km", "IT Park - 6 km", "Engineering College - 3 km"],
    coordinates: { lat: 13.0694, lng: 77.7880 }
  },
  {
    id: 6,
    name: "Elite County",
    location: "Yelahanka, Bangalore",
    pricePerSqYard: 9800,
    totalArea: "30 Acres",
    description: "Premium plotted development in North Bangalore with excellent connectivity to airport and city.",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    features: ["BMRDA Approved", "Underground Cabling", "Sewage Treatment", "Solar Lighting"],
    amenities: ["Badminton Court", "Basketball Court", "Skate Park", "Pet Park", "Organic Garden"],
    isDTCPApproved: false,
    nearbyLandmarks: ["Kempegowda Airport - 12 km", "Yelahanka Railway Station - 3 km", "Manyata Tech Park - 8 km", "Jakkur Aerodrome - 5 km"],
    coordinates: { lat: 13.0994, lng: 77.5960 }
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Ramesh Kumar",
    location: "Electronic City",
    text: "Excellent service and transparent dealings. Got my dream plot at a great price. The team was very helpful throughout the process.",
    rating: 5
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "Whitefield",
    text: "Professional approach and clear documentation. The project location is prime with good future appreciation potential. Highly recommended!",
    rating: 5
  },
  {
    id: 3,
    name: "Mohammed Ali",
    location: "Sarjapur",
    text: "Great investment opportunity. The plots are DTCP approved with all amenities. Customer support was exceptional from start to finish.",
    rating: 5
  }
];
