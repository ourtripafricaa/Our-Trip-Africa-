import React, { useEffect, useState } from 'react';
import { ArrowRight, Star, ShieldCheck, Compass, Heart, Users, MapPin, Sparkles, ChevronDown, CheckCircle2, MessageSquare, Mail, Globe, PlayCircle, Video, CalendarDays, Clock3, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { COMPANY_DETAILS, LOCAL_IMAGES, SAFARI_PACKAGES, TESTIMONIALS, SAFARI_FAQS, SafariPackage } from '../data/safariData';
import { PackageCard } from '../components/PackageCard';
import { DualBookNow } from '../components/DualBookNow';
import { GuestReviews } from '../components/GuestReviews';
import { SpecialOffers } from '../components/SpecialOffers';

interface HomeViewProps {
  onNavigate: (view: string, extraParam?: string) => void;
  onSelectPackage: (pkg: SafariPackage) => void;
  onOpenBooking: (pkg?: SafariPackage) => void;
}

const AI_STUDIO_GALLERY = [
  {
    "name": "1776627302280 aeeffdfe",
    "url": "/assets/aistudio/1776627302280_aeeffdfe.jpg"
  },
  {
    "name": "1788252043526 202ccf55",
    "url": "/assets/aistudio/1788252043526_202ccf55.jpg"
  },
  {
    "name": "1792217020181",
    "url": "/assets/aistudio/1792217020181.jpg"
  },
  {
    "name": "1793428227163 297558c5",
    "url": "/assets/aistudio/1793428227163_297558c5.jpg"
  },
  {
    "name": "1793450997914 ae622466",
    "url": "/assets/aistudio/1793450997914_ae622466.jpg"
  },
  {
    "name": "1794279343986",
    "url": "/assets/aistudio/1794279343986.jpg"
  },
  {
    "name": "20260321 120937 f48b28a3",
    "url": "/assets/aistudio/20260321_120937_f48b28a3.jpg"
  },
  {
    "name": "20260919 111305 8de8147f",
    "url": "/assets/aistudio/20260919_111305_8de8147f.png"
  },
  {
    "name": "20261024 122515 aa5135aa",
    "url": "/assets/aistudio/20261024_122515_aa5135aa.png"
  },
  {
    "name": "20261024 122559",
    "url": "/assets/aistudio/20261024_122559.jpg"
  },
  {
    "name": "Screenshot 20260527 120120 ChatGPT 18140df3",
    "url": "/assets/aistudio/Screenshot_20260527_120120_ChatGPT_18140df3.jpg"
  },
  {
    "name": "Screenshot 20260929 194629 Gallery 51f1a0f7",
    "url": "/assets/aistudio/Screenshot_20260929_194629_Gallery_51f1a0f7.jpg"
  },
  {
    "name": "file 0000000034ec8211874d67f6d94af87f",
    "url": "/assets/aistudio/file_0000000034ec8211874d67f6d94af87f.png"
  },
  {
    "name": "file 00000000bff0820888f1fe403159119b",
    "url": "/assets/aistudio/file_00000000bff0820888f1fe403159119b.png"
  },
  {
    "name": "file 00000000cb788211a4d526fe730dd4d1",
    "url": "/assets/aistudio/file_00000000cb788211a4d526fe730dd4d1.png"
  },
];

// Vite bundles every image stored in src/assets/images into the production build.
const SOURCE_IMAGE_GALLERY = Object.entries(
  import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp,avif}', {
    eager: true,
    query: '?url',
    import: 'default',
  })
).map(([path, url]) => ({
  name: path.split('/').pop()?.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ') || 'African travel photo',
  url: url as string,
}));

const PUBLIC_UPLOAD_GALLERY = [
  { name: '1792217009223.jpg', url: '/assets/public/images/1792217009223.jpg' },
  { name: '20260814_200001.jpg', url: '/assets/public/images/20260814_200001.jpg' },
  { name: 'Screenshot_20260514_170622_ChatGPT.jpg', url: '/assets/public/images/Screenshot_20260514_170622_ChatGPT.jpg' },
  { name: 'Screenshot_20260527_120430_ChatGPT.jpg', url: '/assets/public/images/Screenshot_20260527_120430_ChatGPT.jpg' },
  { name: 'file_000000009ab482118f89eda7f274ab91.png', url: '/assets/public/images/file_000000009ab482118f89eda7f274ab91.png' },
  { name: 'file_00000000c7008208b8deba0e733d2332.png', url: '/assets/public/images/file_00000000c7008208b8deba0e733d2332.png' },
  { name: 'file_00000000ee448208bdfc9b127a2bd58a.png', url: '/assets/public/images/file_00000000ee448208bdfc9b127a2bd58a.png' },
];

const HERO_SLIDES = [...SOURCE_IMAGE_GALLERY, ...PUBLIC_UPLOAD_GALLERY];
const TANZANIA_GALLERY = [...AI_STUDIO_GALLERY, ...SOURCE_IMAGE_GALLERY, ...PUBLIC_UPLOAD_GALLERY];

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectPackage,
  onOpenBooking,
}) => {
  const [filterDestination, setFilterDestination] = useState<string>('all');
  const [filterDuration, setFilterDuration] = useState<string>('all');
  const [filterTier, setFilterTier] = useState<string>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);

  useEffect(() => {
    // Load the Tourist.com offers widget once for the whole website.
    if (!document.querySelector('script[data-tourist-offers="64294"]')) {
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://badge.tourist.com/w/offers.js?id=64294';
      script.dataset.touristOffers = '64294';
      document.body.appendChild(script);
    }

    // Keep the Tourist.com floating offer below the AI Assistant launcher with clear separation.
    const liftTouristOffer = () => {
      document.querySelectorAll<HTMLIFrameElement>('iframe[src*="tourist.com"]').forEach((frame) => {
        frame.style.setProperty('position', 'fixed', 'important');
        frame.style.setProperty('bottom', '1rem', 'important');
        frame.style.setProperty('right', '1rem', 'important');
        frame.style.setProperty('z-index', '45', 'important');
      });
    };

    liftTouristOffer();
    const observer = new MutationObserver(liftTouristOffer);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (HERO_SLIDES.length < 2) return;
    const heroTimer = window.setInterval(() => {
      setHeroSlideIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(heroTimer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setGalleryIndex((current) => (current + 1) % TANZANIA_GALLERY.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.jscache.com/wejs?wtype=rated&uniq=35&locationId=34728923&lang=en_UK&display_version=2';
    script.setAttribute('data-loadtrk', '');
    script.onload = () => { (script as HTMLScriptElement & { loadtrk?: boolean }).loadtrk = true; };
    document.body.appendChild(script);
    return () => {
      script.remove();
      const widget = document.getElementById('TA_rated35');
      if (widget) widget.innerHTML = '';
    };
  }, []);

  const featuredPackages = SAFARI_PACKAGES.filter((p) => p.featured).slice(0, 6);

  const safariFaqs = [
    { q: 'When is the best time to go on a Tanzania safari?', a: 'Tanzania offers rewarding safari experiences throughout the year. June to October is generally a popular dry-season period for wildlife viewing, while the green season brings lush scenery, birdlife and seasonal changes. The best dates depend on the parks and wildlife experiences you want.' },
    { q: 'How much does a safari cost per person?', a: 'The price depends on your destination, travel dates, group size, accommodation level and itinerary. Prices displayed on our package cards are per person and are based on a group of 6–21 travellers. Contact us for a tailored quotation if your group size or requirements are different.' },
    { q: 'What is included in the safari package price?', a: 'Each package lists its inclusions and exclusions. Depending on the itinerary, inclusions may cover a private 4x4 safari vehicle, professional English-speaking guide, park fees, accommodation, specified meals, drinking water, game drives, transfers and applicable government levies. Please check the individual package details before booking.' },
    { q: 'Are international flights included?', a: 'International flights are not included unless a package explicitly says otherwise. We can help discuss flight arrangements and airport transfers as part of your travel planning.' },
    { q: 'Can you customise a safari itinerary?', a: 'Yes. Tell us your preferred dates, destinations, trip length, interests and budget. Our team can help prepare a personalised itinerary and quotation, subject to availability.' },
    { q: 'How many people can join a group safari?', a: 'The displayed package prices are based on groups of 6–21 travellers. If you are travelling with fewer or more people, contact us so we can check the best arrangement and provide a suitable quote.' },
    { q: 'How do I book a safari with Our Trip Africa?', a: 'Choose a package and send a booking enquiry through the website, or contact us on WhatsApp. We will review your travel details, confirm availability and share the quotation and next booking steps. Sending an enquiry does not itself confirm a reservation.' },
    { q: 'Do I pay when I submit the website booking form?', a: 'No. The website form sends a booking enquiry; it does not take a card payment. Our team will contact you to confirm availability, provide the final quotation and explain the applicable payment arrangements.' },
    { q: 'Can I combine a wildlife safari with a Zanzibar beach holiday?', a: 'Yes. Many travellers combine northern Tanzania parks such as Serengeti and Ngorongoro with time in Zanzibar. We can help plan the route and timing around your interests and available flights.' },
    { q: 'Will I definitely see the Big Five or the Great Migration?', a: 'Wildlife moves freely in its natural habitat, so sightings cannot be guaranteed. Our guides use their local knowledge and current conditions to give you the best possible opportunities. Migration locations also change with the season.' },
    { q: 'What accommodation options are available?', a: 'Accommodation depends on the package and can vary by budget, mid-range or luxury level where those options are offered. Tell us your preferred comfort level and we will confirm the available choices for your dates.' },
    { q: 'Do I need a visa or travel vaccinations?', a: 'Entry and health requirements depend on your nationality, travel history and destinations. Please check official government and healthcare guidance before travelling. We can help point you towards the information you should verify, but requirements are the traveller’s responsibility.' },
    { q: 'Is airport pick-up and drop-off available?', a: 'Airport transfers are included where stated in the individual package itinerary. Share your arrival and departure flight details with our team so we can confirm the transfer arrangements.' },
    { q: 'Can you cater for vegetarian, vegan or other dietary needs?', a: 'Please tell us about dietary requirements or allergies when you enquire. We will check what can be arranged with the accommodation and service providers on your itinerary.' },
    { q: 'What should I pack for a safari?', a: 'Comfortable neutral-coloured clothing, a warm layer for cool mornings, a hat, sunglasses, sunscreen, personal medication and comfortable shoes are useful starting points. The exact packing list depends on the season and activities; we can advise once your itinerary is planned.' },
    { q: 'How soon will you reply to my enquiry?', a: 'Our team aims to provide a personalised travel solution within 24 hours. Response time can vary during busy periods, but you can also reach us directly on WhatsApp at +255 624 661 830.' }
  ];

  const handleSearch = () => {
    onNavigate('packages', filterDestination !== 'all' ? filterDestination : undefined);
  };

  return (
    <div className="space-y-20 pb-16 bg-[#faf9f5]">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Deep Emerald Scrim */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.length > 0 ? HERO_SLIDES.map((photo, index) => (
            <img
              key={photo.name}
              src={photo.url}
              alt={photo.name}
              aria-hidden={heroSlideIndex !== index}
              loading={index === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${heroSlideIndex === index ? 'opacity-100' : 'opacity-0'}`}
            />
          )) : (
            <img
              src={LOCAL_IMAGES.hero}
              alt="African Safari Serengeti"
              className="w-full h-full object-cover object-center"
            />
          )}
          {/* Gentle atmospheric overlay: keeps the safari photos clear while helping white text stand out. */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-[#0B3023]/20 to-black/35" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-28 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#061d14]/85 backdrop-blur-md border border-[#C99A2E]/40 text-[#C99A2E] text-xs font-semibold uppercase tracking-widest shadow-lg">
            <Sparkles size={13} />
            <span>Tanzania • Kenya • Uganda • Zanzibar • South Africa • UAE</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15] text-balance">
            Discover the Untamed Wonder of East Africa
          </h1>

          <p className="text-base sm:text-lg text-slate-200 max-w-3xl mx-auto leading-relaxed text-balance">
            Bespoke wildlife safaris, Mount Kilimanjaro expeditions, Zanzibar beach getaways, South Africa tours, and UAE desert adventures. Tailored for budget, mid-range, and luxury travelers by local specialists based in Arusha, Tanzania.
          </p>

          <div className="pt-4 mt-5 sm:mt-7 translate-y-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <DualBookNow
              size="md"
              onOpenBookingModal={() => onOpenBooking()}
            />
            <button
              onClick={() => onNavigate('packages')}
              className="px-6 py-3.5 text-sm font-semibold rounded-xl bg-[#0e3022] hover:bg-[#154632] text-white border border-[#C99A2E]/40 hover:border-[#C99A2E] transition-all cursor-pointer whitespace-nowrap shadow-md"
            >
              Explore All {SAFARI_PACKAGES.length} Packages
            </button>
          </div>
        </div>
      </section>

      {/* 2. VALUE PROPOSITION STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#06251D] border border-[#C99A2E]/50 p-6 rounded-3xl shadow-xl text-white">
          <div className="space-y-1 text-center sm:text-left">
            <span className="font-serif text-2xl font-bold text-[#C99A2E] font-mono tabular-nums">
              15+ Years
            </span>
            <p className="text-xs font-semibold text-white">Direct Local Operator</p>
            <p className="text-[11px] text-slate-300">Based in Kisongo, Arusha</p>
          </div>

          <div className="space-y-1 text-center sm:text-left">
            <span className="font-serif text-2xl font-bold text-[#C99A2E] font-mono tabular-nums">
              100% Private
            </span>
            <p className="text-xs font-semibold text-white">Custom 4x4 Land Cruisers</p>
            <p className="text-[11px] text-slate-300">Pop-up roofs & window seats</p>
          </div>

          <div className="space-y-1 text-center sm:text-left">
            <span className="font-serif text-2xl font-bold text-[#C99A2E] font-mono tabular-nums">
              Budget • Luxury
            </span>
            <p className="text-xs font-semibold text-white">Transparent Pricing</p>
            <p className="text-[11px] text-slate-300">Clear inclusions & zero surprises</p>
          </div>

          <div className="space-y-1 text-center sm:text-left">
            <span className="font-serif text-2xl font-bold text-[#25D366] font-mono tabular-nums">
              24/7 Support
            </span>
            <p className="text-xs font-semibold text-white">WhatsApp & Emergency Care</p>
            <p className="text-[11px] text-slate-300">+255 624 661 830</p>
          </div>
        </div>
      </section>

            {/* Customer Trust & Booking Confidence */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#C99A2E]/50 bg-white p-7 sm:p-10 text-[#0e3022] shadow-lg">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C99A2E]">Travel With Confidence</span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0e3022]">Why Plan Your Journey With Our Trip Africa?</h2>
            <p className="text-sm text-slate-600">Clear communication, locally planned journeys and direct access to our Arusha-based team from your first enquiry to the end of your trip.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ['Local Arusha Team', 'Plan directly with a Tanzania-based safari operator.'],
              ['Tailor-Made Itineraries', 'Choose your dates, destinations, travel style and budget.'],
              ['Clear Package Details', 'Review the itinerary, inclusions and exclusions before confirming.'],
              ['Direct Guest Support', 'Reach our team by WhatsApp or email for trip planning assistance.']
            ].map(([title, description]) => (
              <div key={title} className="rounded-2xl border border-[#C99A2E]/35 bg-white p-5 shadow-sm">
                <ShieldCheck className="text-[#C99A2E] mb-3" size={25}/>
                <h3 className="font-bold text-[#0B3023]">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{description}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
            <button onClick={() => onOpenBooking()} className="rounded-xl bg-[#C99A2E] px-6 py-3 text-sm font-bold text-[#0e3022]">Start a Booking Enquiry</button>
            <a href={COMPANY_DETAILS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#25D366] px-6 py-3 text-center text-sm font-bold text-white hover:bg-[#1faa4f]">Chat With Our Team</a>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PACKAGES SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0e3022]">
              Verified Itineraries
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900 mt-1">
              Featured Safari & Holiday Packages
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('compare')}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-white hover:bg-slate-50 text-[#0e3022] border border-slate-300 shadow-sm cursor-pointer transition-colors"
            >
              Compare All Prices
            </button>
            <button
              onClick={() => onNavigate('packages')}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#0e3022] hover:bg-[#154632] text-white cursor-pointer font-bold shadow-sm transition-colors"
            >
              View All {SAFARI_PACKAGES.length} Packages
            </button>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPackages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              packageItem={pkg}
              onSelect={onSelectPackage}
              onOpenBooking={onOpenBooking}
            />
          ))}
        </div>
      </section>

      {/* 3. DESTINATIONS SHOWCASE BENTO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#C99A2E]/50 bg-white shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[360px]">
            <div className="relative z-10 flex flex-col justify-center items-start px-7 py-10 sm:px-10 sm:py-14 lg:px-12">
              <span className="inline-flex items-center rounded-full border border-[#C99A2E]/50 bg-[#C99A2E]/10 px-4 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em] text-[#0e5638]">
                Curated Destinations
              </span>
              <h2 className="mt-5 font-serif text-3xl sm:text-4xl xl:text-5xl font-bold leading-tight text-[#0e3022]">
                DISCOVER THE ICONIC DESTINATIONS IN AFRICA AND UAE
              </h2>
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600">
                From the great wildlife plains of East Africa to tropical island shores, mountain adventures and the remarkable cities of the UAE, discover journeys made unforgettable.
              </p>
              <button
                onClick={() => onNavigate('destinations')}
                className="mt-7 inline-flex items-center justify-center gap-3 rounded-xl bg-[#C99A2E] px-7 py-4 text-sm font-extrabold text-[#0e3022] shadow-lg transition-all hover:-translate-y-1 hover:bg-[#C99A2E] cursor-pointer"
              >
                Explore All Destinations
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="relative min-h-[260px] lg:min-h-full overflow-hidden">
              <img
                src="/assets/aistudio/1776627302280_aeeffdfe.jpg"
                alt="Iconic destinations across Africa and the UAE"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/35 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-white/10" />
              <div className="absolute bottom-4 right-4 rounded-lg border border-white/50 bg-[#0e5638]/90 px-3 py-2 text-[10px] text-white backdrop-blur-sm">
                Africa & UAE • Iconic Destinations
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Tanzania (Large Bento) */}
          <div
            onClick={() => onNavigate('tanzania')}
            className="md:col-span-8 group relative h-80 sm:h-96 rounded-3xl overflow-hidden cursor-pointer border border-slate-200 hover:border-[#C99A2E] transition-all duration-300 shadow-md"
          >
            <img
              src={LOCAL_IMAGES.lion}
              alt="Tanzania Safari Serengeti"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061d14] via-[#061d14]/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <span className="text-xs uppercase font-bold text-[#C99A2E] tracking-wider">
                Premier Wildlife Kingdom
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white group-hover:text-[#C99A2E] transition-colors">
                Tanzania Safaris & Kilimanjaro
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-xl line-clamp-2">
                The Great Wildebeest Migration, Ngorongoro Crater Big Five, Tarangire baobabs, and the snow-capped summit of Mount Kilimanjaro (5,895m).
              </p>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); onNavigate('packages'); }}
                className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#C99A2E] px-4 py-2.5 text-[#061d14] font-bold text-xs shadow-lg hover:bg-[#C99A2E] transition-colors"
              >
                Explore Tanzania Packages
              </button>
            </div>
          </div>

          {/* Card 2: Zanzibar Beach */}
          <div
            onClick={() => onNavigate('zanzibar')}
            className="md:col-span-4 group relative h-80 sm:h-96 rounded-3xl overflow-hidden cursor-pointer border border-slate-200 hover:border-[#C99A2E] transition-all duration-300 shadow-md"
          >
            <img
              src={LOCAL_IMAGES.zanzibar}
              alt="Zanzibar Beach"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061d14] via-[#061d14]/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-1.5">
              <span className="text-xs uppercase font-bold text-[#C99A2E] tracking-wider">
                Island Escape
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-[#C99A2E] transition-colors">
                Zanzibar Holidays
              </h3>
              <p className="text-xs text-slate-200 line-clamp-2">
                White-sand beaches of Nungwi, Safari Blue dhow cruises, and historic Stone Town spice alleys.
              </p>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); onNavigate('packages'); }}
                className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#C99A2E] px-4 py-2.5 text-[#061d14] font-bold text-xs shadow-lg hover:bg-[#C99A2E] transition-colors"
              >
                Explore Zanzibar Packages
              </button>
            </div>
          </div>

          {/* Card 3: Kenya Safaris */}
          <div
            onClick={() => onNavigate('kenya')}
            className="md:col-span-4 group relative h-72 sm:h-80 rounded-3xl overflow-hidden cursor-pointer border border-slate-200 hover:border-[#C99A2E] transition-all duration-300 shadow-md"
          >
            <img
              src={LOCAL_IMAGES.hero}
              alt="Kenya Maasai Mara"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061d14] via-[#061d14]/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-1.5">
              <span className="text-xs uppercase font-bold text-[#C99A2E] tracking-wider">
                Big Five Territory
              </span>
              <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#C99A2E] transition-colors">
                Kenya Safaris (3 Packages)
              </h3>
              <p className="text-xs text-slate-200 line-clamp-2">
                Maasai Mara predator action, Amboseli giant tuskers beneath Kilimanjaro, and Tsavo red elephants.
              </p>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); onNavigate('packages'); }}
                className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#C99A2E] px-4 py-2.5 text-[#061d14] font-bold text-xs shadow-lg hover:bg-[#C99A2E] transition-colors"
              >
                Explore Kenya Packages
              </button>
            </div>
          </div>

          {/* Card 4: Uganda Gorillas */}
          <div
            onClick={() => onNavigate('uganda')}
            className="md:col-span-4 group relative h-72 sm:h-80 rounded-3xl overflow-hidden cursor-pointer border border-slate-200 hover:border-[#C99A2E] transition-all duration-300 shadow-md"
          >
            <img
              src={LOCAL_IMAGES.gorilla}
              alt="Uganda Mountain Gorilla"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061d14] via-[#061d14]/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-1.5">
              <span className="text-xs uppercase font-bold text-[#C99A2E] tracking-wider">
                Primate Capital
              </span>
              <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#C99A2E] transition-colors">
                Uganda Mountain Gorillas
              </h3>
              <p className="text-xs text-slate-200 line-clamp-2">
                Bwindi Impenetrable Forest gorilla trekking, Kibale wild chimpanzees, and Kazinga Channel boat cruises.
              </p>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); onNavigate('packages'); }}
                className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#C99A2E] px-4 py-2.5 text-[#061d14] font-bold text-xs shadow-lg hover:bg-[#C99A2E] transition-colors"
              >
                Explore Uganda Packages
              </button>
            </div>
          </div>

          {/* Card 5: South Africa */}
          <div
            onClick={() => onNavigate('south-africa')}
            className="md:col-span-4 group relative h-72 sm:h-80 rounded-3xl overflow-hidden cursor-pointer border border-slate-200 hover:border-[#C99A2E] transition-all duration-300 shadow-md"
          >
            <img
              src={LOCAL_IMAGES.hero}
              alt="South Africa Kruger & Cape Town"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061d14] via-[#061d14]/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-1.5">
              <span className="text-xs uppercase font-bold text-[#C99A2E] tracking-wider">
                Rainbow Nation
              </span>
              <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#C99A2E] transition-colors">
                South Africa (3 Packages)
              </h3>
              <p className="text-xs text-slate-200 line-clamp-2">
                Greater Kruger Big 5 safaris, Cape Town Table Mountain, and picturesque Garden Route coastal road trips.
              </p>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); onNavigate('packages'); }}
                className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#C99A2E] px-4 py-2.5 text-[#061d14] font-bold text-xs shadow-lg hover:bg-[#C99A2E] transition-colors"
              >
                Explore South Africa Packages
              </button>
            </div>
          </div>

          {/* Card 6: UAE Tours (Banner Width) */}
          <div
            onClick={() => onNavigate('uae')}
            className="md:col-span-12 group relative h-64 sm:h-72 rounded-3xl overflow-hidden cursor-pointer border border-slate-200 hover:border-[#C99A2E] transition-all duration-300 shadow-md"
          >
            <img
              src={LOCAL_IMAGES.uaeDubai}
              alt="UAE Dubai & Desert Dunes"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061d14] via-[#061d14]/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <span className="text-xs uppercase font-bold text-[#C99A2E] tracking-wider">
                Arabian Desert & Modern Marvels
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white group-hover:text-[#C99A2E] transition-colors">
                United Arab Emirates: Dubai & Abu Dhabi (2 Packages)
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-2xl">
                Red dunes 4x4 desert safaris, sunset camel treks, Bedouin feasts under the stars, Burj Khalifa, and Sheikh Zayed Grand Mosque.
              </p>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); onNavigate('packages'); }}
                className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#C99A2E] px-4 py-2.5 text-[#061d14] font-bold text-xs shadow-lg hover:bg-[#C99A2E] transition-colors"
              >
                Explore UAE Packages
              </button>
            </div>
          {/* Card 7: Hadzabe Cultural Experience */}
          <div
            onClick={() => onNavigate('hadzabe')}
            className="md:col-span-12 group relative h-72 sm:h-80 rounded-3xl overflow-hidden cursor-pointer border border-slate-200 hover:border-[#C99A2E] transition-all duration-300 shadow-md"
          >
            <img
              src={LOCAL_IMAGES.lakeEyasi}
              alt="Lake Eyasi cultural landscape and Hadzabe experience"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061d14] via-[#061d14]/55 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <span className="text-xs uppercase font-bold text-[#C99A2E] tracking-wider">Culture & Community • Lake Eyasi</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white group-hover:text-[#C99A2E] transition-colors">
                Hadzabe Cultural Experience
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-3xl">
                Discover the living knowledge, language and traditions of the Hadzabe through a respectful, locally guided visit arranged with community consent.
              </p>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); onNavigate('packages'); }}
                className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#C99A2E] px-4 py-2.5 text-[#061d14] font-bold text-xs shadow-lg hover:bg-[#C99A2E] transition-colors"
              >
                Explore Hadzabe Packages
              </button>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* 5.6 SLIDE GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#0e3022]">Visual Journey</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900">Experience Africa Through Our Gallery</h2>
          <p className="text-sm text-slate-600">A glimpse of the wildlife, landscapes and unforgettable places waiting to be explored.</p>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-[#061d14] border border-[#C99A2E]/50 shadow-2xl">
          <div className="relative h-[300px] sm:h-[440px] lg:h-[540px]">
            {TANZANIA_GALLERY.map((photo, index) => (
              <div
                key={photo.name}
                className={`absolute inset-0 transition-opacity duration-700 ${galleryIndex === index ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                aria-hidden={galleryIndex !== index}
              >
                <img
                  src={photo.url}
                  alt={photo.name}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover"
                />

              </div>
            ))}

            <button
              type="button"
              onClick={() => setGalleryIndex((current) => (current - 1 + TANZANIA_GALLERY.length) % TANZANIA_GALLERY.length)}
              aria-label="Previous gallery image"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 border-white bg-[#0B3023] text-white text-3xl font-black leading-none shadow-xl"
            >
              &lt;
            </button>
            <button
              type="button"
              onClick={() => setGalleryIndex((current) => (current + 1) % TANZANIA_GALLERY.length)}
              aria-label="Next gallery image"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 border-white bg-[#0B3023] text-white text-3xl font-black leading-none shadow-xl"
            >
              &gt;
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 bg-[#06251D] px-4 py-4 sm:px-7">
            <div className="flex min-w-0 max-w-full flex-nowrap items-center gap-2.5 overflow-x-auto whitespace-nowrap pb-1" aria-label="Choose gallery image">
              {TANZANIA_GALLERY.map((photo, index) => (
                <button
                  key={photo.name}
                  type="button"
                  onClick={() => setGalleryIndex(index)}
                  aria-label={`Show image ${index + 1}: ${photo.name}`}
                  aria-current={galleryIndex === index ? 'true' : undefined}
                  className={`h-3 rounded-full border border-white/60 transition-all focus:outline-none focus:ring-2 focus:ring-[#C99A2E] focus:ring-offset-2 focus:ring-offset-[#06251D] ${galleryIndex === index ? 'w-8 bg-[#C99A2E]' : 'w-2.5 bg-white/40 hover:bg-white/80'}`}
                />
              ))}
            </div>
            <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#C99A2E]" aria-live="polite">
              {String(galleryIndex + 1).padStart(2, '0')} / {String(TANZANIA_GALLERY.length).padStart(2, '0')}
            </span>
          </div>
        </div>
        <div className="rounded-2xl border border-[#C99A2E]/50 bg-white px-6 py-7 text-center text-[#0e3022] shadow-lg">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A2E]">Your adventure is one message away</p>
          <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#0e3022]">Seen a place you would love to visit?</h3>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">Tell our travel consultants your travel dates, group size and budget. We will help you shape the right journey.</p>
          <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3">
            <button type="button" onClick={() => onOpenBooking()} className="rounded-xl bg-[#C99A2E] px-7 py-3.5 text-sm font-extrabold text-[#0e3022] shadow-lg hover:bg-[#C99A2E] transition-colors">Enquire & Start Booking</button>
            <a href={COMPANY_DETAILS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#25D366] bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#1faa4f] transition-colors">Book on WhatsApp</a>
          </div>
        </div>
      </section>

      <GuestReviews />

      {/* TripAdvisor business profile and guest reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#C99A2E]/50 bg-white p-7 sm:p-10 text-center shadow-lg">
          <div className="mx-auto flex items-center justify-center" aria-label="Tripadvisor">
            <img
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Tripadvisor_2025_Logo.svg"
              alt="Tripadvisor"
              width="150"
              height="23"
              loading="lazy"
              className="h-6 w-auto object-contain"
            />
          </div>
          <span className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#0e5638]">Guest feedback matters</span>
          <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#0e3022]">Share Your Experience on TripAdvisor</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base leading-7 text-slate-600">Planning a trip with Our Trip Africa? Read traveller feedback or share your own experience on our TripAdvisor business page.</p>
          <div className="my-5 flex justify-center" aria-label="Our Trip Africa TripAdvisor rating badge">
            <div id="TA_rated35" className="TA_rated">
              <ul id="UDknhJTU" className="TA_links yCkXt1N7t85">
                <li id="Ds5K7A" className="PgB2gDmPLjd">
                  <a target="_blank" rel="noopener noreferrer" href="https://www.tripadvisor.co.uk/Attraction_Review-g297913-d34728923-Reviews-Our_Trip_Africa-Arusha_Arusha_Region.html">
                    <img src="https://www.tripadvisor.co.uk/img/cdsi/img2/badges/ollie-11424-2.gif" alt="TripAdvisor" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <a href="https://www.tripadvisor.co.uk/Attraction_Review-g297913-d34728923-Reviews-Our_Trip_Africa-Arusha_Arusha_Region.html" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#00AA6C] px-7 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#008f5b]">
            <Star size={17} fill="currentColor" /> View Us on TripAdvisor <ArrowRight size={17} />
          </a>
          <p className="mt-3 text-xs text-slate-500">Opens our TripAdvisor profile in a new tab.</p>
        </div>
      </section>

      {/* Independent Tourist.com partner badge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#C99A2E]/50 bg-white p-7 sm:p-9 text-center shadow-lg">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#0e5638]">Travel benefits</span>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#0e3022]">Tourist Friendly Benefits</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base leading-7 text-slate-600">Discover exclusive travel benefits and discounts with Tourist.com.</p>
          <div className="mt-5 flex flex-col items-center gap-5">
            <a href="https://tourist.com/p/64294?s=website" target="_blank" rel="noopener noreferrer" aria-label="Tourist Friendly benefits on Tourist.com">
              <img
                src="https://badge.tourist.com/badge/64294.svg?variant=featured&theme=light&msg=discount&lang=en&v=2"
                height="60"
                alt="Tourist Friendly – up to 20% off with Tourist Card"
                style={{ border: 0, height: 60, width: 'auto', maxWidth: '100%' }}
                loading="lazy"
              />
            </a>
            <a
              href="https://tourist.com/p/64294?s=website"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C99A2E] px-7 py-3.5 text-sm font-extrabold text-[#06251D] shadow-md transition hover:bg-[#b88925] focus:outline-none focus:ring-2 focus:ring-[#C99A2E] focus:ring-offset-2"
            >
              View Exclusive Offers <ArrowRight size={17} />
            </a>
            <p className="text-xs text-slate-500">Explore available travel offers from Tourist.com.</p>
          </div>
        </div>
      </section>

      {/* Compact travel stories feature */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#C99A2E]/50 bg-white p-4 sm:p-5 shadow-lg">
          <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#C99A2E]/10 blur-2xl" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1 flex items-start gap-3 sm:gap-4">
              <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C99A2E]/40 bg-[#C99A2E]/10 text-[#0e5638]">
                <Compass size={21} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#0e5638]">Explore • Learn • Get Inspired</p>
                <h2 className="mt-1 font-serif text-lg sm:text-2xl font-bold leading-snug text-[#0e3022]">African Safari Stories, Wildlife, Travel Guides &amp; News</h2>
                <p className="mt-1 max-w-2xl text-xs sm:text-sm leading-relaxed text-slate-600">Discover safari inspiration, wildlife stories, destination guides and useful travel advice from across Africa.</p>
                <button type="button" onClick={() => onNavigate('blog')} className="mt-3 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C99A2E] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#061d14] shadow-md transition hover:bg-[#C99A2E]">
                  Discover the Travel Story <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <img
              src="/assets/aistudio/20261024_122515_aa5135aa.png"
              alt="African travel and safari story"
              className="h-64 w-full shrink-0 rounded-xl object-cover shadow-md sm:h-80 sm:w-[48%] lg:w-1/2"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <SpecialOffers onOpenBooking={() => onOpenBooking()} />

      {/* SOCIAL VIDEO LINKS ON EVERY VIDEO CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0e3022]"><Video size={15}/> Watch • Follow • Explore</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900">Watch Our Trip Africa in Action</h2>
          <p className="text-sm text-slate-600">Choose a video category, then select your favourite social platform to watch more from Our Trip Africa.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { title: 'Wildlife & Big Five Safaris', subtitle: 'Lions, elephants and the endless plains of Africa.', image: TANZANIA_GALLERY[0].url },
            { title: 'Zanzibar Island Escapes', subtitle: 'Turquoise water, white-sand beaches and island life.', image: LOCAL_IMAGES.zanzibar },
            { title: 'Kilimanjaro Adventures', subtitle: 'Mountain trails, breathtaking views and summit moments.', image: LOCAL_IMAGES.kilimanjaro },
            { title: 'Culture & Local Experiences', subtitle: 'Discover local communities, traditions and heritage.', image: LOCAL_IMAGES.lakeEyasi }
          ].map((item) => (
            <div key={item.title} className="overflow-hidden rounded-3xl border border-[#C99A2E]/40 bg-white shadow-lg">
              <div className="relative h-48 sm:h-56 bg-[#061d14]">
                <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover"/>
                <div className="absolute inset-0 bg-gradient-to-t from-[#061d14]/85 via-transparent to-transparent"/>
                <div className="absolute bottom-4 left-5 right-5">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-200">{item.subtitle}</p>
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-600">Choose where to watch</p>
                <div className="grid grid-cols-2 gap-2">
                  <a href="https://www.facebook.com/ourtripafrica" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl bg-[#1877F2] px-3 py-3 text-xs font-extrabold text-white shadow-sm transition hover:brightness-110">Watch on Facebook</a>
                  <a href="https://www.instagram.com/ourtripafricaa/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#FCAF45] px-3 py-3 text-xs font-extrabold text-white shadow-sm transition hover:brightness-110">Watch on Instagram</a>
                  <a href="https://www.tiktok.com/@ourtripafrica" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl bg-[#111111] px-3 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-black">Watch on TikTok</a>
                  <a href="https://www.youtube.com/@ourtripafrica" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl bg-[#FF0033] px-3 py-3 text-xs font-extrabold text-white shadow-sm transition hover:brightness-110">Watch on YouTube</a>
                  <a href="https://www.linkedin.com/in/our-trip-africa-13ab08222" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl bg-[#0A66C2] px-3 py-3 text-xs font-extrabold text-white shadow-sm transition hover:brightness-110">Watch on LinkedIn</a>
                  <a href="https://www.threads.net/@ourtripafricaa" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl bg-[#111111] px-3 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-black">Watch on Threads</a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-slate-500">Each video category offers six official social links, so visitors can choose where they prefer to watch.</p>
      </section>

      {/* Personalised safari planning and FAQ - placed immediately below the image slideshow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#C99A2E]/50 bg-white shadow-lg">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#C99A2E]/20" />
          <div className="relative grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 p-6 sm:p-9 lg:p-11 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A2E]/50 bg-[#C99A2E]/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0e5638]"><Sparkles size={14} /> Your journey, your way</span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-serif font-bold leading-tight text-[#0e3022]">Haven’t Found Your Perfect Safari Yet?</h2>
              <p className="mt-4 max-w-2xl text-sm sm:text-base leading-7 text-slate-600">Tell us when you would like to travel and which destinations you dream of exploring. Whether it’s a wildlife safari, a Kilimanjaro climb, a Zanzibar escape or a multi-country adventure, our Arusha-based team will help shape the right experience for you.</p>
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <div className="flex items-center gap-3 rounded-xl border border-[#C99A2E]/35 bg-[#fbfaf6] px-4 py-3 text-sm text-[#0e3022]"><CalendarDays className="text-[#0e5638]" size={19} /><span>Share your preferred travel dates</span></div>
                <div className="flex items-center gap-3 rounded-xl border border-[#C99A2E]/35 bg-white/5 px-4 py-3 text-sm text-white"><MapPin className="text-[#C99A2E]" size={19} /><span>Choose your dream destinations</span></div>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#0e5638]"><Clock3 size={18} /> A personalised travel solution within 24 hours.</p>
            </div>
            <div className="rounded-2xl border border-[#C99A2E]/50 bg-white p-6 sm:p-7 text-[#0B3023] shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C99A2E]">Let’s plan something unforgettable</p>
              <h3 className="mt-3 text-2xl font-serif font-bold text-[#0B3023]">Your dream trip starts with a message.</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">Send us your travel dates and preferred destinations. We’ll help you with an itinerary and a quotation tailored to your plans.</p>
              <a href="https://wa.me/255624661830?text=Hello%20Our%20Trip%20Africa!%20I%20would%20like%20help%20planning%20a%20safari%20or%20holiday.%20My%20preferred%20travel%20date%20is%3A%20_____.%20The%20destinations%20I%20am%20interested%20in%20are%3A%20_____.%20Please%20help%20me%20with%20a%20suitable%20itinerary%20and%20quotation." target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#25D366] px-5 py-4 text-sm font-extrabold text-white shadow-md transition hover:bg-[#1faa4f]"><MessageCircle size={19} /> PLAN MY SAFARI WITH US <ArrowRight size={18} /></a>
              <p className="mt-4 text-center text-xs text-slate-600">WhatsApp: +255 624 661 830 · We’re here to help, 24/7.</p>
            </div>
          </div>
        </div>

        <div className="space-y-6 rounded-[2rem] border border-[#C99A2E]/50 bg-white p-5 sm:p-8 lg:p-10 shadow-lg">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-[#C99A2E] bg-[#C99A2E]/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#C99A2E]">TRAVEL WITH CONFIDENCE</span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-[#0e3022]">Safari Frequently Asked Questions</h2>
            <p className="mt-3 text-sm sm:text-base leading-7 text-slate-600">Find clear answers to common questions about safari prices, booking, travel seasons, accommodation and your journey with Our Trip Africa.</p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3">
            {safariFaqs.map((item, index) => (
              <details key={item.q} className="group overflow-hidden rounded-2xl border border-emerald-900/15 bg-[#fbfaf6] open:border-[#C99A2E] open:bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 sm:px-5 text-left text-sm sm:text-base font-semibold text-[#0e3022] marker:content-none">
                  <span className="flex items-start gap-3"><span className="mt-0.5 text-xs font-bold text-[#C99A2E]">{String(index + 1).padStart(2, '0')}</span>{item.q}</span>
                  <span className="shrink-0 text-xl leading-none text-[#C99A2E] transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="border-t border-[#C99A2E]/25 px-4 py-4 sm:px-5 text-sm leading-7 text-slate-600">{item.a}</div>
              </details>
            ))}
          </div>
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 rounded-2xl bg-[#073b29] p-5 sm:flex-row sm:px-7">
            <div><h3 className="font-serif text-xl font-bold text-white">Still have a question?</h3><p className="mt-1 text-sm text-emerald-50/85">Talk to our Arusha-based team and let’s plan your journey.</p></div>
            <a href="https://wa.me/255624661830" target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#1faa4f] sm:w-auto"><MessageCircle size={18} /> ASK US ON WHATSAPP</a>
          </div>
        </div>
      </section>

      {/* 2.5 DREAM TRIP PLANNER / BUDGET CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#C99A2E]/60 bg-white p-8 sm:p-12 text-center text-[#0e3022] shadow-lg">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#C99A2E]/10 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A2E]/50 bg-[#C99A2E]/10 px-3 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#C99A2E]">
              <Sparkles size={13} /> A FRIENDLY MESSAGE FROM OUR TRIP AFRICA
            </span>
            <h2 className="mt-4 font-serif text-2xl sm:text-4xl font-bold leading-tight text-[#0e3022]">
              DON'T GIVE UP ON YOUR DREAM SAFARI!
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-700">
              Share your budget with us. We'll help you find the perfect safari for you.
            </p>
            <p className="mt-3 text-sm font-semibold text-[#0e3022]">
              Every budget matters. Friendly advice. No pressure to book.
            </p>
            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://wa.me/255624661830?text=Hello%20Our%20Trip%20Africa!%20I%20am%20interested%20in%20a%20safari.%20My%20estimated%20budget%20is%3A%20_____.%20Please%20help%20me%20plan%20a%20trip%20that%20fits%20my%20budget."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#1faa4f]"
              >
                <MessageCircle size={18} /> LET'S PLAN MY SAFARI <ArrowRight size={17} />
              </a>
              <a
                href={COMPANY_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#25D366] bg-[#25D366] px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#20bd5a]"
              >
                CHAT WITH OUR TEAM
              </a>
            </div>
            <p className="mt-3 text-[11px] text-slate-600">Share your budget with us on WhatsApp — our Arusha-based team is ready to help.</p>
          </div>
        </div>
      </section>

      {/* Payment Methods — compact expandable panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#C99A2E]/60 bg-white shadow-md">
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.18em] text-[#0e5638]">Convenient Payment Options</span>
              <span className="mt-1 block text-base sm:text-lg font-bold text-[#0e3022]">PAYMENT METHODS</span>
            </span>
          </div>

          <div className="border-t border-[#C99A2E]/40 bg-white px-5 py-5 sm:px-6">
            <p className="mx-auto max-w-3xl text-center text-sm sm:text-base text-slate-700">We accept Visa and Mastercard payments through CRDB Bank and NMB Bank. A USD account payment option is also available through Selcom Pesa.</p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                ['Visa & Mastercard', 'Card payments through CRDB Bank and NMB Bank'],
                ['CRDB & NMB Banks', 'Pay using Visa or Mastercard'],
                ['USD Account', 'Available through Selcom Pesa']
              ].map(([title, description]) => (
                <div key={title} className="rounded-xl border border-[#C99A2E]/40 bg-[#f7faf7] px-4 py-4 text-center">
                  <h3 className="font-bold text-[#0e5638]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{description}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-slate-600">Our team will share the relevant payment instructions when your booking is confirmed. The website enquiry form does not process payments.</p>
            <div className="mt-7 border-t border-[#C99A2E]/40 pt-6">
              <h3 className="text-center text-base sm:text-lg font-bold text-[#0e5638]">Are you ready to make a payment?</h3>
              <div className="mt-2 text-center text-sm text-slate-700">Contact Mr James Felix or our Reservation Team:</div>
              <div className="mx-auto mt-4 grid max-w-2xl grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#C99A2E]/50 bg-[#f7faf7] p-3">
                  <h4 className="mb-2 text-sm font-bold text-[#0e5638]">Mr James Felix</h4>
                  <div className="flex flex-wrap gap-2">
                    <a href="mailto:info@ourtripafrica.com?cc=ourtripafricaa@gmail.com&subject=Booking%20enquiry%20-%20Our%20Trip%20Africa" className="inline-flex items-center gap-1.5 rounded-lg border border-[#C99A2E] bg-[#C99A2E] px-2.5 py-2 text-xs font-semibold text-[#194A2D] hover:bg-[#b88924]">
                      <Mail size={14}/> Email
                    </a>
                    <a href="https://wa.me/255743661850" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-[#25D366] bg-[#25D366] px-2.5 py-2 text-xs font-semibold text-[#073B20] hover:bg-[#20bd5a]">
                      <MessageCircle size={14}/> WhatsApp
                    </a>
                  </div>
                  <p className="mt-2 text-[11px] text-slate-600">james@ourtripafrica.com · +255 743 661 850</p>
                </div>
                <div className="rounded-xl border border-[#C99A2E]/50 bg-[#f7faf7] p-3">
                  <h4 className="mb-2 text-sm font-bold text-[#0e5638]">Reservation Team</h4>
                  <div className="flex flex-wrap gap-2">
                    <a href="mailto:info@ourtripafrica.com?cc=ourtripafricaa@gmail.com&subject=Booking%20enquiry%20-%20Our%20Trip%20Africa" className="inline-flex items-center gap-1.5 rounded-lg border border-[#C99A2E] bg-[#C99A2E] px-2.5 py-2 text-xs font-semibold text-[#194A2D] hover:bg-[#b88924]">
                      <Mail size={14}/> Email
                    </a>
                    <a href="https://wa.me/255624661830" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-[#25D366] bg-[#25D366] px-2.5 py-2 text-xs font-semibold text-[#073B20] hover:bg-[#20bd5a]">
                      <MessageCircle size={14}/> WhatsApp
                    </a>
                  </div>
                  <p className="mt-2 text-[11px] text-slate-600">info@ourtripafrica.com · +255 624 661 830</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
