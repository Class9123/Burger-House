import React, {
  useEffect,
  useRef,
  useState,
  useCallback
} from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import {
  motion
} from 'motion/react';
import {
  APP_DATA
} from '../data';

import {
  Clock,
  MapPin,
  Phone,
  Facebook,
  Instagram,
  ExternalLink,
  Mail
} from 'lucide-react';

export const GallerySection: React.FC = () => {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${APP_DATA.restaurant.geoLocation}`
  )}`;

  const [emblaRef,
    emblaApi] = useEmblaCarousel( {
      loop: true,
      align: 'center',
    });

  const [activeIndex,
    setActiveIndex] = useState(0);
  const [isMuted,
    setIsMuted] = useState(true);
  const [showMuteIcon,
    setShowMuteIcon] = useState(false);

  const videoRefs = useRef < (HTMLVideoElement | null)[] > ([]);
  const containerRef = useRef < HTMLDivElement | null > (null);

  const [isInView,
    setIsInView] = useState(false);

  // Track active slide
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  },
    [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
  },
    [emblaApi,
      onSelect]);

  // 👁️ VIEWPORT OBSERVER (KEY CHANGE)
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: 0.4, // at least 40% visible
      }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  },
    []);

  // 🎬 VIDEO CONTROL (viewport + active sync)
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;

      video.muted = isMuted;

      // ONLY play if:
      // 1. container is visible
      // 2. video is active slide
      if (isInView && idx === activeIndex) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      } else {
        video.currentTime = 0;
        video.pause();
      }
    });
  }, [activeIndex, isMuted, isInView]);

  // Pause everything when leaving tab
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        videoRefs.current.forEach((v) => v?.pause());
      } else if (isInView) {
        videoRefs.current[activeIndex]?.play().catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  },
    [activeIndex,
      isInView]);

  // Auto next video
  const handleVideoEnd = (idx: number) => {
    if (!emblaApi) return;

    const next = idx + 1;
    emblaApi.scrollTo(
      next < APP_DATA.media.videos.length ? next: 0
    );
  };

  // Toggle mute
  const toggleMute = () => {
    setIsMuted((m) => !m);
    setShowMuteIcon(true);

    setTimeout(() => setShowMuteIcon(false), 2000);
  };

  const scrollTo = (i: number) => emblaApi?.scrollTo(i);

  return (
    <section className="py-12 px-4 bg-white rounded-t-[40px]">
      <div className="max-w-2xl mx-auto">
        {/* Images */}
        <h2 className="text-3xl font-display font-bold mb-8 text-center">
          Special Moments
        </h2>

        <div className="space-y-4 mb-12">
          {APP_DATA.media.images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={ { opacity: 0, scale: 0.95 }}
              whileInView={ { opacity: 1, scale: 1 }}
              viewport={ { once: true }}
              className="relative rounded-3xl overflow-hidden shadow-sm"
              >
              <img
              src={img}
              alt={`Kitchen ${idx}`}
              className="w-full h-full object-cover"
              />
          </motion.div>
          ))}
      </div>

      {/* VIDEO SECTION */}
      {APP_DATA.media.videos?.length > 0 && (
      <div ref={containerRef} className="mb-12">
        <h2 className="text-3xl font-display font-bold mb-8 text-center">
          Our Tour
        </h2>

        {/* Carousel */}
        <div
          ref={emblaRef}
          className="overflow-hidden rounded-[32px] bg-black relative"
          onClick={toggleMute}
          >
          <div className="flex">
            {APP_DATA.media.videos.map((vid, idx) => (
              <div
                key={idx}
                className="min-w-full aspect-[9/16] max-h-[70vh]"
                >
                <video
                  ref={(el) => (videoRefs.current[idx] = el)}
                  src={vid}
                  className="w-full h-full object-cover"
                  muted={isMuted}
                  playsInline
                  loop
                  onEnded={() => handleVideoEnd(idx)}
                  />
              </div>
            ))}
          </div>

          {/* Mute Icon */}
          {showMuteIcon && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-black/40 p-4 rounded-full animate-fade-in-out">
                {isMuted ? (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
                    <path d="M16.5 12l4.5-4.5v9L16.5 12zM3 9v6h4l5 5V4L7 9H3z" />
                  </svg>
                ): (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1-3.29-2.5-4.03v8.06c1.5-.74 2.5-2.26 2.5-4.03z" />
                  </svg>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-4">
          {APP_DATA.media.videos.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollTo(idx)}
              className={`h-2 rounded-full transition-all ${
              activeIndex === idx ? 'w-6 bg-black': 'w-2 bg-gray-300'
              }`}
              />
          ))}
        </div>
      </div>)}

      {/* Visit Us */}
      <div className="bg-neutral-50 p-6 rounded-[32px] border border-neutral-100">
        <div className="flex flex-col gap-6">

          <div>
            <h3 className="text-2xl font-display font-bold mb-3">
              Visit Us
            </h3>

            <p className="text-neutral-600 mb-5 leading-relaxed text-sm">
              {APP_DATA.restaurant.description}
            </p>

            {/* 🔹 Compact Actions */}
            <div className="flex items-center gap-3 mb-4">

              {/* Call */}
              <a
                href={`tel:${APP_DATA.restaurant.phoneForDialing}`}
                className="w-11 h-11 rounded-full bg-white border border-neutral-200 flex items-center justify-center shadow-sm active:scale-95"
                >
                <Phone size={18} />
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${APP_DATA.restaurant.phoneForDialing}`}
                target="_blank"
                className="w-11 h-11 rounded-full bg-green-50 border border-green-100 flex items-center justify-center active:scale-95 overflow-hidden"
                >
                <img
                src="/logos/WhatsApp.svg"
                className="w-8 aspect-square object-contain"
                alt="WhatsApp"
                />
            </a>

            {/* Email */}
            <a
              href={`mailto:${APP_DATA.restaurant.email}`}
              className="w-11 h-11 rounded-full bg-red-50 border border-red-100 flex items-center justify-center active:scale-95 overflow-hidden"
              >
              <img
              src="/logos/gmail.png"
              className="w-5 h-5 object-contain"
              alt="Gmail"
              />
          </a>

          {/* Facebook */}
          <a
            href={APP_DATA.restaurant.socials.facebook}
            target="_blank"
            className="w-11 h-11 rounded-full bg-[#1877F2]/10 border border-[#1877F2]/20 flex items-center justify-center active:scale-95 overflow-hidden"
            >
            <img
            src="/logos/fb.png"
            className="w-5 h-5 object-contain"
            alt="Facebook"
            />
        </a>

      </div>

      {/* 🔹 Main Cards (unchanged priority) */}
      <div className="grid gap-3">

        {/* Location */}
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-neutral-100 active:scale-[0.98] transition-all group"
          >
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
            <MapPin size={20} />
          </div>

          <div className="flex-grow">
            <p className="text-xs text-neutral-400 uppercase tracking-wider">
              Location
            </p>
            <p className="font-semibold text-base text-neutral-800 leading-snug">
              {APP_DATA.restaurant.address}
            </p>
          </div>

          <ExternalLink size={18} className="text-neutral-300 group-hover:text-blue-500 transition" />
        </a>

        {/* Opening Hours */}
        <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-neutral-100">
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
            <Clock size={20} />
          </div>

          <div className="flex-grow">
            <p className="text-xs text-neutral-400 uppercase tracking-wider">
              Opening Hours
            </p>
            <p className="font-semibold text-base text-neutral-800">
              {APP_DATA.restaurant.openingHours}
            </p>
          </div>
        </div>

      </div>

    </div>

  </div>
</div>

</div>
</section>
);
};