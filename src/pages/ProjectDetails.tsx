import HeroVideo from '../components/HeroVideo';
import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  X,
  Leaf,
  Dumbbell,
  Car,
  Sun,
  Train,
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  Coffee,
  Building2,
  Home,
  Trees,
  Trophy
} from 'lucide-react';

const iconComponents: Record<string, React.ElementType> = {
  Leaf,
  Dumbbell,
  Car,
  Sun,
  MapPin,
  Train,
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  Coffee,
  Building2,
  Home,
  Trees,
  Trophy
};

import { projects, findProjectBySlug } from '../data/projects';
import { defaultProjectFaqs } from '../data/faqs';
import {
  requestCallbackAxios,
  downloadBrochureAxios,
  extractErrorMessage,
  getProjectApiKey,
  validateLeadFields,
  extractLeadReference,
} from '../_api/user';
import toast from 'react-hot-toast';

// Gallery Asset Imports
import galleryExterior from '../assets/gallery-exterior-residential-towers-virar.webp';
import galleryLobby from '../assets/gallery-lobby-grand-entrance-virar.webp';
import galleryLiving from '../assets/gallery-living-room-spacious-flats-virar.webp';
import galleryBedroom from '../assets/gallery-bedroom-interior-flats-virar.webp';
import galleryPool from '../assets/gallery-pool-swimming-pool-amenities-virar.webp';
import galleryAerial from '../assets/gallery-aerial-view-township-virar-west.webp';

// Infinity Gallery Imports
import ig1 from '../assets/infinityGallery/ig1-infinity-flats-virar-west.jpeg';
import ig2 from '../assets/infinityGallery/ig2-infinity-flats-virar-west.jpeg';
import ig3 from '../assets/infinityGallery/ig3-infinity-flats-virar-west.jpeg';
import ig4 from '../assets/infinityGallery/ig4-infinity-flats-virar-west.jpeg';
import ig5 from '../assets/infinityGallery/ig5-infinity-flats-virar-west.jpeg';
import ig6 from '../assets/infinityGallery/ig6-infinity-flats-virar-west.jpeg';

// Skyrise Gallery Imports
import srG1 from '../assets/skyriseGallery/srG1-skyrise-luxury-homes-virar.webp';
import srG2 from '../assets/skyriseGallery/srG2-skyrise-luxury-homes-virar.webp';
import srG3 from '../assets/skyriseGallery/srG3-skyrise-luxury-homes-virar.webp';
import srG4 from '../assets/skyriseGallery/srG4-skyrise-luxury-homes-virar.webp';
import srG5 from '../assets/skyriseGallery/srG5-skyrise-luxury-homes-virar.webp';
import srG6 from '../assets/skyriseGallery/srG6-skyrise-luxury-homes-virar.webp';

import layout1Bhk from '../assets/plans/1BHK-floor-plan-flats-in-virar.png';
import layout2Bhk from '../assets/plans/2BHK-floor-plan-flats-in-virar.png';
import layout3Bhk from '../assets/plans/3BHK-floor-plan-flats-in-virar.png';
import layout4Bhk from '../assets/plans/4BHK-floor-plan-flats-in-virar.png';


// Project Hero Imports
import infinityHero from '../assets/agarwal-infinity-hero-flats-in-virar-west.webp';
import infinityHeroVideo from '../assets/agarwalInfintyHero.mp4';
import infinityHeroVideoMobile from '../assets/heroVideosMobile/infinityMobileHero.mp4';
import skyriseHero from '../assets/skyRise1-flats-in-virar-west.webp';
import skyriseHeroVideo from '../assets/SkyriseHero1.mp4';
import skyriseHeroVideoMobile from '../assets/heroVideosMobile/skyriseMobileHero.mp4';
import skyHeightsHero from '../assets/agarwalSkyheight-luxury-flats-in-virar-west.webp';
import skyHeightsHeroVideo from '../assets/skyHeightHero1.mp4';
import skyHeightsHeroVideoMobile from '../assets/heroVideosMobile/skyheigtMobileHero.mp4';
import horizonHero from '../assets/horizon-residential-projects-virar.webp';

import agarwalInfinityMRQR from '../assets/agarwalInfinityMRQR.webp';
import agarwalSkyHeightsMRQR from '../assets/AgarwalSkyHeightsMRQR.webp';
import agarwalSkyRiseMRQR from '../assets/AgarwalSkyRiseMRQR.webp';

const projectQrMap: Record<string, string> = {
  infinity: agarwalInfinityMRQR,
  'sky-heights': agarwalSkyHeightsMRQR,
  skyrise: agarwalSkyRiseMRQR,
};

// import qrSample from '../assets/qrSample.svg';

// // Brochure import (placeholder for all projects currently)
// import palmPremiereBrochure from '../assets/brochures/palm-premiere-brochure.pdf';

const projectHeroMap: Record<string, string> = {
  infinity: infinityHero,
  skyrise: skyriseHero,
  'sky-heights': skyHeightsHero,
  horizon: horizonHero,
};

import skyheightOverviewImage from '../assets/skyheight elevation/elev2.webp';

const layoutImages: Record<string, string> = {
  '1 BHK': layout1Bhk,
  '2 BHK': layout2Bhk,
  '3 BHK': layout3Bhk,
  '4 BHK': layout4Bhk,
};

const projectLayoutImages: Record<string, Record<string, string>> = {};

const getLayoutImage = (slug: string, type: string) => {
  return (projectLayoutImages[slug] && projectLayoutImages[slug][type]) || layoutImages[type] || layout3Bhk;
};

const galleryMap: Record<string, string> = {
  'gallery-exterior-residential-towers-virar.webp': galleryExterior,
  'gallery-lobby-grand-entrance-virar.webp': galleryLobby,
  'gallery-living-room-spacious-flats-virar.webp': galleryLiving,
  'gallery-bedroom-interior-flats-virar.webp': galleryBedroom,
  'gallery-pool-swimming-pool-amenities-virar.webp': galleryPool,
  'gallery-aerial-view-township-virar-west.webp': galleryAerial,
  // Infinity specific
  'ig1-infinity-flats-virar-west.jpeg': ig1,
  'ig2-infinity-flats-virar-west.jpeg': ig2,
  'ig3-infinity-flats-virar-west.jpeg': ig3,
  'ig4-infinity-flats-virar-west.jpeg': ig4,
  'ig5-infinity-flats-virar-west.jpeg': ig5,
  'ig6-infinity-flats-virar-west.jpeg': ig6,
  // Skyrise specific
  'srG1-skyrise-luxury-homes-virar.webp': srG1,
  'srG2-skyrise-luxury-homes-virar.webp': srG2,
  'srG3-skyrise-luxury-homes-virar.webp': srG3,
  'srG4-skyrise-luxury-homes-virar.webp': srG4,
  'srG5-skyrise-luxury-homes-virar.webp': srG5,
  'srG6-skyrise-luxury-homes-virar.webp': srG6,
  // Sky Heights specific
  'sh-gallery-1.webp': shGallery1,
  'sh-gallery-2.webp': shGallery2,
  'sh-gallery-3.webp': shGallery3,
  'sh-gallery-4.webp': shGallery4,
  'sh-gallery-5.webp': shGallery5,
  'sh-gallery-6.webp': shGallery6,
};



// Amenity Images
import amenityGym from '../assets/gymA-fitness-center-amenities-virar.webp';
import amenityIndoor from '../assets/indoorA-games-clubhouse-virar.webp';
import amenityLandscape from '../assets/landscaspeA-garden-open-spaces-virar.webp';
import amenityLobby from '../assets/lobbyA-luxury-entrance-lobby-virar.webp';
import amenityMultipurpose from '../assets/multipurposeA-hall-amenities-virar.webp';
import amenityPlay from '../assets/playA-kids-play-area-virar.webp';
import amenityRooftop from '../assets/rooftopA-sky-high-amenities-virar.webp';
import amenitySwim from '../assets/swimmingA-swimming-pool-virar.webp';

// Skyrise Elevation Images
import skyriseElev1 from '../assets/skriseElevationsNew/skye1-elevation-virar-west.webp';
import skyriseElev2 from '../assets/skriseElevationsNew/skye8-elevation-virar-west.webp';
import skyriseElev3 from '../assets/skriseElevationsNew/skye3-elevation-virar-west.webp';
import skyriseElev4 from '../assets/skriseElevationsNew/skye4-elevation-virar-west.webp';
import skyriseElev5 from '../assets/skriseElevationsNew/skye5-elevation-virar-west.webp';
import skyriseElev6 from '../assets/skriseElevationsNew/skye6-elevation-virar-west.webp';
import skyriseElev7 from '../assets/skriseElevationsNew/skye7-elevation-virar-west.webp';
import skyriseElev8 from '../assets/skriseElevationsNew/skye9-elevation-virar-west.webp';

import srPodium1 from '../assets/skyrise podium/sp1-podium-amenities-virar.webp';
import srPodium3 from '../assets/skyrise podium/sp3-podium-amenities-virar.webp';
import srPodium5 from '../assets/skyrise podium/sp5-podium-amenities-virar.webp';
import srPodium6 from '../assets/skyrise podium/sp6-podium-amenities-virar.webp';
import srPodium8 from '../assets/skyrise podium/sp8-podium-amenities-virar.webp';

// Infinity Elevation Images
import infElev1 from '../assets/infinity elevations 2/WhatsApp Image 2026-08-29 at 12.10.23 PM.webp';
import infElev2 from '../assets/infinity elevations 2/WhatsApp Image 2026-08-29 at 12.52.44 PM (1).webp';
import infElev3 from '../assets/infinity elevations 2/WhatsApp Image 2026-08-29 at 12.52.44 PM.webp';
import infElev4 from '../assets/infinity elevations 2/WhatsApp Image 2026-08-29 at 12.52.45 PM (1).webp';
import infElev5 from '../assets/infinity elevations 2/WhatsApp Image 2026-08-29 at 12.52.45 PM (2).webp';
import infElev6 from '../assets/infinity elevations 2/WhatsApp Image 2026-08-29 at 12.52.45 PM.webp';
import infElev7 from '../assets/infinity elevations 2/WhatsApp Image 2026-08-29 at 1.00.47 PM.webp';
import infElev8 from '../assets/infinity elevations 2/WhatsApp Image 2026-08-29 at 1.05.17 PM.webp';

// Infinity Podium Images
import infPodium1 from '../assets/infinity podium/ip1.webp';
import infPodium2 from '../assets/infinity podium/ip2.webp';
import infPodium3 from '../assets/infinity podium/ip3.webp';
import infPodium4 from '../assets/infinity podium/ip4.webp';
import infPodium5 from '../assets/infinity podium/ip5.webp';
import infPodium6 from '../assets/infinity podium/ip6.webp';
import infPodium7 from '../assets/infinity podium/ip7.webp';
import infPodium8 from '../assets/infinity podium/ip8.webp';

// Sky Heights Elevation Images
import skyheightElev1 from '../assets/skyHeightsElevations/WhatsApp Image 2026-08-31 at 3.18.57 PM (1).webp';
import skyheightElev2 from '../assets/skyHeightsElevations/WhatsApp Image 2026-08-31 at 3.18.57 PM (2).webp';
import skyheightElev3 from '../assets/skyHeightsElevations/WhatsApp Image 2026-08-31 at 3.18.57 PM.webp';
import skyheightElev4 from '../assets/skyHeightsElevations/WhatsApp Image 2026-08-31 at 3.18.58 PM (1).webp';
import skyheightElev5 from '../assets/skyHeightsElevations/WhatsApp Image 2026-08-31 at 3.18.58 PM.webp';
import skyheightElev6 from '../assets/skyHeightsElevations/WhatsApp Image 2026-08-31 at 3.18.59 PM.webp';
import skyheightElev7 from '../assets/skyHeightsElevations/WhatsApp Image 2026-08-31 at 3.25.00 PM.webp';
import skyheightElev8 from '../assets/skyHeightsElevations/WhatsApp Image 2026-08-31 at 3.50.04 PM.webp';

// Sky Heights Gallery Images
import shGallery1 from '../assets/skyheights/sky heights rooms/sh-room-1.webp';
import shGallery2 from '../assets/skyheights/sky heights rooms/sh-room-2.webp';
import shGallery3 from '../assets/skyheights/sky heights rooms/sh-room-3.webp';
import shGallery4 from '../assets/skyheights/sky heights rooms/sh-room-4.webp';
import shGallery5 from '../assets/skyheights/sky heights rooms/sh-room-5.webp';
import shGallery6 from '../assets/skyheights/sky heights rooms/sh-room-6.webp';

// Skyrise Rooftop Amenities
import skyr1 from '../assets/skyriseRooftop/skyr1-rooftop-amenities-virar.webp';
import skyr2 from '../assets/skyriseRooftop/skyr2-rooftop-amenities-virar.webp';
import skyr3 from '../assets/skyriseRooftop/skyr3-rooftop-amenities-virar.webp';
import skyr4 from '../assets/skyriseRooftop/skyr4-rooftop-amenities-virar.webp';
import skyr5 from '../assets/skyriseRooftop/skyr5-rooftop-amenities-virar.webp';
import skyr6 from '../assets/skyriseRooftop/skyr6-rooftop-amenities-virar.webp';
import skyr7 from '../assets/skyriseRooftop/skyr7-rooftop-amenities-virar.webp';

// Sky Heights Rooftop Amenities
import shRooftop1 from '../assets/skyheights/skyheights rooftop/sh-rooftop-1.webp';
import shRooftop2 from '../assets/skyheights/skyheights rooftop/sh-rooftop-2.webp';
import shRooftop3 from '../assets/skyheights/skyheights rooftop/sh-rooftop-3.webp';
import shRooftop4 from '../assets/skyheights/skyheights rooftop/sh-rooftop-4.webp';
import shRooftop5 from '../assets/skyheights/skyheights rooftop/sh-rooftop-5.webp';
import shRooftop6 from '../assets/skyheights/skyheights rooftop/sh-rooftop-6.webp';

// Sky Heights Podium Amenities
import shPodium1 from '../assets/skyheights/skyheights podium amenities/sh-podium-1.webp';
import shPodium4 from '../assets/skyheights/skyheights podium amenities/sh-podium-4.webp';

// Sky Heights Amenities
import shAmenity1 from '../assets/skyheights/sky heights amenities/sh-amenity-1.webp';
import shAmenity2 from '../assets/skyheights/sky heights amenities/sh-amenity-2.webp';
import shAmenity3 from '../assets/skyheights/sky heights amenities/sh-amenity-3.webp';
import shAmenity4 from '../assets/skyheights/sky heights amenities/sh-amenity-4.webp';
import shAmenity5 from '../assets/skyheights/sky heights amenities/sh-amenity-5.webp';
import shAmenity6 from '../assets/skyheights/sky heights amenities/sh-amenity-6.webp';

const projectOverviewMap: Record<string, string> = {
  'sky-heights': skyheightOverviewImage,
  infinity: infElev4,
  skyrise: skyriseElev6,
};

const amenityImageMap: Record<string, string> = {
  'Grand Entrance Lobby': amenityLobby,
  'Swimming Pool & Deck': amenitySwim,
  'Fully-Equipped Gymnasium': amenityGym,
  'Landscaped Podium Garden': amenityLandscape,
  'Children\'s Play Area': amenityPlay,
  'Multipurpose Community Hall': amenityMultipurpose,
  'Indoor Games & Library': amenityIndoor,
  'Rooftop Sky Lounge': amenityRooftop
};

// function ReraDetailsWidget({ project }: { project: any }) {
//   const [isExpanded, setIsExpanded] = useState(false);

//   const toggleExpand = () => {
//     setIsExpanded(!isExpanded);
//   };

//   return (
//     <div className="absolute top-[82px] right-0 z-[40]">
//       {/* The Expandable Panel */}
//       <div
//         className={`
//           text-white shadow-lg transition-all duration-300 ease-in-out overflow-hidden origin-top-right
//           w-[280px] sm:w-[320px] /* Fixed width for both states to prevent leftward movement */
//           border border-white/10 backdrop-blur-[14px]
//           ${isExpanded ? 'h-[420px] p-6 bg-black/40' : 'h-[50px] cursor-pointer bg-black/15 hover:bg-black/25'}
//         `}
//         onClick={!isExpanded ? toggleExpand : undefined}
//       >
//         {/* Collapsed State Content */}
//         <div
//           className={`h-[50px] flex items-center justify-center transition-opacity duration-200 absolute top-0 left-0 right-0
//             ${isExpanded ? 'opacity-0 pointer-events-none' : 'opacity-100'}
//           `}
//         >
//           <span className="text-xs sm:text-sm tracking-[0.1em] font-medium text-white/90">MAHARERA DETAILS</span>
//         </div>

//         {/* Expanded State Content */}
//         <div
//           className={`flex flex-col items-center pt-2 transition-opacity duration-500 delay-100
//             ${isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'}
//           `}
//         >
//           {/* Close Button */}
//           <button
//             onClick={toggleExpand}
//             className="absolute top-4 right-4 p-1 rounded-full border border-white/40 hover:bg-white/10 transition-colors"
//             aria-label="Close details"
//           >
//             <X size={16} strokeWidth={1.5} className="text-white/80" />
//           </button>

//           {/* Logo Area */}
//           <div className="mt-4 mb-4 flex flex-col items-center text-center">
//             <h2 className="text-xl sm:text-2xl tracking-[0.2em] font-light mb-1 uppercase">{project.name}</h2>
//             <p className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-white/80">{project.location.split(',')[0]}</p>
//           </div>

//           {/* QR Code Container */}
//           <div className="bg-white p-2 mb-4 rounded-sm">
//             <img
//               src={qrSample}
//               alt="RERA QR Code"
//               className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
//             />
//           </div>

//           {/* Registration Details */}
//           <div className="text-center mb-6 flex flex-col gap-1">
//             <p className="text-[10px] sm:text-xs uppercase tracking-[0.1em] text-white/90">RERA Registration Number</p>
//             <p className="text-sm sm:text-lg tracking-widest font-light">{project.rera || 'N/A'}</p>
//           </div>

//           {/* Link */}
//           <a
//             href="https://maharera.mahaonline.gov.in/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-xs sm:text-sm tracking-[0.1em] pb-1 border-b border-white hover:text-white/80 hover:border-white/80 transition-colors"
//           >
//             MAHARERA WEBSITE
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// }

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const initialProject = findProjectBySlug(slug);
  const [project, setProject] = useState(initialProject);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [lightbox, setLightbox] = useState<{ images: string[], index: number } | null>(null);

  const [showFloater, setShowFloater] = useState(false);
  const [hasClosedFloater, setHasClosedFloater] = useState(false);
  const [isManualFloater, setIsManualFloater] = useState(false);
  const [isContactVisible, setIsContactVisible] = useState(false);
  const [isBrochureDrawerOpen, setIsBrochureDrawerOpen] = useState(false);
  const [brochureFormSubmitted, setBrochureFormSubmitted] = useState(false);
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [isBrochureSubmitting, setIsBrochureSubmitting] = useState(false);
  const contactRef = useRef<HTMLElement>(null);
  const [activeAmenityTab, setActiveAmenityTab] = useState<'Project Elevation' | 'Podium Amenities' | 'Rooftop Amenities' | 'Clubhouse Amenities'>(initialProject?.slug === 'skyrise' ? 'Clubhouse Amenities' : 'Podium Amenities');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [activeEnquiryProject, setActiveEnquiryProject] = useState<{ name: string; apiKey: string } | null>(
    initialProject ? { name: initialProject.name, apiKey: getProjectApiKey(initialProject.slug) || initialProject.slug } : null
  );
  const [enquiryReference, setEnquiryReference] = useState<string | null>(null);
  const [brochureReference, setBrochureReference] = useState<string | null>(null);

  useEffect(() => {
    const resolved = findProjectBySlug(slug);
    if (slug && resolved && slug !== resolved.routeSlug) {
      navigate(`/projects/${resolved.routeSlug}`, { replace: true });
      return;
    }
    setProject(resolved);
    setActiveEnquiryProject(
      resolved ? { name: resolved.name, apiKey: getProjectApiKey(resolved.slug) || resolved.slug } : null
    );
    setFormSubmitted(false);
    setEnquiryReference(null);
    setLightbox(null);
    setShowFloater(false);
    setHasClosedFloater(false);
    setIsManualFloater(false);
    setIsBrochureDrawerOpen(false);
    setBrochureFormSubmitted(false);
    setBrochureReference(null);
    setActiveAmenityTab(resolved?.slug === 'skyrise' ? 'Clubhouse Amenities' : 'Podium Amenities');
    window.scrollTo(0, 0);
  }, [slug, navigate]);

  useEffect(() => {
    if (isBrochureDrawerOpen || lightbox !== null || formSubmitted) return;
    if (!showFloater || hasClosedFloater) {
      const delay = (!showFloater && !hasClosedFloater) ? 30000 : 60000;
      const timer = setTimeout(() => {
        const activeTag = document.activeElement?.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') {
          return;
        }
        setShowFloater(true);
        setHasClosedFloater(false);
        setIsManualFloater(false);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [showFloater, hasClosedFloater, isBrochureDrawerOpen, lightbox, formSubmitted]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsContactVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    if (contactRef.current) {
      observer.observe(contactRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // Prevent scrolling when a modal or floater is open
  useEffect(() => {
    const isModalOpen = (showFloater && !hasClosedFloater && !isContactVisible) || isBrochureDrawerOpen || lightbox !== null;
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [showFloater, hasClosedFloater, isContactVisible, isBrochureDrawerOpen, lightbox]);

  if (!project) {
    return (
      <div className="py-20 text-center bg-ivory text-ink">
        <h2 className="font-serif text-3xl mb-4">Project Not Found</h2>
        <Link to="/" className="text-brass-deep hover:underline text-sm font-semibold">
          Return to Home
        </Link>
      </div>
    );
  }

  const heroImage = projectHeroMap[project.slug];

  const projectApiKey = getProjectApiKey(project.slug) || project.slug;

  const openBrochureDrawer = () => {
    setShowFloater(false);
    setHasClosedFloater(true);
    setIsBrochureDrawerOpen(true);
  };

  const openEnquiryFloater = (targetProject?: { name: string; apiKey: string }) => {
    const nextProject = targetProject || { name: project.name, apiKey: projectApiKey };
    if (activeEnquiryProject?.apiKey !== nextProject.apiKey) {
      setFormSubmitted(false);
      setEnquiryReference(null);
    }
    setActiveEnquiryProject(nextProject);
    setIsBrochureDrawerOpen(false);
    setShowFloater(true);
    setHasClosedFloater(false);
    setIsManualFloater(true);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>, forcePageProject = false) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const fullName = (formData.get('name') as string)?.trim() || '';
    const mobileNumber = (formData.get('mobile_number') as string)?.trim() || '';
    const email = (formData.get('email') as string)?.trim() || '';

    const validationError = validateLeadFields({ fullName, mobileNumber, email });
    if (validationError) {
      toast.error(validationError);
      return;
    }

    const targetApiKey = forcePageProject ? projectApiKey : (activeEnquiryProject?.apiKey || projectApiKey);

    try {
      setIsFormSubmitting(true);
      const res = await requestCallbackAxios({
        fullName,
        email,
        mobileNumber,
        project: targetApiKey,
      });
      toast.success(res?.message || 'Callback requested successfully!');
      setEnquiryReference(extractLeadReference(res));
      setFormSubmitted(true);
      form.reset();
    } catch (err: any) {
      console.error('Callback request error:', err);
      const msg = extractErrorMessage(err, 'Failed to submit callback request. Please try again.');
      toast.error(msg);
    } finally {
      setIsFormSubmitting(false);
    }
  };

  const handleBrochureSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const fullName = (formData.get('name') as string)?.trim() || '';
    const mobileNumber = (formData.get('mobile_number') as string)?.trim() || '';
    const email = (formData.get('email') as string)?.trim() || '';

    const validationError = validateLeadFields({ fullName, mobileNumber, email });
    if (validationError) {
      toast.error(validationError);
      return;
    }

    try {
      setIsBrochureSubmitting(true);
      const res = await downloadBrochureAxios({
        fullName,
        email,
        mobileNumber,
        project: projectApiKey,
      });
      toast.success(res?.message || 'Brochure request submitted successfully!');
      setBrochureReference(extractLeadReference(res));
      setBrochureFormSubmitted(true);
      form.reset();
      const brochurePdfUrl = res?.data?.brochureUrl || res?.brochureUrl || res?.data?.url;
      if (typeof brochurePdfUrl === 'string' && brochurePdfUrl.trim()) {
        window.open(brochurePdfUrl, '_blank', 'noopener,noreferrer');
      }
    } catch (err: any) {
      console.error('Brochure request error:', err);
      const msg = extractErrorMessage(err, 'Failed to submit brochure request. Please try again.');
      toast.error(msg);
    } finally {
      setIsBrochureSubmitting(false);
    }
  };

  return (
    <div className="bg-ivory text-ink">
      <div className="flex flex-col">
        {/* 1. PROJECT HERO */}
        <section className="hero relative w-full min-h-[70svh] lg:min-h-0 lg:aspect-[16/7] flex items-end overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            {project.slug === 'infinity' ? (
              <HeroVideo desktop={infinityHeroVideo} mobile={infinityHeroVideoMobile} poster={heroImage} />
            ) : project.slug === 'sky-heights' ? (
              <HeroVideo desktop={skyHeightsHeroVideo} mobile={skyHeightsHeroVideoMobile} poster={heroImage} />
            ) : project.slug === 'skyrise' ? (
              <HeroVideo desktop={skyriseHeroVideo} mobile={skyriseHeroVideoMobile} poster={heroImage} />
            ) : (
              <img
                src={heroImage}
                alt={project.name}
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-pine via-pine/40 to-pine/10" />
          </div>

          {/* <ReraDetailsWidget project={project} /> */}

          {/* Hero Title & Breadcrumb */}
          <div className="wrap-widescreen relative z-10 w-full text-ivory pb-12 hidden lg:block">
            <h1 className="font-serif text-5xl sm:text-6xl font-light tracking-tight mb-3">
              {project.name}
            </h1>
            <div className="flex items-center gap-2 text-sm text-ivory/90 font-medium pb-8">
              <MapPin className="w-4 h-4 text-brass-bright" />
              <span>{project.location}</span>
            </div>
          </div>
        </section>

        {/* 2. FACTS SUMMARY STRIP */}
        <section className="stats relative z-20">
          <div className="wrap-widescreen">
            <div className="grid grid-cols-1 lg:grid-cols-3">

              {/* Mobile Project Title & Location */}
              <div className="py-8 px-4 flex flex-col justify-center items-center text-center border-b border-line-light bg-[var(--color-ivory)] lg:hidden">
                <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-tight mb-3 text-brass-deep">
                  {project.name}
                </h1>
                <div className="text-[11px] sm:text-sm text-ink-soft font-medium max-w-[280px] sm:max-w-sm mx-auto text-center leading-relaxed">
                  <MapPin className="w-3.5 h-3.5 text-brass-deep inline-block align-text-top mr-1" style={{ marginTop: '2px' }} />
                  {project.location}
                </div>
              </div>

              <div className="py-8 lg:py-14 px-2 lg:px-4 flex flex-col justify-center items-center text-center border-b lg:border-r border-line-light bg-[var(--color-ivory)]">
                <div className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-ink-soft mt-2 lg:mt-4">Configuration</div>
                <div className="font-serif font-light text-brass-deep leading-tight text-xl sm:text-2xl lg:text-3xl">{project.config}</div>
              </div>

              <div className="py-8 lg:py-14 px-2 lg:px-4 flex flex-col justify-center items-center text-center border-b lg:border-r border-line-light bg-[var(--color-ivory)]">
                <div className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-ink-soft mt-2 lg:mt-4">Carpet Area Ranging From</div>
                <div className="font-serif font-light text-brass-deep leading-tight text-xl sm:text-2xl lg:text-3xl">{project.carpetAreaRange}</div>
              </div>

              <div className="py-8 lg:py-14 px-2 lg:px-4 flex flex-col justify-center items-center text-center border-b border-line-light bg-[var(--color-ivory)]">
                <div className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-ink-soft mt-2 lg:mt-4">Possession</div>
                <div className="font-serif font-light text-brass-deep leading-tight text-xl sm:text-2xl lg:text-3xl">{project.status}</div>
              </div>


              <div className="py-8 lg:py-14 px-2 lg:px-4 flex flex-col justify-center items-center text-center border-b lg:border-b-0 lg:border-r border-line-light bg-[var(--color-ivory)]">
                <div className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-ink-soft mt-2 lg:mt-4">Amenities</div>
                <div className="font-serif text-brass-deep flex items-baseline justify-center gap-1.5 mt-1">
                  <span className="text-4xl sm:text-5xl lg:text-5xl font-normal leading-none">50+</span>
                  <span className="text-lg sm:text-xl lg:text-2xl font-light">Premium Amenities</span>
                </div>
              </div>

              <div className="py-8 lg:py-14 px-2 lg:px-4 flex flex-col justify-center items-center text-center border-b lg:border-b-0 lg:border-r border-line-light bg-[var(--color-ivory)]">
                <div className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-ink-soft mt-2 lg:mt-4">Offer Price</div>
                <div className="font-serif font-light text-brass-deep leading-tight text-xl sm:text-2xl lg:text-3xl">{project.startingPrice}</div>
              </div>


              <div className="lg:col-span-1 bg-[var(--color-ivory)] text-ink flex flex-row items-center justify-center py-10 lg:py-4 px-2 gap-4 sm:gap-6">
                <div className="flex flex-col items-center lg:items-end justify-center text-center lg:text-right">
                  <div className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-ink-soft">Maharera Details</div>
                  <div className="font-serif font-light text-brass-deep leading-tight text-xl sm:text-2xl lg:text-3xl mt-1">{project.rera}</div>
                  <div className="text-[9px] sm:text-[10px] text-ink-soft tracking-wide mt-2">
                    https://maharera.maharashtra.gov.in/
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 bg-white border border-line-light p-1.5 flex items-center justify-center rounded-sm shadow-sm">
                    {projectQrMap[project.slug] ? (
                      <img src={projectQrMap[project.slug]} alt={`MahaRERA QR Code for ${project.name}`} className="w-full h-full object-contain mix-blend-multiply" />
                    ) : (
                      <div className="text-black/50 text-sm tracking-wider">No QR</div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>

      {/* 2. OVERVIEW */}
      <section id="overview" className="section story pt-24 pb-12">
        <div className="wrap-widescreen story-grid items-start lg:items-stretch">
          <div>
            <div className="section-head !mb-4 lg:!mb-6">
              <span className="eyebrow">Overview</span>
              <h2 className="serif">{project.overviewTitle}</h2>
            </div>
            <p className="text-sm md:text-base text-ink-soft leading-relaxed font-light mb-4 !max-w-none">
              {project.overviewText1}
            </p>
            <p className="text-sm md:text-base text-ink-soft leading-relaxed font-light mb-10 !max-w-none">
              {project.overviewText2}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
              {(project.overviewFeatures || [
                { title: "Landscaped Gardens", desc: "Lush green spaces to unwind in", icon: "Leaf" },
                { title: "Fitness Zones", desc: "State-of-the-art equipment", icon: "Dumbbell" },
                { title: "Podium Parking", desc: "Dedicated covered parking spaces", icon: "Car" },
                { title: "Sky Deck Views", desc: "Panoramic vistas from the rooftop", icon: "Sun" }
              ]).map((feat, idx) => {
                const IconComponent = iconComponents[feat.icon] || Leaf;
                return (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-line-light flex items-center justify-center shrink-0 text-pine mt-0.5">
                      <IconComponent className="w-6 h-6" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-ink mb-1">{feat.title}</h4>
                      <p className="text-[14px] text-ink-soft font-medium">{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Asymmetric Image Grid */}
          <div className="flex flex-col gap-1 md:gap-2 h-full mt-10 lg:mt-0 cursor-pointer">
            <div className="w-full h-full bg-line-light overflow-hidden relative group">
              <img src={projectOverviewMap[project.slug] || galleryMap[project.gallery[0]]} alt="Overview" className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
            </div>
          </div>

        </div>
      </section>

      {/* 3. AMENITIES */}
      <section id="amenities" className="section pt-24 pb-24 bg-ivory">
        <div className="wrap-widescreen">
          <div className="section-head mb-10">
            <span className="eyebrow">Lifestyle</span>
            <h2 className="serif mt-2">Amenities Designed for <em>Every Generation</em></h2>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-3 md:gap-4 mb-10 justify-center md:justify-start">
            {['Project Elevation', project.slug === 'skyrise' ? 'Clubhouse Amenities' : 'Podium Amenities', ...(project.slug === 'infinity' ? [] : ['Rooftop Amenities'])].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveAmenityTab(tab as any)}
                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${activeAmenityTab === tab
                  ? 'bg-brass-deep text-white shadow-md'
                  : 'bg-white border border-line-light text-ink hover:border-brass-deep hover:text-brass-deep'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-1">
            {(() => {
              const currentTabItems = Array.from({ length: 8 }).map((_, idx) => {
                let imageSrc = project.slug === 'sky-heights' ? '' : `https://placehold.co/600x600/e2e0d8/8a867d?text=${project.slug}+${activeAmenityTab.split(' ')[0]}+${idx + 1}`;
                let displayText = project.slug === 'sky-heights' ? '' : `${activeAmenityTab} ${idx + 1}`;

                if (activeAmenityTab === 'Project Elevation' && project.slug === 'infinity') {
                  const elevImages = [
                    { src: infElev1, text: 'Perspective Elevation' },
                    { src: infElev2, text: 'Podium Top View' },
                    { src: infElev3, text: 'Front Elevation' },
                    { src: infElev4, text: 'Podium Layout' },
                    { src: infElev5, text: "Bird's Eye View" },
                    { src: infElev6, text: 'Majestic Front View' },
                    { src: infElev7, text: 'Corner Elevation' },
                    { src: infElev8, text: 'Retail & Commercial Spaces' },
                  ];
                  if (elevImages[idx]) {
                    imageSrc = elevImages[idx].src;
                    displayText = elevImages[idx].text;
                  }
                }

                if (activeAmenityTab === 'Project Elevation' && project.slug === 'skyrise') {
                  const elevImages = [
                    { src: skyriseElev1, text: 'Street View' },
                    { src: skyriseElev2, text: 'Front Elevation' },
                    { src: skyriseElev3, text: 'Side Elevation' },
                    { src: skyriseElev4, text: 'Podium Layout View' },
                    { src: skyriseElev5, text: 'Terrace Seating Area' },
                    { src: skyriseElev6, text: 'Bird\'s Eye View' },
                    { src: skyriseElev7, text: 'Grand Entrance Gate' },
                    { src: skyriseElev8, text: 'Perspective View' },
                  ];
                  if (elevImages[idx]) {
                    imageSrc = elevImages[idx].src;
                    displayText = elevImages[idx].text;
                  }
                }

                if (activeAmenityTab === 'Project Elevation' && project.slug === 'sky-heights') {
                  const elevImages = [
                    { src: skyheightElev1, text: 'Elevation View 1' },
                    { src: skyheightElev2, text: 'Elevation View 2' },
                    { src: skyheightElev3, text: 'Elevation View 3' },
                    { src: skyheightElev4, text: 'Elevation View 4' },
                    { src: skyheightElev5, text: 'Elevation View 5' },
                    { src: skyheightElev6, text: 'Elevation View 6' },
                    { src: skyheightElev7, text: 'Elevation View 7' },
                    { src: skyheightElev8, text: 'Elevation View 8' },
                  ];
                  if (elevImages[idx]) {
                    imageSrc = elevImages[idx].src;
                    displayText = elevImages[idx].text;
                  }
                }

                if (activeAmenityTab === 'Podium Amenities' && project.slug === 'sky-heights') {
                  const podiumImages = [
                    { src: shPodium1, text: 'Podium Amenity 1' },
                    { src: shAmenity5, text: 'Amenity 5' },
                    { src: shAmenity6, text: 'Amenity 6' },
                    { src: shPodium4, text: 'Podium Amenity 4' },
                    { src: shAmenity1, text: 'Amenity 1' },
                    { src: shAmenity2, text: 'Amenity 2' },
                    { src: shAmenity3, text: 'Amenity 3' },
                    { src: shAmenity4, text: 'Amenity 4' },
                  ];
                  if (podiumImages[idx] && podiumImages[idx].src) {
                    imageSrc = podiumImages[idx].src;
                    displayText = podiumImages[idx].text;
                  }
                } else if (activeAmenityTab === 'Podium Amenities' && project.slug === 'infinity') {
                  const podiumImages = [
                    { src: infPodium1, text: 'Multipurpose Court' },
                    { src: infPodium2, text: 'BBQ & Outdoor Dining' },
                    { src: infPodium3, text: 'Central Lawn' },
                    { src: infPodium4, text: 'Kids Play Area' },
                    { src: infPodium5, text: 'Jogging Track' },
                    { src: infPodium6, text: 'Pickleball Court' },
                    { src: infPodium7, text: 'Yoga & Meditation Deck' },
                    { src: infPodium8, text: 'The Residence Gym' },
                  ];
                  if (podiumImages[idx]) {
                    imageSrc = podiumImages[idx].src;
                    displayText = podiumImages[idx].text;
                  }
                } else if (activeAmenityTab === 'Clubhouse Amenities' && project.slug === 'skyrise') {
                  const podiumImages = [
                    { src: srPodium1, text: 'Box Cricket' },
                    { src: srPodium3, text: 'Multilevel Parking' },
                    { src: srPodium5, text: 'Fully-Equipped Gymnasium' },
                    { src: srPodium6, text: 'Table Tennis' },
                    { src: srPodium8, text: 'Grand Entrance Lobby' },
                  ];
                  if (podiumImages[idx]) {
                    imageSrc = podiumImages[idx].src;
                    displayText = podiumImages[idx].text;
                  } else {
                    imageSrc = '';
                    displayText = '';
                  }
                } else if (activeAmenityTab === 'Podium Amenities' && project.amenities[idx]) {
                  displayText = project.amenities[idx];
                  imageSrc = amenityImageMap[displayText] || imageSrc;
                }

                if (activeAmenityTab === 'Rooftop Amenities' && project.slug === 'skyrise') {
                  const rooftopImages = [
                    { src: skyr1, text: 'Rooftop Amenity 1' },
                    { src: skyr2, text: 'Rooftop Amenity 2' },
                    { src: skyr3, text: 'Rooftop Amenity 3' },
                    { src: skyr4, text: 'Rooftop Amenity 4' },
                    { src: skyr5, text: 'Rooftop Amenity 5' },
                    { src: skyr6, text: 'Rooftop Amenity 6' },
                    { src: skyr7, text: 'Rooftop Amenity 7' },
                  ];
                  if (rooftopImages[idx]) {
                    imageSrc = rooftopImages[idx].src;
                    displayText = rooftopImages[idx].text;
                  } else {
                    imageSrc = '';
                    displayText = '';
                  }
                }

                if (activeAmenityTab === 'Rooftop Amenities' && project.slug === 'sky-heights') {
                  const rooftopImages = [
                    { src: shRooftop1, text: 'Rooftop Amenity 1' },
                    { src: shRooftop2, text: 'Rooftop Amenity 2' },
                    { src: shRooftop3, text: 'Rooftop Amenity 3' },
                    { src: shRooftop4, text: 'Rooftop Amenity 4' },
                    { src: shRooftop5, text: 'Rooftop Amenity 5' },
                    { src: shRooftop6, text: 'Rooftop Amenity 6' },
                  ];
                  if (rooftopImages[idx] && rooftopImages[idx].src) {
                    imageSrc = rooftopImages[idx].src;
                    displayText = rooftopImages[idx].text;
                  }
                }

                return { imageSrc, displayText };
              }).filter(item => item.imageSrc !== '');

              const currentImagesForLightbox = currentTabItems.map(item => item.imageSrc);

              return currentTabItems.map((item, idx) => {
                let spanClass = 'col-span-1';
                let heightClass = 'h-[250px] lg:h-[320px]';

                if (currentTabItems.length === 7) {
                  if (idx === 0) spanClass = 'col-span-1 md:col-span-2';
                  else if (idx === 1) spanClass = 'col-span-1 md:col-span-1';
                  else if (idx === 2) spanClass = 'col-span-1 md:col-span-1';
                  else spanClass = 'col-span-1 md:col-span-2';
                } else if (currentTabItems.length === 5) {
                  if (idx === 0) spanClass = 'col-span-1 md:col-span-2';
                  else if (idx === 1) spanClass = 'col-span-1 md:col-span-1';
                  else if (idx === 2) spanClass = 'col-span-1 md:col-span-1';
                  else if (idx === 3) spanClass = 'col-span-1 md:col-span-2';
                  else spanClass = 'col-span-1 md:col-span-2';
                } else {
                  const patternIdx = idx % 8;
                  if (patternIdx === 0) spanClass = 'col-span-1 md:col-span-2';
                  else if (patternIdx === 1) spanClass = 'col-span-1 md:col-span-1';
                  else if (patternIdx === 2) spanClass = 'col-span-1 md:col-span-1';
                  else if (patternIdx === 3) spanClass = 'col-span-1 md:col-span-1';
                  else if (patternIdx === 4) spanClass = 'col-span-1 md:col-span-1';
                  else if (patternIdx === 5) {
                    if (currentTabItems.length >= idx + 3) {
                      spanClass = 'col-span-1 md:col-span-2 md:row-span-2';
                      heightClass = 'h-[250px] md:h-[504px] lg:h-[644px]';
                    } else {
                      spanClass = 'col-span-1 md:col-span-2';
                    }
                  }
                  else if (patternIdx === 6) spanClass = 'col-span-1 md:col-span-1';
                  else if (patternIdx === 7) spanClass = 'col-span-1 md:col-span-1';
                }

                return (
                  <motion.div
                    key={`${activeAmenityTab}-${idx}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    onClick={() => setLightbox({ images: currentImagesForLightbox, index: idx })}
                    className={`relative overflow-hidden group bg-line-light cursor-zoom-in ${spanClass} ${heightClass}`}
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.displayText}
                      className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
                  </motion.div>
                );
              });
            })()}
          </div>
          <p className="text-[10px] md:text-xs text-ink/50 mt-4 text-right md:whitespace-nowrap">*Images shown are computer-generated artist impressions for representational purposes only.</p>
        </div>
      </section>

      {/* 4. CONFIGURATIONS */}
      <section id="configurations" className="section pt-24 pb-24 bg-paper">
        <div className="wrap-widescreen">
          <div className="mb-14">
            <div className="section-head mb-0 max-w-full text-left">
              <span className="eyebrow">Plans & Pricing</span>
              <h2 className="serif">Configurations & Indicative <em>Pricing</em></h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.pricing.map((p, idx) => (
              <div
                key={idx}
                className="bg-ivory border border-line-light flex flex-col cursor-pointer group hover:shadow-xl transition-shadow duration-300"
                onClick={() => {
                  const images = project.pricing.map(p => getLayoutImage(project.slug, p.type)).filter(Boolean);
                  const imgIdx = images.indexOf(getLayoutImage(project.slug, p.type));
                  setLightbox({ images, index: imgIdx >= 0 ? imgIdx : 0 });
                }}
              >
                {/* Image Area */}
                <div className="w-full relative overflow-hidden border-b border-line-light bg-ivory">

                  <img
                    src={getLayoutImage(project.slug, p.type)}
                    alt={`${p.type} Floor Plan`}
                    className="w-full h-auto object-contain group-hover:scale-[1.03] transition-transform duration-700 block"
                  />
                </div>

                {/* Details Area */}
                <div className="flex flex-col bg-ivory">
                  <div className="grid grid-cols-2 border-b border-line-light">
                    <div className="py-6 px-2 flex flex-col justify-center items-center text-center border-r border-line-light">
                      <div className="text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-ink-soft mb-1.5">Configuration</div>
                      <div className="font-serif font-light text-brass-deep leading-tight text-xl sm:text-2xl">{p.type}</div>
                    </div>
                    <div className="py-6 px-2 flex flex-col justify-center items-center text-center">
                      <div className="text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-ink-soft mb-1.5">Carpet Area</div>
                      <div className="font-serif font-light text-brass-deep leading-tight text-xl sm:text-2xl">
                        {p.carpetArea.replace(/sq\.ft/i, '').trim()} <span className="text-base sm:text-lg">sq.ft</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-5 md:p-6 flex justify-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowFloater(true);
                        setHasClosedFloater(false);
                        setIsManualFloater(true);
                      }}
                      className="pcta-btn btn-enquire"
                      style={{ width: '100%', padding: '12px 20px', minHeight: '44px' }}
                    >
                      <span>Price On Request</span>
                      <span className="arr">→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-taupe italic mt-10 text-center w-full">
            *Prices and areas are indicative, exclusive of government taxes and other statutory charges, and subject to change.
          </p>
        </div>
      </section>

      {/* 5. SPECIFICATIONS
      <section id="specifications" className="section pt-24 pb-24 bg-ivory">
        <div className="wrap-widescreen max-w-4xl mx-auto">
          <div className="section-head mb-14">
            <span className="eyebrow">Specifications</span>
            <h2 className="serif mt-2">Built with Quality That Lasts</h2>
          </div>
          <div className="grid gap-y-2 border-t border-line pt-6">
            {project.specifications.map((spec, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-4 border-b border-line text-sm font-medium gap-2">
                <span className="text-taupe uppercase tracking-wider text-xs">{spec.key}</span>
                <span className="text-ink sm:text-right">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* 6. LOCATION */}
      <section id="location" className="section pt-24 pb-24 bg-ivory">
        <div className="wrap-widescreen max-w-6xl mx-auto">
          <div className="section-head mb-14">
            <span className="eyebrow">Location Advantages</span>
            <h2 className="serif mt-2">Connected to <em>Everything</em></h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 lg:gap-16 items-start lg:items-stretch">
            <div className="lg:col-span-3 aspect-[4/3] lg:aspect-auto h-full w-full bg-white border border-line-light rounded-2xl overflow-hidden shadow-sm flex items-center justify-center relative">
              {(project as any).mapEmbedUrl ? (
                <iframe
                  src={(project as any).mapEmbedUrl}
                  className="w-full h-full border-0 absolute inset-0"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${project.name} Location Map`}
                ></iframe>
              ) : (
                <>
                  <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-60">
                    <rect width="600" height="400" fill="#F6F4EE" />
                    <rect x="0" y="150" width="600" height="70" fill="#bcd3dc" opacity=".5" />
                    <g stroke="#ddd3bf" strokeWidth="10">
                      <line x1="0" y1="90" x2="600" y2="90" />
                      <line x1="0" y1="300" x2="600" y2="300" />
                      <line x1="130" y1="0" x2="130" y2="400" />
                      <line x1="430" y1="0" x2="430" y2="400" />
                    </g>
                    <circle cx="300" cy="200" r="46" fill="#B68E3F" opacity=".18" />
                    <path d="M300 158 c-24 0 -40 18 -40 40 c0 30 40 64 40 64 c0 0 40 -34 40 -64 c0 -22 -16 -40 -40 -40Z" fill="#94762F" />
                    <circle cx="300" cy="198" r="15" fill="#F6F4EE" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col justify-center items-center gap-2 p-6 bg-pine/5 backdrop-blur-[1px] pointer-events-none">
                    <span className="font-serif text-sm font-semibold text-pine text-center">Agarwal Project Site Location</span>
                    <span className="text-[10px] text-taupe uppercase tracking-wider text-center">Gokul Sub-Region, Vasai-Virar, MH</span>
                  </div>
                </>
              )}
            </div>

            <div className="lg:col-span-2">
              <ul className="grid grid-cols-1 gap-4 font-medium">
                {[...project.connectivity].sort((a, b) => (parseInt(a.value) || 0) - (parseInt(b.value) || 0)).map((conn, idx) => {
                  let Icon = MapPin;
                  const k = conn.key.toLowerCase();
                  if (k.includes('station') || k.includes('train') || k.includes('metro')) Icon = Train;
                  else if (k.includes('highway') || k.includes('road')) Icon = Car;
                  else if (k.includes('school') || k.includes('college')) Icon = GraduationCap;
                  else if (k.includes('hospital')) Icon = Stethoscope;
                  else if (k.includes('shop') || k.includes('mall')) Icon = ShoppingBag;
                  else if (k.includes('restaurant') || k.includes('cafe')) Icon = Coffee;

                  return (
                    <li key={idx} className="flex items-center gap-5 p-5 rounded-2xl border border-line-light bg-white hover:border-brass-light transition-colors shadow-sm hover:shadow-md group cursor-default">
                      <div className="bg-paper p-3 rounded-full text-brass-deep group-hover:bg-brass-deep group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex flex-col flex-1">
                        <span className="text-ink text-[15px] font-bold">{conn.key}</span>
                        <span className="text-taupe font-medium text-sm mt-0.5">{conn.value}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GALLERY */}
      <section id="gallery" className="section pt-24 pb-24 bg-paper">
        <div className="wrap-widescreen">
          <div className="section-head mb-14">
            <span className="eyebrow">Gallery</span>
            <h2 className="serif tracking-tight" style={{ fontSize: 'min(6vw, clamp(2.1rem, 4.6vw, 3.6rem))' }}>A Closer Look at <br /><em>{project.name}</em></h2>
          </div>

          <div className="grid grid-cols-12 gap-1 md:gap-2">
            {project.gallery.map((imgName, idx) => {
              const imgAsset = galleryMap[imgName];

              let colSpan = 'col-span-12';
              if (idx < 3) colSpan = 'col-span-12 md:col-span-4'; // Top row
              else if (idx === 3) colSpan = 'col-span-12 md:col-span-3'; // Bottom left
              else if (idx === 4) colSpan = 'col-span-12 md:col-span-5'; // Bottom middle
              else if (idx === 5) colSpan = 'col-span-12 md:col-span-4'; // Bottom right
              else colSpan = 'col-span-12 md:col-span-4'; // Fallback

              return (
                <div
                  key={idx}
                  onClick={() => {
                    const images = project.gallery.map(img => galleryMap[img]);
                    setLightbox({ images, index: idx });
                  }}
                  className={`${colSpan} h-[250px] sm:h-[350px] lg:h-[420px] overflow-hidden cursor-zoom-in group relative bg-line-light`}
                >
                  <img
                    src={imgAsset}
                    alt={`Showcase ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
              );
            })}
          </div>
          <p className="text-[10px] md:text-xs text-ink/50 mt-4 text-right md:whitespace-nowrap">*Images shown are computer-generated artist impressions for representational purposes only.</p>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="section bg-ivory pt-24 pb-24" id="faq">
        <div className="wrap-widescreen">
          <div className="section-head">
            <span className="eyebrow">FAQ<span style={{ textTransform: 'lowercase', marginLeft: '-0.55em' }}>s</span></span>
            <h2 className="serif">Questions, <em>Answered</em></h2>
            <p>Everything you need to know before making <em className='text-brass font-bold'>{project.name}</em> your home.</p>
          </div>

          <div className="faq-wrap">
            {(project.faqs || defaultProjectFaqs).slice(0, showAllFaqs ? (project.faqs || defaultProjectFaqs).length : 7).map((item, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    className="faq-q"
                    aria-expanded={isOpen ? "true" : "false"}
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-ic" aria-hidden="true"></span>
                  </button>
                  <div
                    className="faq-a"
                    style={{
                      maxHeight: isOpen ? '500px' : '0px',
                      overflowY: isOpen ? 'auto' : 'hidden',
                      transition: 'max-height .45s var(--ease)',
                    }}
                  >
                    <div className="faq-a-inner" dangerouslySetInnerHTML={{ __html: item.a }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            {!showAllFaqs && (project.faqs || defaultProjectFaqs).length > 7 && (
              <button
                className="custom-read-more border-none bg-transparent cursor-pointer p-0 font-inherit"
                onClick={() => setShowAllFaqs(true)}
              >
                <span className="custom-read-more__label">Read More FAQ's</span>
                <span className="custom-read-more__icon">
                  <span className="custom-read-more__icon-small">
                    <svg viewBox="0 0 100 100">
                      <polygon points="33.7,95.8 27.8,90.5 63.9,50 27.8,9.5 33.7,4.2 74.6,50"></polygon>
                    </svg>
                  </span>
                  <span className="custom-read-more__icon-circle">
                    <svg viewBox="0 0 100 100">
                      <path className="bottomcircle" d="M18.2,18.2c17.6-17.6,46-17.6,63.6,0s17.6,46,0,63.6s-46,17.6-63.6,0"></path>
                      <path pathLength="100" className="topcircle" d="M18.2,18.2c17.6-17.6,46-17.6,63.6,0s17.6,46,0,63.6s-46,17.6-63.6,0"></path>
                    </svg>
                  </span>
                </span>
              </button>
            )}
            {showAllFaqs && (
              <button
                className="custom-read-more border-none bg-transparent cursor-pointer p-0 font-inherit"
                onClick={() => {
                  setShowAllFaqs(false);
                  const el = document.getElementById('faq');
                  if (el) {
                    const y = el.getBoundingClientRect().top + window.scrollY - 100;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                  }
                }}
              >
                <span className="custom-read-more__label">Show Less FAQ's</span>
                <span className="custom-read-more__icon">
                  <span className="custom-read-more__icon-small">
                    <svg viewBox="0 0 100 100">
                      <polygon points="33.7,95.8 27.8,90.5 63.9,50 27.8,9.5 33.7,4.2 74.6,50"></polygon>
                    </svg>
                  </span>
                  <span className="custom-read-more__icon-circle">
                    <svg viewBox="0 0 100 100">
                      <path className="bottomcircle" d="M18.2,18.2c17.6-17.6,46-17.6,63.6,0s17.6,46,0,63.6s-46,17.6-63.6,0"></path>
                      <path pathLength="100" className="topcircle" d="M18.2,18.2c17.6-17.6,46-17.6,63.6,0s17.6,46,0,63.6s-46,17.6-63.6,0"></path>
                    </svg>
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      {project.whyChoseUs && project.whyChoseUs.length > 0 && (
        <section id="highlights" className="section pt-24 bg-paper border-t border-line-light" style={{ paddingBottom: '24px' }}>
          <div className="wrap-widescreen">
            <div className="section-head mb-16 text-center max-w-2xl mx-auto">
              <span className="eyebrow">Highlights</span>
              <h2 className="serif mt-2">Why Choose <br /><em>{project.name}?</em></h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-8">
              {project.whyChoseUs.map((item, idx) => {
                const IconComponent = iconComponents[item.icon] || Leaf;
                return (
                  <div key={idx} className="flex flex-col items-center text-center px-2 group">
                    <div className="w-16 h-16 rounded-full bg-paper flex items-center justify-center text-brass-deep mb-5 shadow-sm border border-line-light transition-transform duration-500 group-hover:scale-110">
                      <IconComponent className="w-7 h-7" strokeWidth={1.5} />
                    </div>
                    <h4 className="font-serif text-[17px] md:text-lg font-medium text-ink mb-2.5">{item.title}</h4>
                    <p className="text-[13px] md:text-sm text-ink-soft leading-relaxed font-light">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            {project.slug === 'infinity' && (
              <p className="mt-14 text-center text-[11px] sm:text-xs text-ink-soft/80 leading-relaxed lg:whitespace-nowrap">
                Project is Mortgaged with and Funded by Bajaj Housing Finance Limited. No objection certificate/ permission to mortgage from Bajaj Housing Finance Limited will be provided for sale of flats
              </p>
            )}
          </div>
        </section>
      )}

      {/* OTHER ONGOING PROJECTS */}
      <section className="section py-24 bg-ivory border-t border-line-light overflow-hidden">
        <div className="wrap-widescreen relative">
          <div className="section-head mb-14 text-center max-w-2xl mx-auto flex flex-col items-center">
            <span className="eyebrow">Explore More</span>
            <h2 className="serif">Other  <em>Ongoing Projects</em></h2>
          </div>

          <div className="relative">
            {/* Grid Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12 pt-4">
              {projects.filter(p => p.slug !== project.slug).map(proj => {
                const imageSrc = projectHeroMap[proj.slug];
                const projectMeta = {
                  infinity: {
                    badge: 'Featured · Ready to Move',
                    location: 'Opp. D-Mart, New Viva College Road, Virar (W), MMR Mumbai',
                    tags: ['⁠Luxury Residences with Deck', '⁠Exclusive Jodi Flats', '⁠Grand Lifestyle Amenities', 'Prime Location']
                  },
                  skyrise: {
                    badge: 'Ready · OC Received',
                    location: 'Y.K Nagar NX, Near Global City, Virar (W), MMR Mumbai',
                    tags: ['Multipurpose Turf', 'Excellent Connectivity', 'Grand Clubhouses', 'Sky-High Rooftop Amenities',]
                  },
                  'sky-heights': {
                    badge: 'Club Membership Free',
                    location: 'Yashwant Smart City, Gokhiware, Vasai (E), MMR Mumbai',
                    tags: ['Iconic High-Rise Living', 'Grand Clubhouse Experience', '⁠Exclusive Rooftop Amenities', '⁠Grand Podium Amenities']
                  },
                  horizon: {
                    badge: 'Township Living',
                    location: 'To be announced soon',
                    tags: ['Grand Clubhouses', 'Sky-High Rooftop Amenities', 'Multipurpose Turf', 'Excellent Connectivity']
                  }
                }[proj.slug as 'infinity' | 'skyrise' | 'sky-heights' | 'horizon'] || {
                  badge: proj.status,
                  location: proj.location,
                  tags: []
                };

                const projectName = proj.slug === 'horizon' ? 'Upcoming Mega Project in Virar West' : proj.name;

                return (
                  <article key={proj.slug} className="pcard w-full">
                    <div className="pcard-media">
                      <img
                        src={imageSrc}
                        alt={projectName}
                        className={
                          proj.slug === 'skyrise'
                            ? 'pcard-img-skyrise'
                            : proj.slug === 'sky-heights'
                              ? 'pcard-img-sky-heights'
                              : undefined
                        }
                      />
                    </div>
                    <div className="pbody">
                      <h3>{projectName}</h3>
                      <span className="loc">{projectMeta.location}</span>
                      {proj.slug !== 'horizon' && (
                        <>
                          <div className="pmeta">
                            <span className="price">{proj.startingPrice}</span>
                            <span className="cfg">{proj.config}</span>
                          </div>
                          <div className="ptags">
                            {projectMeta.tags.slice(0, 2).map((t, idx) => (
                              <span key={idx} className="ptag">{t}</span>
                            ))}
                          </div>
                          <div className="pcta mt-auto">
                            <button
                              className="pcta-btn btn-enquire"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                openEnquiryFloater({
                                  name: projectName,
                                  apiKey: getProjectApiKey(proj.slug) || proj.slug,
                                });
                              }}
                            >
                              <span>Enquire Now</span>
                              <span className="arr">→</span>
                            </button>
                            <Link className="btn-explore" to={`/projects/${proj.routeSlug}`}>
                              <span>Explore</span>
                              <span className="arr">→</span>
                            </Link>
                          </div>
                        </>
                      )}
                      {proj.slug === 'horizon' && (
                        <div className="pcta mt-auto">
                          <div className="inline-flex items-center justify-center w-full rounded-full" style={{ height: '54px', border: '1px solid #8B5A2B', backgroundColor: 'transparent' }}>
                            <span style={{ color: '#8B5A2B', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                              Coming Soon
                            </span>
                            <span className="flex space-x-1 ml-3">
                              <span className="w-1 h-1 rounded-full animate-ping" style={{ backgroundColor: '#8B5A2B', animationDuration: '1.5s' }}></span>
                              <span className="w-1 h-1 rounded-full animate-ping" style={{ backgroundColor: '#8B5A2B', animationDuration: '1.5s', animationDelay: '0.5s' }}></span>
                              <span className="w-1 h-1 rounded-full animate-ping" style={{ backgroundColor: '#8B5A2B', animationDuration: '1.5s', animationDelay: '1s' }}></span>
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Side Buttons */}
      <AnimatePresence>
        {!isContactVisible && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="fixed top-1/2 right-0 -translate-y-1/2 z-[98] flex flex-col items-end gap-2"
          >
            <button
              onClick={() => openEnquiryFloater()}
              className="group relative bg-brass-deep text-white text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase p-2 md:p-3 hover:pr-3 md:hover:pr-4 transition-all duration-300 flex items-center justify-center cursor-pointer shadow-[-4px_0_15px_rgba(0,0,0,0.1)] overflow-hidden"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              <div className="absolute inset-0 bg-[#b59254] -translate-y-[101%] group-hover:translate-y-0 transition-transform duration-[600ms] ease-[var(--ease)] z-0" />
              <div className="absolute inset-0 w-full h-[45%] bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none" />

              <div className="relative z-10 flex items-center">
                <span>Enquire Now</span>
                <span className="flex items-center justify-center overflow-hidden max-h-0 opacity-0 -translate-y-2 group-hover:max-h-[20px] group-hover:mt-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-[var(--ease)]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"></path><path d="M5 12l7 7 7-7"></path></svg>
                </span>
              </div>
            </button>
            <button
              onClick={openBrochureDrawer}
              className="group relative bg-brass-deep text-white text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase p-2 md:p-3 hover:pr-3 md:hover:pr-4 transition-all duration-300 flex items-center justify-center cursor-pointer shadow-[-4px_0_15px_rgba(0,0,0,0.1)] overflow-hidden"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              <div className="absolute inset-0 bg-[#b59254] -translate-y-[101%] group-hover:translate-y-0 transition-transform duration-[600ms] ease-[var(--ease)] z-0" />
              <div className="absolute inset-0 w-full h-[45%] bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none" />

              <div className="relative z-10 flex items-center">
                <span>Get Brochure</span>
                <span className="flex items-center justify-center overflow-hidden max-h-0 opacity-0 -translate-y-2 group-hover:max-h-[20px] group-hover:mt-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-[var(--ease)]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"></path><path d="M5 12l7 7 7-7"></path></svg>
                </span>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Brochure Drawer */}
      <AnimatePresence>
        {isBrochureDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBrochureDrawerOpen(false)}
              className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%', y: '-50%' }}
              animate={{ x: 0, y: '-50%' }}
              exit={{ x: '100%', y: '-50%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-1/2 right-0 md:right-6 z-[101] w-full max-w-[360px] bg-white rounded-l-[24px] md:rounded-[24px] shadow-[0_20px_40px_rgba(0,0,0,0.25)] p-6 md:p-8 border border-line-light flex flex-col overflow-y-auto"
              style={{ maxHeight: 'calc(100vh - 4rem)' }}
            >
              <button
                onClick={() => setIsBrochureDrawerOpen(false)}
                className="absolute top-5 right-5 text-taupe hover:text-ink transition-colors bg-paper hover:bg-line-light rounded-full p-1"
              >
                <X className="w-4 h-4" />
              </button>

              {!brochureFormSubmitted ? (
                <>
                  <div className="ft serif" style={{ fontFamily: '"Fraunces", serif', fontSize: '1.6rem', fontWeight: 400, color: 'var(--color-ink)', paddingBottom: '12px', lineHeight: 1.4 }}>
                    Download <span className="text-brass">Brochure</span>
                  </div>
                  <div className="fsub" style={{ fontSize: '.86rem', color: 'var(--color-ink-soft)', paddingBottom: '20px', marginBottom: '24px', fontWeight: 300, borderBottom: '1px solid var(--color-line)' }}>
                    Share your details to receive the complete project brochure instantly.
                  </div>
                  <form onSubmit={handleBrochureSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase font-bold text-taupe mb-1.5 tracking-wider">Full Name*</label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="border border-line rounded-xl px-4 py-2.5 text-sm outline-none focus:border-brass-deep transition-colors bg-white"
                        placeholder="Full Name"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase font-bold text-taupe mb-1.5 tracking-wider">Mobile Number*</label>
                      <div className="flex">
                        <div className="bg-paper border border-line border-r-0 rounded-l-xl px-4 flex items-center justify-center font-bold text-sm text-ink">+91</div>
                        <input
                          type="tel"
                          name="mobile_number"
                          required
                          maxLength={10}
                          pattern="[0-9]{10}"
                          title="Please enter a valid 10-digit mobile number"
                          onInput={(e) => {
                            e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '').slice(0, 10);
                          }}
                          className="border border-line rounded-r-xl px-4 py-2.5 text-sm outline-none focus:border-brass-deep transition-colors flex-1 bg-white"
                          placeholder="00000 00000"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase font-bold text-taupe mb-1.5 tracking-wider">Email Address*</label>
                      <input
                        type="email"
                        name="email"
                        required
                        pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                        title="Please enter a valid email address (e.g. name@example.com)"
                        className="border border-line rounded-xl px-4 py-2.5 text-sm outline-none focus:border-brass-deep transition-colors bg-white"
                        placeholder="you@email.com"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isBrochureSubmitting}
                      className="pcta-btn btn-enquire disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{ width: '100%', marginTop: '8px' }}
                    >
                      <span>{isBrochureSubmitting ? 'Submitting...' : 'Submit & Download'}</span>
                      <span className="arr">→</span>
                    </button>
                  </form>
                  <div style={{ fontSize: '.7rem', color: 'var(--color-taupe)', textAlign: 'center', marginTop: '10px', lineHeight: 1.4 }}>
                    By Clicking Above Button, I Authorize Agarwal Group And Its Representatives To Call, SMS, Email Or Whatsapp Me About Its Products And Offers. This Consent Overrides Any Registration For DND NDNC.
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center flex-1 text-center h-full">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-6">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-serif text-2xl text-ink mb-3">Thank You!</h4>
                  <p className="text-ink-soft mb-4">Your brochure for <strong>{project.name}</strong> is sent successfully via email.</p>
                  {brochureReference && (
                    <p className="text-xs font-semibold text-brass-deep bg-ivory px-3 py-1.5 rounded-lg border border-line mb-4">
                      Reference: {brochureReference}
                    </p>
                  )}

                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Callback Form Widget */}
      <AnimatePresence>
        {showFloater && !hasClosedFloater && !isContactVisible && !isBrochureDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setHasClosedFloater(true)}
              className={`fixed inset-0 z-[100] bg-black/50 ${isManualFloater ? 'backdrop-blur-sm' : ''}`}
            />
            <motion.div
              initial={{ x: '100%', y: '-50%' }}
              animate={{ x: 0, y: '-50%' }}
              exit={{ x: '100%', y: '-50%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-1/2 right-0 md:right-6 z-[101] w-full max-w-[360px] bg-white rounded-l-[24px] md:rounded-[24px] shadow-[0_20px_40px_rgba(0,0,0,0.25)] p-6 md:p-8 border border-line-light flex flex-col"
              style={{ maxHeight: 'calc(100vh - 4rem)' }}
            >
              <button
                onClick={() => setHasClosedFloater(true)}
                className="absolute top-5 right-5 text-taupe hover:text-ink transition-colors bg-paper hover:bg-line-light rounded-full p-1"
              >
                <X className="w-4 h-4" />
              </button>
              {!formSubmitted ? (
                <>
                  <div className="ft serif" style={{ fontFamily: '"Fraunces", serif', fontSize: '1.6rem', fontWeight: 400, color: 'var(--color-ink)', paddingBottom: '4px', lineHeight: 1.4 }}>
                    Request an <span className="text-brass">Immediate Callback</span> for Exclusive Offers.
                  </div>
                  {activeEnquiryProject && (
                    <div className="text-[11px] font-bold uppercase tracking-wider text-brass-deep mb-2">
                      Project: {activeEnquiryProject.name}
                    </div>
                  )}
                  <div className="fsub" style={{ fontSize: '.86rem', color: 'var(--color-ink-soft)', paddingBottom: '20px', marginBottom: '24px', fontWeight: 300, borderBottom: '1px solid var(--color-line)' }}>
                    Share your details and our relationship manager will contact you with special offer.
                  </div>
                  <form className="flex flex-col gap-4" onSubmit={(e) => handleFormSubmit(e, false)}>
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase font-bold text-taupe mb-1.5 tracking-wider">Full Name*</label>
                      <input type="text" name="name" placeholder="Full Name" className="border border-line rounded-xl px-4 py-2.5 text-sm outline-none focus:border-brass-deep transition-colors bg-white" required />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase font-bold text-taupe mb-1.5 tracking-wider">Mobile Number*</label>
                      <div className="flex">
                        <div className="bg-paper border border-line border-r-0 rounded-l-xl px-4 flex items-center justify-center font-bold text-sm text-ink">+91</div>
                        <input
                          type="tel"
                          name="mobile_number"
                          placeholder="00000 00000"
                          maxLength={10}
                          pattern="[0-9]{10}"
                          title="Please enter a valid 10-digit mobile number"
                          onInput={(e) => {
                            e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '').slice(0, 10);
                          }}
                          className="border border-line rounded-r-xl px-4 py-2.5 text-sm outline-none focus:border-brass-deep transition-colors flex-1 bg-white"
                          required
                        />
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase font-bold text-taupe mb-1.5 tracking-wider">Email Address*</label>
                      <input
                        type="email"
                        name="email"
                        required
                        pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                        title="Please enter a valid email address (e.g. name@example.com)"
                        placeholder="you@email.com"
                        className="border border-line rounded-xl px-4 py-2.5 text-sm outline-none focus:border-brass-deep transition-colors bg-white"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isFormSubmitting}
                      className="pcta-btn btn-enquire disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{ width: '100%', marginTop: '8px' }}
                    >
                      <span>{isFormSubmitting ? 'Sending Request...' : 'Get Best Offers'}</span>
                      <span className="arr">→</span>
                    </button>
                  </form>
                  <div style={{ fontSize: '.7rem', color: 'var(--color-taupe)', textAlign: 'center', marginTop: '10px', lineHeight: 1.4 }}>
                    By Clicking Above Button, I Authorize Agarwal Group And Its Representatives To Call, SMS, Email Or Whatsapp Me About Its Products And Offers. This Consent Overrides Any Registration For DND NDNC.
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center text-center h-full py-8">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-6">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-serif text-2xl text-ink mb-3">Callback Requested!</h4>
                  <p className="text-ink-soft mb-4">
                    Thank you! Your enquiry for <strong>{activeEnquiryProject?.name || project.name}</strong> has been submitted. Our relationship manager will reach out shortly.
                  </p>
                  {enquiryReference && (
                    <p className="text-xs font-semibold text-brass-deep bg-ivory px-3 py-1.5 rounded-lg border border-line mb-6">
                      Reference: {enquiryReference}
                    </p>
                  )}
                  <button
                    onClick={() => setHasClosedFloater(true)}
                    className="bg-brass-deep text-white font-bold tracking-widest uppercase text-sm py-3 px-8 rounded-full hover:bg-[#b59254] transition-colors shadow-lg hover:shadow-xl"
                  >
                    Close
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 8. ENQUIRY & RERA */}
      <section id="contact" ref={contactRef} className="section pt-24 pb-24 bg-paper">
        <div className="wrap-widescreen grid grid-cols-1 lg:grid-cols-2 gap-16 items-start lg:items-stretch">

          <div className="flex flex-col justify-between gap-12 h-full lg:py-2">
            <div className="section-head">
              <span className="eyebrow">Contact Us</span>
              <h2 className="serif">Register <em>Your Interest</em></h2>
              <p className="mt-6 text-ink-soft leading-relaxed">
                Connect with our relationship managers today. Fill out the form, and we'll reach out to discuss booking options, schedule a site visit, and share exclusive offers available for {project.name}.
              </p>
            </div>

            <div className="border border-line-light rounded-2xl p-6 sm:p-8 bg-ivory shadow-sm flex flex-col sm:flex-row gap-6 items-center">
              {projectQrMap[project.slug] && (
                <div className="w-32 h-32 shrink-0 overflow-hidden flex items-center justify-center border border-line-light rounded bg-white p-1">
                  <img src={projectQrMap[project.slug]} alt={`MahaRERA QR Code for ${project.name}`} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
              )}
              <div className="flex flex-col gap-3 flex-1">
                <h4 className="font-serif text-sm font-bold text-brass-deep uppercase tracking-wider">MahaRERA Registration Details</h4>
                <div className="text-sm text-ink font-semibold">MahaRERA Number: {project.rera}</div>
                <p className="text-xs text-taupe leading-relaxed mt-2 font-light">
                  This project is registered under the Maharashtra Real Estate Regulatory Authority (MahaRERA). Detailed information is available on the official portal at <a href="https://maharera.maharashtra.gov.in/" target="_blank" rel="noopener noreferrer" className="text-brass hover:underline transition-all">maharera.mahaonline.gov.in</a>. All layouts, illustrations, and dimensions shown here are conceptual models and subject to final municipal clearances.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-ivory border border-line-light rounded-3xl p-8 shadow-xl self-start">
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <form onSubmit={(e) => handleFormSubmit(e, true)} className="flex flex-col gap-5">
                  <div className="flex flex-col">
                    <div className="ft serif" style={{ fontFamily: '"Fraunces", serif', fontSize: '1.6rem', fontWeight: 400, color: 'var(--color-ink)', paddingBottom: '4px', lineHeight: 1.4 }}>
                      Request an <span className="text-brass">Immediate Callback</span> for Exclusive Offers.
                    </div>
                    <div className="fsub" style={{ fontSize: '.86rem', color: 'var(--color-ink-soft)', paddingBottom: '20px', marginBottom: '0px', fontWeight: 300, borderBottom: '1px solid var(--color-line)' }}>
                      Share your details and our relationship manager will contact you with special offer.
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="block text-xs tracking-widest uppercase text-taupe font-bold">Full Name*</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Full Name"
                      className="w-full border border-line-light rounded-xl p-4 text-sm text-ink outline-none bg-paper focus:border-brass transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="block text-xs tracking-widest uppercase text-taupe font-bold">Mobile Number*</label>
                    <div className="flex border border-line-light rounded-xl overflow-hidden bg-paper focus-within:border-brass transition-colors">
                      <span className="flex items-center bg-ivory border-r border-line-light text-sm font-medium text-ink px-4 select-none">+91</span>
                      <input
                        type="tel"
                        name="mobile_number"
                        required
                        maxLength={10}
                        pattern="[0-9]{10}"
                        title="Please enter a valid 10-digit mobile number"
                        onInput={(e) => {
                          e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '').slice(0, 10);
                        }}
                        placeholder="00000 00000"
                        className="w-full flex-1 border-none p-4 text-sm text-ink outline-none bg-transparent"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="block text-xs tracking-widest uppercase text-taupe font-bold">Email Address*</label>
                    <input
                      type="email"
                      name="email"
                      required
                      pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                      title="Please enter a valid email address (e.g. name@example.com)"
                      placeholder="you@email.com"
                      className="w-full border border-line-light rounded-xl p-4 text-sm text-ink outline-none bg-paper focus:border-brass transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isFormSubmitting}
                    className="pcta-btn btn-enquire w-full mt-4 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span>{isFormSubmitting ? 'Sending Request...' : 'Get Best Offers'}</span>
                    <span className="arr">→</span>
                  </button>
                  <div style={{ fontSize: '.7rem', color: 'var(--color-taupe)', textAlign: 'center', marginTop: '10px', lineHeight: 1.4 }}>
                    By Clicking Above Button, I Authorize Agarwal Group And Its Representatives To Call, SMS, Email Or Whatsapp Me About Its Products And Offers. This Consent Overrides Any Registration For DND NDNC.                  </div>
                </form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-16 gap-6"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-500 grid place-items-center mx-auto">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="serif text-3xl font-medium text-ink">Callback Requested!</h3>
                  <p className="text-base text-ink-soft leading-relaxed">
                    Thank you! Your enquiry for <strong>{project.name}</strong> has been submitted. Our relationship manager will reach out shortly.
                  </p>
                  {enquiryReference && (
                    <p className="text-xs font-semibold text-brass-deep bg-paper px-3 py-1.5 rounded-lg border border-line">
                      Reference: {enquiryReference}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. LIGHTBOX / PHOTO VIEWER MODAL */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-md flex items-center justify-center cursor-zoom-out"
            onClick={() => setLightbox(null)}
          >


            {lightbox.images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox(prev => prev ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length } : null);
                  }}
                  className="absolute left-2 sm:left-6 z-[101] text-white/50 hover:text-white transition-colors p-3 bg-white/5 hover:bg-white/10 rounded-full hidden sm:block"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox(prev => prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null);
                  }}
                  className="absolute right-2 sm:right-6 z-[101] text-white/50 hover:text-white transition-colors p-3 bg-white/5 hover:bg-white/10 rounded-full hidden sm:block"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
              </>
            )}

            <div className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-12 overflow-hidden relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={lightbox.index}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ type: "tween", duration: 0.3 }}
                  drag={lightbox.images.length > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={1}
                  onDragEnd={(_, { offset }) => {
                    const swipe = offset.x;
                    if (swipe < -50) {
                      setLightbox(prev => prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null);
                    } else if (swipe > 50) {
                      setLightbox(prev => prev ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length } : null);
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-full max-h-[85vh] inline-flex items-center justify-center"
                  style={{ cursor: lightbox.images.length > 1 ? "grab" : "auto" }}
                >
                  <img
                    src={lightbox.images[lightbox.index]}
                    alt="Lightbox View"
                    className="max-w-full max-h-[85vh] rounded-lg shadow-2xl object-contain select-none touch-none"
                    draggable={false}
                  />
                  <button
                    onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
                    className="absolute top-3 right-3 md:top-4 md:right-4 z-[102] text-white hover:text-white transition-colors bg-black/40 hover:bg-black/70 rounded-full p-1.5 md:p-2 backdrop-blur-sm"
                  >
                    <X className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </motion.div>
              </AnimatePresence>

              {lightbox.images.length > 1 && (
                <div className="absolute bottom-6 flex gap-2 z-[101]">
                  {lightbox.images.map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-2 h-2 rounded-full transition-colors ${idx === lightbox.index ? 'bg-white' : 'bg-white/30'}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
