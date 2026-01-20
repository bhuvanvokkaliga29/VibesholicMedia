export interface VideoWork { 
  title: string; 
  youtube: string; 
  caption: string; 
  category: 'brand' | 'events' | 'cinematic'; 
}

export interface ReelWork { 
  title: string; 
  instagram: string; 
  caption: string; 
  category: 'reels'; 
}

export interface PhotoWork { 
  title: string; 
  image: string; 
  caption: string; 
  category: 'photos'; 
}

export type WorkItem = VideoWork | ReelWork | PhotoWork;

export const videoWorks: VideoWork[] = [

  // BRAND – 3
  { 
    title: "Brand Film 1", 
    youtube: "https://youtu.be/X4D8QUh0P-o", 
    caption: "Brand storytelling campaign", 
    category: "brand" 
  },
  { 
    title: "Brand Film 2", 
    youtube: "https://youtu.be/HCyAkUS-Qlo", 
    caption: "Product visual film", 
    category: "brand" 
  },
  { 
    title: "Brand Film 3", 
    youtube: "https://youtu.be/DYzTbtMhQ9k", 
    caption: "Social media ad", 
    category: "brand" 
  },

  // EVENTS – 6
  { 
    title: "Event Film 1", 
    youtube: "https://youtu.be/NGKPNWOzTuA", 
    caption: "Event highlight", 
    category: "events" 
  },
  { 
    title: "Event Film 2", 
    youtube: "https://youtu.be/87OpGsl7GfM", 
    caption: "Concert aftermovie", 
    category: "events" 
  },
  { 
    title: "Event Film 3", 
    youtube: "https://youtu.be/oHH8sED2-VI", 
    caption: "Concert aftermovie", 
    category: "events" 
  },
  { 
    title: "Event Film 4", 
    youtube: "https://youtu.be/o5srYCZeP7o", 
    caption: "Concert aftermovie", 
    category: "events" 
  },
  { 
    title: "Event Film 5", 
    youtube: "https://youtu.be/gmdXjqLjrVQ", 
    caption: "Concert aftermovie", 
    category: "events" 
  },
  { 
    title: "Event Film 6", 
    youtube: "https://youtu.be/DYzTbtMhQ9k", 
    caption: "College fest recap", 
    category: "events" 
  },

  // CINEMATIC – 5
  { 
    title: "Corporate 1", 
    youtube: "https://youtu.be/nrU2cRAzBl8", 
    caption: "Company profile", 
    category: "cinematic" 
  },
  { 
    title: "Corporate 2", 
    youtube: "https://youtu.be/mv3potTyn3U", 
    caption: "Office culture", 
    category: "cinematic" 
  },
  { 
    title: "Corporate 3", 
    youtube: "https://youtu.be/ToRaLdxcG-Q", 
    caption: "Business story", 
    category: "cinematic" 
  },
  { 
    title: "Corporate 4", 
    youtube: "https://youtu.be/z95tiXcMHTw", 
    caption: "Business story", 
    category: "cinematic" 
  },
  { 
    title: "Cinematic 5", 
    youtube: "https://youtu.be/HCyAkUS-Qlo", 
    caption: "Product cinematic promo", 
    category: "cinematic" 
  }
];

// Instagram Reels – 8
export const reelWorks: ReelWork[] = [
  { 
    title: "Reel 1", 
    instagram: "https://www.instagram.com/reel/DTqADYBErOM/?igsh=amh5d2tuZDE4ZWtt", 
    caption: "Instagram reel", 
    category: "reels" 
  },
  { 
    title: "Reel 2", 
    instagram: "https://www.instagram.com/reel/DQmRbiNkwhk/?igsh=MW5iNjhlMjdiZGd6YQ==", 
    caption: "Trending reel", 
    category: "reels" 
  },
  { 
    title: "Reel 3", 
    instagram: "https://www.instagram.com/reel/DSKs2lVkpeO/?igsh=NnE4dXhkbzk1ODdo", 
    caption: "Trending reel", 
    category: "reels" 
  },
  { 
    title: "Reel 4", 
    instagram: "https://www.instagram.com/reel/DS98zpcD9vM/?igsh=MTAwczVsdzh1b3Nsdw==", 
    caption: "Trending reel", 
    category: "reels" 
  },
  { 
    title: "Reel 5", 
    instagram: "https://www.instagram.com/reel/DStsrJTCcAl/?igsh=aTE0eDJiaXdiZWhu", 
    caption: "Trending reel", 
    category: "reels" 
  },
  { 
    title: "Reel 6", 
    instagram: "https://www.instagram.com/reel/DS-GejLD4sN/?igsh=cHIydWxhM3o5enB2", 
    caption: "Trending reel", 
    category: "reels" 
  },
  { 
    title: "Reel 7", 
    instagram: "https://www.instagram.com/reel/DJwToVhiwIH/?igsh=ODU5cml5bDRoZXRv", 
    caption: "Trending reel", 
    category: "reels" 
  },
  { 
    title: "Reel 8", 
    instagram: "https://www.instagram.com/reel/DSC93CzCLfa/?igsh=MXBkeXBuZjhtcmltYg==", 
    caption: "Creative reel", 
    category: "reels" 
  }
];

// Photo paths
export const photoWorks: PhotoWork[] = [
  { title: "Portrait Session", image: "/photos/ph1.jpg", caption: "Lifestyle photography", category: "photos" },
  { title: "Product Shoot", image: "/photos/ph4.jpg", caption: "Product photography", category: "photos" },
  { title: "Event Coverage", image: "/photos/ph2.jpeg", caption: "Event photography", category: "photos" },
  { title: "Brand Identity", image: "/photos/ph3.jpeg", caption: "Brand photography", category: "photos" },
  { title: "Brand Identity", image: "/photos/ph5.jpeg", caption: "Brand photography", category: "photos" },
  { title: "Brand Identity", image: "/photos/ph6.jpeg", caption: "Brand photography", category: "photos" },
  { title: "Brand Identity", image: "/photos/ph7.jpeg", caption: "Brand photography", category: "photos" },
  { title: "Brand Identity", image: "/photos/ph8.jpeg", caption: "Brand photography", category: "photos" },
  { title: "Brand Identity", image: "/photos/ph9.jpeg", caption: "Brand photography", category: "photos" },
  { title: "Brand Identity", image: "/photos/ph10.jpeg", caption: "Brand photography", category: "photos" },
  { title: "Brand Identity", image: "/photos/ph11.jpg", caption: "Brand photography", category: "photos" },
  { title: "Creative Portrait", image: "/photos/ph12.jpeg", caption: "Creative photography", category: "photos" }
];

export const services = [
  {
    title: "Video Production",
    description: "End-to-end video production from concept to final delivery",
    features: ["Concept Development", "Professional Shoot", "Expert Editing", "Color Grading"],
    icon: "video"
  },
  {
    title: "Photography",
    description: "Stunning visuals that tell your brand's story",
    features: ["Product Photography", "Lifestyle Shoots"],
    icon: "camera"
  },
  {
    title: "Reels Creation",
    description: "Trending content that captures attention",
    features: ["Trend Edits", "Beat Sync"],
    icon: "film"
  },
  {
    title: "Event Coverage",
    description: "Complete documentation of your special moments",
    features: ["Full Event Coverage", "Highlight Reels", "Live Streaming"],
    icon: "calendar"
  },
  {
    title: "Social Media Management",
    description: "Complete social media solutions for your brand",
    features: ["Content Planning", "Scheduled Posting", "Reel Strategy", "Ad Creatives", "Profile Handling"],
    icon: "share"
  }
];

export const processSteps = [
  { step: 1, title: "Understand", description: "We dive deep into your vision and goals" },
  { step: 2, title: "Plan", description: "Strategic content planning and storyboarding" },
  { step: 3, title: "Create", description: "Cinematic production with attention to detail" },
  { step: 4, title: "Manage", description: "Consistent content delivery and optimization" },
  { step: 5, title: "Grow", description: "Scale your brand presence and engagement" }
];

export const contactInfo = {
  whatsapp: "https://wa.me/919480889329",
  email: "vibesholicmedia@gmail.com",
  instagram: "https://www.instagram.com/vibes.holic"
};

// ===== HELPER FUNCTIONS =====

export function extractYouTubeId(url: string): string {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : '';
}

export function getYouTubeThumbnail(url: string): string {
  const id = extractYouTubeId(url);
  return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
}

export function getYouTubeEmbed(url: string): string {
  const id = extractYouTubeId(url);
  return `https://www.youtube.com/embed/${id}?autoplay=1`;
}

export function extractInstagramReelId(url: string): string {
  const regExp = /instagram\.com\/reel\/([^/?]+)/;
  const match = url.match(regExp);
  return match ? match[1] : '';
}

export function getInstagramEmbed(url: string): string {
  const id = extractInstagramReelId(url);
  return `https://www.instagram.com/reel/${id}/embed`;
}

