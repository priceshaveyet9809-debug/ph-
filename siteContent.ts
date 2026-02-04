
import { 
    Instagram, Youtube, Linkedin, Facebook, 
    MonitorPlay, Users, Target, Globe, Award 
} from 'lucide-react';
import { VideoItem, PackageItem } from './types';

// Data from user request
const LONG_FORM_VIDEOS: VideoItem[] = [
  { id: 'l1', title: 'Modern Villa Tour', youtubeId: 'cu17V4nZK-c', type: 'long' },
  { id: 'l2', title: 'Luxury Penthouse Showcase', youtubeId: '9W9qQInmFmI', type: 'long' },
  { id: 'l3', title: 'Waterfront Estate Edit', youtubeId: 'm4L62Vn5fE4', type: 'long' },
  { id: 'l4', title: 'Mountain Retreat Cinematic', youtubeId: 'jVnB87O-k5Y', type: 'long' },
];

const SHORT_FORM_VIDEOS: VideoItem[] = [
  { id: 's1', title: 'Kitchen Luxury', youtubeId: 'K7H_4IqU-XQ', type: 'short' },
  { id: 's2', title: 'Poolside Vibes', youtubeId: 'XoK7mX9eF_s', type: 'short' },
  { id: 's3', title: 'Master Suite Edit', youtubeId: 'L-R4M4q-6O0', type: 'short' },
  { id: 's4', title: 'Garden Walkthrough', youtubeId: 'Yv6k5Mh9Q0w', type: 'short' },
  { id: 's5', title: 'Entrance Impact', youtubeId: 'N9y9m-F7Q6k', type: 'short' },
];

const PACKAGES: PackageItem[] = [
  {
    id: 'p1',
    name: 'Standard',
    price: 'Contact Us',
    description: 'Perfect for quick listings and high-volume agents.',
    features: ['1-2 Minute Edit', 'Basic Color Grading', 'Royalty-Free Music', '48h Turnaround'],
    youtubeId: 'cu17V4nZK-c',
    gradient: 'from-blue-500 to-indigo-600',
    popular: false,
    cta: 'Get Started'
  },
  {
    id: 'p2',
    name: 'Advance',
    price: 'Popular',
    description: 'The ultimate showcase for premium property listings.',
    features: ['3-5 Minute Edit', 'Advanced Color Grading', 'Sound Design', 'Revisions Included', 'Social Media Cuts'],
    youtubeId: '9W9qQInmFmI',
    gradient: 'from-orange-500 to-red-600',
    popular: true,
    cta: 'Start Project'
  },
  {
    id: 'p3',
    name: 'High End',
    price: 'Custom',
    description: 'Bespoke cinematic storytelling for the world\'s most elite estates.',
    features: ['Unlimited Length', 'Premium Cinematic Grading', 'Sound Mastering', 'Drone Footage Integration', 'Custom Graphics'],
    youtubeId: 'm4L62Vn5fE4',
    gradient: 'from-purple-600 to-pink-600',
    popular: false,
    cta: 'Contact Sales'
  }
];

export const siteContent = {
    meta: {
        title: "PREES - Luxury Real Estate Media Agency",
        logoText: "PREES"
    },
    navigation: {
        links: [
            { label: "Home", href: "#home" },
            { label: "Showcase", href: "#showcase" },
            { label: "Pricing", href: "#services" },
            { label: "Digital Presence", href: "#media" },
            { label: "About Us", href: "#about" }
        ],
        cta: "Get Started"
    },
    hero: {
        badge: "#1 Rated Luxury Real Estate Post-Production",
        titleLine1: "Elevate Your",
        titleLine2: "Listings.",
        description: "PREES transforms raw property footage into cinematic masterpieces. We help elite brokers sell faster and for higher premiums across the US market.",
        ctaPrimary: "Book a Consultation",
        ctaSecondary: "View Demo Reel",
        trustText: "Trusted by 500+ Top US Brokers",
        heroImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
        users: [1, 2, 3, 4].map(i => `https://picsum.photos/100/100?random=${i + 50}`)
    },
    services: {
        id: "services",
        header: "Pricing & Plans",
        title: "Tailored Cinema Solutions",
        description: "From luxury condos to legendary estates, we have the perfect editing suite for your needs.",
        packages: PACKAGES
    },
    showcase: {
        id: "showcase",
        header: "Portfolio",
        title: "Recent Acquisitions",
        description: "View our latest cinematic productions for luxury real estate across New York, Los Angeles, and Miami.",
        cta: "View All Cases",
        longFormTitle: "Long-Form Cinematic Tours",
        shortFormTitle: "Vertical Social Content",
        longVideos: LONG_FORM_VIDEOS,
        shortVideos: SHORT_FORM_VIDEOS
    },
    digitalPresence: {
        id: "media",
        title: "Our Digital Footprint",
        description: "Join our global community for luxury real estate insights.",
        channels: [
            {
                name: "PREES Luxury Reel",
                description: "Our main hub for premium long-form real estate walkthroughs.",
                icon: Youtube,
                bgClass: "bg-white",
                textClass: "text-slate-900",
                iconBg: "bg-rose-50 text-rose-500",
                stats: [
                    { value: "50K+", label: "Subscribers" }
                ],
                cta: "Subscribe Now",
                decorIcon: MonitorPlay
            },
            {
                name: "PREES Shorts",
                description: "Focusing on vertical content and quick property highlights.",
                icon: MonitorPlay, // Using MonitorPlay as fallback for Tiktok which isn't in default Lucide set in this context, or could be replaced
                bgClass: "bg-slate-900",
                textClass: "text-white",
                iconBg: "bg-white/5 text-orange-400 border border-white/10",
                stats: [
                    { value: "1M+", label: "Monthly Views" }
                ],
                cta: "Follow @PREES",
                decorIcon: Users
            }
        ]
    },
    about: {
        id: "about",
        badge: "Who We Are",
        titleStart: "We are",
        titleEnd: "PREES",
        description: "A collective of filmmakers, data strategists, and technologists redefining how the world experiences and purchases luxury real estate.",
        features: [
            {
                title: "Precision",
                desc: "We don't just edit video; we engineer attention. Every frame is optimized for retention and conversion.",
                icon: Target,
                color: "rose"
            },
            {
                title: "Global Reach",
                desc: "Our content is designed to transcend borders, appealing to international investors in Asia, Europe, and the Middle East.",
                icon: Globe,
                color: "orange"
            },
            {
                title: "Excellence",
                desc: "Trusted by the top 1% of brokers. We set the industry standard for what luxury real estate media should look like.",
                icon: Award,
                color: "yellow"
            }
        ],
        storyTitle: "The PREES Story",
        storyP1: "Founded in 2024, PREES emerged from a simple observation: Luxury real estate moves fast, but the media representing it was stuck in the past.",
        storyP2: "We combined Hollywood-grade cinematography with Silicon Valley data analytics to create a media agency that doesn't just show homes—it sells a lifestyle.",
        cta: "Meet the Team",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
        hiring: {
            title: "Ready to join the movement?",
            cta: "View Open Positions"
        }
    },
    contact: {
        id: "contact",
        titleLine1: "Let's Create",
        titleLine2: "a Masterpiece.",
        description: "Our team is ready to transform your luxury listings into record-breaking sales tools. Are you ready to lead the market?",
        ctaPrimary: "Get a Quote",
        ctaSecondary: "Schedule Demo"
    },
    footer: {
        links: ["Home", "About", "Privacy", "Terms"],
        copyright: "© 2024 PREES LUXURY MEDIA GROUP. NY | LA | MIA.",
        socials: [Facebook, Youtube, Instagram, Linkedin]
    },
    chatWidget: {
        initialMessage: "Welcome to PREES. I am your Luxury Media Assistant. How can I help you elevate your next listing?",
        typing: "Assistant is typing...",
        placeholder: "Ask about cinematic editing...",
        title: "PREES AI Assistant"
    }
};
