import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { useNavigate, useSearchParams } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Locate,
  Landmark,
  Mountain,
  TreePalm,
  Building2,
  Loader2,
  X,
} from "lucide-react";
import DateFilter from "@/components/ui/DateFilter";
import GuestFilter from "@/components/ui/GuestFilter";
import { format } from "date-fns";
import { useGooglePlaces, type PlaceDetails } from "@/hooks/use-google-places";
import { GoogleMapsLoader } from "@/components/GoogleMapsLoader";

interface EnhancedSearchBarProps {
  /** Compact the bar after the page has scrolled (used in sticky header stack). */
  compactOnScroll?: boolean;
  /** Visual surface variant: light frosted glass (default) or dark-hero glass like ExperienceHero. */
  variant?: "glass" | "dark-glass";
  /** Start as transparent dark-glass over Hero and morph via GSAP ScrollTrigger into a compact frosted pill when scrolled past the hero. */
  adaptiveSticky?: boolean;
  /** Optional extra classes on the outer shell wrapper. */
  className?: string;
}

/** Short display / match token from a place label ("Kochi, Keralam, India" → "Kochi"). */
const toPlaceToken = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return trimmed.split(",")[0].trim();
};

const SUGGESTIONS = [
  {
    icon: <Locate className="text-blue-500 w-6 h-6" />,
    title: "Nearby",
    subtitle: "Find what's around you",
  },
  {
    icon: <Landmark className="text-green-600 w-6 h-6" />,
    title: "New Delhi, Delhi",
    subtitle: "For sights like India Gate",
  },
  {
    icon: <TreePalm className="text-yellow-600 w-6 h-6" />,
    title: "North Goa, Goa",
    subtitle: "Popular beach destination",
  },
  {
    icon: <Mountain className="text-[#2BB0BB] w-6 h-6" />,
    title: "Guwahati, Assam",
    subtitle: "For nature lovers",
  },
  {
    icon: <Mountain className="text-green-700 w-6 h-6" />,
    title: "Munnar, Kerala",
    subtitle: "Near you",
  },
  {
    icon: <Building2 className="text-red-500 w-6 h-6" />,
    title: "Puducherry, Puducherry",
    subtitle: "For sights like Sri Aurobindo Ashram",
  },
  // ...add more as needed
];

export default function EnhancedSearchBar({
  compactOnScroll = false,
  variant = "glass",
  adaptiveSticky = false,
  className = "",
}: EnhancedSearchBarProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isDocked, setIsDocked] = useState(false);
  const [isExpandedInDock, setIsExpandedInDock] = useState(false);
  const showCollapsedCapsule = adaptiveSticky && isDocked && !isExpandedInDock;
  const effectiveVariant = adaptiveSticky ? (isDocked ? "glass" : "dark-glass") : variant;
  const isDark = effectiveVariant === "dark-glass";

  const getToday = () => new Date();
  const getTomorrow = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d;
  };

  // Read initial values from URL query parameters if available
  const initialDestination = searchParams.get("destination") || searchParams.get("searchQuery") || "";
  const initialCheckInStr = searchParams.get("checkIn");
  const initialCheckOutStr = searchParams.get("checkOut");
  const initialGuests = Number(searchParams.get("guests")) || 2;

  const [destination, setDestination] = useState(initialDestination);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [checkIn, setCheckIn] = useState<Date | undefined>(
    initialCheckInStr && !isNaN(new Date(initialCheckInStr).getTime())
      ? new Date(initialCheckInStr)
      : getToday()
  );
  const [checkOut, setCheckOut] = useState<Date | undefined>(
    initialCheckOutStr && !isNaN(new Date(initialCheckOutStr).getTime())
      ? new Date(initialCheckOutStr)
      : getTomorrow()
  );
  const [showDateFilter, setShowDateFilter] = useState(false);
  const [showGuestFilter, setShowGuestFilter] = useState(false);
  const [guestCount, setGuestCount] = useState({
    adults: Math.max(1, initialGuests),
    children: 0,
    rooms: 1,
  });
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const desktopInputRef = useRef<HTMLInputElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties>({});

  const isFirstDockRenderRef = useRef(true);

  // GSAP entrance + ScrollTrigger dock/morph state (scoped to shellRef)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Creative float-in entrance when the full search bar is mounted (desktop; mobile renders immediately to avoid backdrop-blur input compositing glitches)
        const inner = shellRef.current?.querySelector(".search-bar-inner");
        const segments = shellRef.current?.querySelectorAll(".search-segment");

        if (inner && window.innerWidth >= 768) {
          gsap.from(inner, {
            y: -18,
            opacity: 0,
            scale: 0.96,
            duration: 0.8,
            ease: "expo.out",
            clearProps: "transform,opacity",
          });
        }

        if (segments && segments.length > 0 && window.innerWidth >= 768) {
          gsap.from(segments, {
            y: 8,
            opacity: 0,
            duration: 0.55,
            stagger: 0.055,
            ease: "power3.out",
            delay: 0.14,
            clearProps: "transform,opacity",
          });
        }

        // 2. ScrollTrigger morph when floating over hero -> compact Dynamic Capsule below navbar
        if (adaptiveSticky) {
          ScrollTrigger.create({
            start: 340,
            end: "max",
            onEnter: () => {
              setIsDocked(true);
              setIsExpandedInDock(false);
              setIsCompact(true);
            },
            onLeaveBack: () => {
              setIsDocked(false);
              setIsExpandedInDock(false);
              setIsCompact(false);
            },
          });
        }
      });

      // Fallback for reduced motion: still toggle docked surface without motion
      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (adaptiveSticky) {
          ScrollTrigger.create({
            start: 340,
            end: "max",
            onEnter: () => {
              setIsDocked(true);
              setIsExpandedInDock(false);
              setIsCompact(true);
            },
            onLeaveBack: () => {
              setIsDocked(false);
              setIsExpandedInDock(false);
              setIsCompact(false);
            },
          });
        }
      });
    },
    { scope: shellRef, dependencies: [adaptiveSticky] }
  );

  // Animate capsule <-> full bar after React commits the DOM for showCollapsedCapsule
  useGSAP(
    () => {
      if (!adaptiveSticky) return;
      if (isFirstDockRenderRef.current) {
        isFirstDockRenderRef.current = false;
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      if (showCollapsedCapsule) {
        const capsule = shellRef.current?.querySelector(".search-capsule");
        const sheen = shellRef.current?.querySelector(".search-sheen");
        if (!capsule) return;

        const tl = gsap.timeline();
        tl.fromTo(
          capsule,
          { scale: 1.12, y: -6, opacity: 0.7 },
          { scale: 1, y: 0, opacity: 1, duration: 0.48, ease: "back.out(1.6)", clearProps: "transform" }
        );
        if (sheen) {
          tl.fromTo(
            sheen,
            { xPercent: -120, opacity: 0.9 },
            { xPercent: 240, opacity: 0, duration: 0.85, ease: "power2.inOut" },
            0.06
          );
        }
      } else if (window.innerWidth >= 768) {
        const inner = shellRef.current?.querySelector(".search-bar-inner");
        if (inner) {
          gsap.fromTo(
            inner,
            { scale: 0.94, y: -6 },
            { scale: 1, y: 0, duration: 0.45, ease: "expo.out", clearProps: "transform" }
          );
        }
      }
    },
    { scope: shellRef, dependencies: [showCollapsedCapsule, adaptiveSticky] }
  );

  // Collapse expanded docked bar on Escape or outside click (when filter modals aren't open)
  useEffect(() => {
    if (!isDocked || !isExpandedInDock) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsExpandedInDock(false);
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (showDateFilter || showGuestFilter) return;
      if (shellRef.current && !shellRef.current.contains(e.target as Node)) {
        setIsExpandedInDock(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isDocked, isExpandedInDock, showDateFilter, showGuestFilter]);

  const handleExpandFromCapsule = () => {
    setIsExpandedInDock(true);
    requestAnimationFrame(() => {
      if (!shellRef.current) return;
      const inner = shellRef.current.querySelector(".search-bar-inner");
      if (inner) {
        gsap.fromTo(
          inner,
          { scale: 0.9, y: -8, opacity: 0.7 },
          { scale: 1, y: 0, opacity: 1, duration: 0.42, ease: "back.out(1.5)", clearProps: "transform,opacity" }
        );
      }
    });
  };

  // Compact animation while the sticky header stack stays fixed on scroll (when not using adaptiveSticky)
  useEffect(() => {
    if (!compactOnScroll || adaptiveSticky) return;

    const onScroll = () => {
      const next = window.scrollY > 24;
      setIsCompact((prev) => (prev === next ? prev : next));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [compactOnScroll, adaptiveSticky]);

  useEffect(() => {
    if (!compactOnScroll || adaptiveSticky || !shellRef.current) return;
    const inner = shellRef.current.querySelector(".search-bar-inner");
    if (!inner) return;

    gsap.to(inner, {
      scale: isCompact ? 0.985 : 1,
      duration: 0.28,
      ease: "power2.out",
    });
  }, [isCompact, compactOnScroll, adaptiveSticky]);
  const [selectedPlace, setSelectedPlace] = useState<PlaceDetails | null>(null);

  // Google Places hook
  const { predictions, isLoading, error, isInitialized, getPlacePredictions, getPlaceDetails, clearPredictions } = useGooglePlaces();

  // Handle destination input change with debounced search
  const handleDestinationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDestination(value);
    setSelectedPlace(null);

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      if (value.trim().length >= 2) {
        if (isInitialized) {
          getPlacePredictions(value);
        }
        setShowSuggestions(true);
      } else {
        clearPredictions();
        setShowSuggestions(true);
      }
    }, 250);
  };

  const handleDestinationFocus = () => {
    if (destination.trim().length >= 2 && isInitialized) {
      getPlacePredictions(destination);
    }
    setShowSuggestions(true);
  };

  const handleClearDestination = () => {
    setDestination("");
    setSelectedPlace(null);
    clearPredictions();
    const activeInput = window.innerWidth >= 768 ? desktopInputRef.current : mobileInputRef.current;
    activeInput?.focus();
  };

  // Handle place selection
  const handlePlaceSelect = async (prediction: {
    place_id: string;
    description: string;
    structured_formatting: { main_text: string; secondary_text: string };
  }) => {
    const placeDetails = await getPlaceDetails(prediction.place_id);
    if (placeDetails) {
      setSelectedPlace(placeDetails);
      // Display short place name (not the full Google label) for search matching
      setDestination(prediction.structured_formatting.main_text || placeDetails.name);
      setShowSuggestions(false);
      clearPredictions();
    }
  };

  // Hide dropdown on blur, but allow mousedown selection
  const handleBlur = () => {
    setTimeout(() => setShowSuggestions(false), 120);
  };

  const handleDateSelect = (dateRange: { from: Date; to: Date }) => {
    setCheckIn(dateRange.from);
    setCheckOut(dateRange.to);
  };

  const handleCheckInClick = () => {
    setShowDateFilter(true);
  };

  const handleCheckOutClick = () => {
    setShowDateFilter(true);
  };

  const handleGuestClick = () => {
    setShowGuestFilter(true);
  };

  const handleGuestChange = (
    type: "adults" | "children" | "rooms",
    value: number | string
  ) => {
    if (type === "rooms") {
      setGuestCount((prev) => ({ ...prev, rooms: value as number }));
    } else {
      const currentValue = guestCount[type];
      if (value === "increase") {
        setGuestCount((prev) => ({ ...prev, [type]: currentValue + 1 }));
      } else if (value === "decrease") {
        setGuestCount((prev) => ({
          ...prev,
          [type]: Math.max(type === "adults" ? 1 : 0, currentValue - 1),
        }));
      }
    }
  };

  const getGuestDisplayText = () => {
    const totalGuests = (guestCount.adults || 0) + (guestCount.children || 0);
    if (totalGuests === 1) {
      return "1 guest";
    } else if (totalGuests > 1) {
      return `${totalGuests} guests`;
    }
    return "2 guests";
  };

  const updateDropdownPosition = useCallback(() => {
    const isMobile = window.innerWidth < 768;
    const anchorEl = isMobile ? mobileInputRef.current : desktopInputRef.current;
    if (!anchorEl) return;

    const rect = anchorEl.getBoundingClientRect();
    setDropdownStyle({
      position: "absolute",
      top: rect.bottom + window.scrollY + 10,
      left: isMobile ? 16 : Math.max(16, rect.left + window.scrollX - 20),
      width: isMobile ? "calc(100vw - 32px)" : "360px",
      maxWidth: "420px",
      zIndex: 1000,
    });
  }, []);

  useEffect(() => {
    if (!showSuggestions) return;
    updateDropdownPosition();
    window.addEventListener("resize", updateDropdownPosition);
    window.addEventListener("scroll", updateDropdownPosition, { passive: true });
    return () => {
      window.removeEventListener("resize", updateDropdownPosition);
      window.removeEventListener("scroll", updateDropdownPosition);
    };
  }, [showSuggestions, updateDropdownPosition]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  // Keep state synced if URL params change
  useEffect(() => {
    const dest = searchParams.get("destination") || searchParams.get("searchQuery");
    if (dest !== null) setDestination(dest);

    const cIn = searchParams.get("checkIn");
    if (cIn) {
      const parsedIn = new Date(cIn);
      if (!isNaN(parsedIn.getTime())) setCheckIn(parsedIn);
    } else {
      setCheckIn(getToday());
    }

    const cOut = searchParams.get("checkOut");
    if (cOut) {
      const parsedOut = new Date(cOut);
      if (!isNaN(parsedOut.getTime())) setCheckOut(parsedOut);
    } else {
      setCheckOut(getTomorrow());
    }

    const g = Number(searchParams.get("guests"));
    if (g && g > 0) {
      setGuestCount((prev) => ({ ...prev, adults: g, children: 0 }));
    } else {
      setGuestCount((prev) => ({ ...prev, adults: 2, children: 0 }));
    }
  }, [searchParams]);

  // Handle search button click
  const handleSearch = () => {
    const params = new URLSearchParams();
    const placeToken = toPlaceToken(
      selectedPlace?.name || destination
    );

    if (placeToken) {
      params.set("destination", placeToken);
    }

    if (selectedPlace?.geometry?.location) {
      params.set("lat", String(selectedPlace.geometry.location.lat));
      params.set("lng", String(selectedPlace.geometry.location.lng));
      params.set("radius", String(selectedPlace.radius_km || 40));
    }

    const effectiveCheckIn = checkIn || getToday();
    const effectiveCheckOut = checkOut || getTomorrow();
    params.set("checkIn", format(effectiveCheckIn, "yyyy-MM-dd"));
    params.set("checkOut", format(effectiveCheckOut, "yyyy-MM-dd"));
    const totalGuests = Math.max(1, (guestCount.adults || 0) + (guestCount.children || 0)) || 2;
    params.set("guests", totalGuests.toString());

    // Navigate to /properties with geo + stay filters (Booking.com style)
    navigate(`/properties?${params.toString()}`);
  };

  // Surface & token classes tuned for light frosted glass vs dark-hero glass (ExperienceHero)
  const shellSurface = isDark
    ? "bg-white/[0.08] border border-white/20 text-white backdrop-blur-xl shadow-[0_18px_48px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.22)]"
    : isDocked
      ? "bg-white/85 border border-white/90 ring-1 ring-slate-900/[0.08] text-slate-900 backdrop-blur-2xl shadow-[0_14px_40px_-10px_rgba(15,23,42,0.2),inset_0_1px_0_rgba(255,255,255,0.95)]"
      : "bg-white/55 border border-white/75 ring-1 ring-slate-900/[0.06] text-slate-900 backdrop-blur-xl shadow-[0_12px_36px_-10px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.9)]";

  const segmentHover = isDark
    ? "hover:bg-white/[0.1] focus-within:bg-white/[0.12] focus-visible:bg-white/[0.12]"
    : "hover:bg-white/75 focus-within:bg-white/85 focus-visible:bg-white/85";

  const eyebrowText = isDark ? "text-white/60" : "text-slate-500";
  const valueText = isDark ? "text-white" : "text-slate-900";
  const inputText = isDark
    ? "text-white placeholder:text-white/50"
    : "text-slate-800 placeholder:text-slate-400";
  const dividerClass = isDark ? "bg-white/15" : "bg-slate-900/10";
  const mobileFieldSurface = isDark
    ? "bg-slate-950/45 border border-white/25 hover:bg-slate-950/55"
    : "bg-white/90 border border-slate-200/80 ring-1 ring-slate-900/[0.05] hover:bg-white";
  const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2BB0BB] focus-visible:ring-offset-1";

  return (
    <div
      ref={shellRef}
      role="search"
      aria-label="Search Stays"
      className={`w-full flex justify-center items-center px-3 sm:px-4 transition-[padding] duration-300 ${
        adaptiveSticky
          ? isDocked
            ? "pt-2 pb-1.5"
            : "pt-3 sm:pt-4 pb-2"
          : compactOnScroll
            ? isCompact
              ? "py-1.5 sm:py-2"
              : "py-2.5 sm:py-3"
            : "my-4 sm:my-8"
      } ${className}`}
    >
      <GoogleMapsLoader>
        {showCollapsedCapsule ? (
          /* Collapsed Dynamic Island Capsule (Desktop & Mobile when scrolled past Hero) */
          <div className="search-capsule relative flex justify-center w-full">
            <div
              role="button"
              tabIndex={0}
              onClick={handleExpandFromCapsule}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleExpandFromCapsule();
                }
              }}
              aria-label="Expand search bar"
              className={`group relative overflow-hidden flex items-center gap-2 sm:gap-3 rounded-full pl-3.5 sm:pl-4 pr-1.5 py-1.5 cursor-pointer max-w-[calc(100vw-1.5rem)] sm:max-w-lg transition-all duration-300 hover:scale-[1.015] active:scale-[0.985] ${shellSurface} ${focusRing}`}
            >
              {/* Diagonal glass sheen sweep */}
              <div
                aria-hidden="true"
                className="search-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent -skew-x-12 opacity-0"
              />

              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#2BB0BB]/12 text-[#1A8491] shrink-0">
                <MapPin className="w-3.5 h-3.5" />
              </span>

              <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 text-xs sm:text-sm">
                <span className="font-semibold text-slate-900 truncate max-w-[110px] sm:max-w-[160px]">
                  {destination.trim() || "Anywhere"}
                </span>
                <span className="text-slate-300 shrink-0" aria-hidden="true">•</span>
                <span className="font-medium text-slate-600 truncate shrink-0">
                  {checkIn ? format(checkIn, "MMM d") : "Add"}
                  {checkOut ? `–${format(checkOut, "d")}` : ""}
                </span>
                <span className="hidden min-[380px]:inline text-slate-300 shrink-0" aria-hidden="true">•</span>
                <span className="hidden min-[380px]:inline font-medium text-slate-600 truncate shrink-0">
                  {getGuestDisplayText()}
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSearch();
                }}
                aria-label="Search Stays"
                className={`ml-0.5 sm:ml-1 shrink-0 h-8 w-8 rounded-full bg-gradient-to-br from-[#2BB0BB] to-[#1A8491] hover:from-[#26a0ab] hover:to-[#167480] text-white flex items-center justify-center shadow-[0_6px_16px_-4px_rgba(43,176,187,0.6)] transition-transform duration-200 group-hover:scale-105 active:scale-95 ${focusRing}`}
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
        <div className="search-bar-inner relative w-full max-w-4xl origin-top">
          {/* Mobile Search Card (< 768px) */}
          <div
            className={`flex md:hidden flex-col rounded-3xl w-full space-y-2.5 transition-all duration-300 ${shellSurface} ${
              isCompact ? "p-2.5" : "p-3"
            }`}
          >
            {/* Destination Input Row */}
            <div
              className={`relative z-10 isolate [transform:translateZ(0)] flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl transition-colors duration-200 ${mobileFieldSurface}`}
            >
              <Search className={`w-4 h-4 shrink-0 ${isDark ? "text-[#FFD26E]" : "text-[#2BB0BB]"}`} />
              <input
                ref={mobileInputRef}
                placeholder="Where to? (e.g. Munnar, Alleppey)"
                aria-label="Search destinations"
                value={destination}
                onChange={handleDestinationChange}
                onFocus={handleDestinationFocus}
                onBlur={handleBlur}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                className={`bg-transparent outline-none text-sm font-medium w-full ${inputText}`}
              />
              {destination && (
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleClearDestination}
                  aria-label="Clear destination"
                  className={`rounded-full p-1 transition-colors ${
                    isDark ? "text-white/60 hover:bg-white/10 hover:text-white" : "text-slate-400 hover:bg-slate-900/5 hover:text-slate-700"
                  }`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Dates & Guests Compact Selector Row */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCheckInClick}
                className={`flex items-center gap-2 px-3 py-2 rounded-2xl text-left transition-all duration-200 active:scale-[0.98] ${mobileFieldSurface} ${focusRing}`}
              >
                <Calendar className={`w-3.5 h-3.5 shrink-0 ${isDark ? "text-[#FFD26E]" : "text-[#1A8491]"}`} />
                <div className="overflow-hidden">
                  <div className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${eyebrowText}`}>
                    Dates
                  </div>
                  <div className={`text-xs font-semibold truncate ${valueText}`}>
                    {checkIn ? format(checkIn, "MMM d") : "Add dates"} – {checkOut ? format(checkOut, "MMM d") : ""}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={handleGuestClick}
                className={`flex items-center gap-2 px-3 py-2 rounded-2xl text-left transition-all duration-200 active:scale-[0.98] ${mobileFieldSurface} ${focusRing}`}
              >
                <Users className={`w-3.5 h-3.5 shrink-0 ${isDark ? "text-[#FFD26E]" : "text-[#1A8491]"}`} />
                <div className="overflow-hidden">
                  <div className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${eyebrowText}`}>
                    Guests
                  </div>
                  <div className={`text-xs font-semibold truncate ${valueText}`}>
                    {getGuestDisplayText()}
                  </div>
                </div>
              </button>
            </div>

            {/* Mobile Search Button */}
            <button
              type="button"
              onClick={handleSearch}
              className={`w-full py-3 rounded-2xl bg-gradient-to-r from-[#2BB0BB] to-[#1A8491] hover:from-[#26a0ab] hover:to-[#167480] text-white font-semibold text-sm shadow-[0_8px_24px_-6px_rgba(43,176,187,0.55)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${focusRing}`}
            >
              <Search className="w-4 h-4" />
              <span>Search Stay</span>
            </button>
          </div>

          {/* Desktop Search Pill (>= 768px) */}
          <div
            className={`relative overflow-hidden hidden md:flex items-center rounded-full p-1.5 transition-all duration-300 ${shellSurface} ${
              isCompact ? "min-h-[56px]" : "min-h-[68px]"
            }`}
          >
            {/* Diagonal glass sheen sweep triggered by GSAP ScrollTrigger on dock */}
            <div
              aria-hidden="true"
              className="search-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent -skew-x-12 opacity-0"
            />

            {/* Where */}
            <div
              className={`search-segment relative flex-[1.4] min-w-0 flex flex-col justify-center rounded-full px-5 ${
                isCompact ? "py-1.5" : "py-2"
              } transition-colors duration-200 ${segmentHover}`}
            >
              <label
                htmlFor="enhanced-search-where"
                className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${eyebrowText}`}
              >
                Where
              </label>
              <div className="flex items-center gap-1.5 mt-0.5">
                <input
                  id="enhanced-search-where"
                  ref={desktopInputRef}
                  placeholder="Search destinations"
                  value={destination}
                  onChange={handleDestinationChange}
                  onFocus={handleDestinationFocus}
                  onBlur={handleBlur}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                  className={`bg-transparent outline-none text-sm lg:text-[15px] font-medium w-full min-w-0 truncate ${inputText}`}
                />
                {destination && (
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={handleClearDestination}
                    aria-label="Clear destination"
                    className={`rounded-full p-1 shrink-0 transition-colors ${
                      isDark
                        ? "text-white/60 hover:bg-white/15 hover:text-white"
                        : "text-slate-400 hover:bg-slate-900/5 hover:text-slate-700"
                    }`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Divider */}
            <div className={`hidden md:block h-7 w-px mx-1 shrink-0 ${dividerClass}`} />

            {/* Check-in */}
            <button
              type="button"
              onClick={handleCheckInClick}
              aria-label="Select check-in date"
              className={`search-segment flex-1 min-w-0 flex flex-col justify-center text-left rounded-full px-5 ${
                isCompact ? "py-1.5" : "py-2"
              } cursor-pointer transition-all duration-200 active:scale-[0.98] ${segmentHover} ${focusRing}`}
            >
              <span className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${eyebrowText}`}>
                Check in
              </span>
              <span className={`text-sm lg:text-[15px] font-semibold mt-0.5 truncate ${valueText}`}>
                {checkIn ? format(checkIn, "MMM d") : format(getToday(), "MMM d")}
              </span>
            </button>

            {/* Divider */}
            <div className={`hidden md:block h-7 w-px mx-1 shrink-0 ${dividerClass}`} />

            {/* Check-out */}
            <button
              type="button"
              onClick={handleCheckOutClick}
              aria-label="Select check-out date"
              className={`search-segment flex-1 min-w-0 flex flex-col justify-center text-left rounded-full px-5 ${
                isCompact ? "py-1.5" : "py-2"
              } cursor-pointer transition-all duration-200 active:scale-[0.98] ${segmentHover} ${focusRing}`}
            >
              <span className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${eyebrowText}`}>
                Check out
              </span>
              <span className={`text-sm lg:text-[15px] font-semibold mt-0.5 truncate ${valueText}`}>
                {checkOut ? format(checkOut, "MMM d") : format(getTomorrow(), "MMM d")}
              </span>
            </button>

            {/* Divider */}
            <div className={`hidden md:block h-7 w-px mx-1 shrink-0 ${dividerClass}`} />

            {/* Who */}
            <button
              type="button"
              onClick={handleGuestClick}
              aria-label="Select number of guests"
              className={`search-segment flex-1 min-w-0 flex flex-col justify-center text-left rounded-full px-5 ${
                isCompact ? "py-1.5" : "py-2"
              } cursor-pointer transition-all duration-200 active:scale-[0.98] ${segmentHover} ${focusRing}`}
            >
              <span className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${eyebrowText}`}>
                Who
              </span>
              <span className={`text-sm lg:text-[15px] font-semibold mt-0.5 truncate ${valueText}`}>
                {getGuestDisplayText()}
              </span>
            </button>

            {/* Inline Search CTA Button */}
            <button
              type="button"
              onClick={handleSearch}
              aria-label="Search homestays"
              className={`search-segment ml-1.5 shrink-0 bg-gradient-to-br from-[#2BB0BB] to-[#1A8491] hover:from-[#26a0ab] hover:to-[#167480] text-white rounded-full flex items-center justify-center gap-2 font-semibold shadow-[0_8px_22px_-4px_rgba(43,176,187,0.55)] ring-1 ring-white/40 transition-all duration-200 hover:scale-[1.03] active:scale-95 ${focusRing} ${
                isCompact ? "h-11 w-11" : "h-12 px-5"
              }`}
            >
              <Search className="w-4 h-4 shrink-0" />
              {!isCompact && <span className="text-sm hidden lg:inline">Search</span>}
            </button>
          </div>

          {/* Portal-based suggestions dropdown */}
          {showSuggestions &&
            createPortal(
              <div
                style={dropdownStyle}
                className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] max-h-90 overflow-y-auto border border-white/80 ring-1 ring-slate-900/[0.06]"
              >
                <div className="px-5 py-3 border-b border-slate-900/[0.06] text-[11px] uppercase tracking-[0.14em] text-slate-500 font-semibold">
                  {isLoading ? "Searching..." : "Suggested destinations"}
                </div>
                <ul className="py-1">
                  {isLoading ? (
                    <li className="flex items-center justify-center px-5 py-4">
                      <Loader2 className="w-5 h-5 animate-spin text-[#2BB0BB]" />
                      <span className="ml-2 text-sm text-slate-600">Searching destinations...</span>
                    </li>
                  ) : predictions.length > 0 ? (
                    predictions.map((prediction) => (
                      <li
                        key={prediction.place_id}
                        className="flex items-center gap-3 mx-1.5 px-3.5 py-2.5 rounded-xl cursor-pointer hover:bg-slate-900/[0.04] transition-colors"
                        onMouseDown={() => handlePlaceSelect(prediction)}
                      >
                        <MapPin className="text-[#2BB0BB] w-5 h-5 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-slate-900 truncate">
                            {prediction.structured_formatting.main_text}
                          </div>
                          <div className="text-xs text-slate-500 truncate">
                            {prediction.structured_formatting.secondary_text}
                          </div>
                        </div>
                      </li>
                    ))
                  ) : error ? (
                    <li className="px-5 py-4 text-sm text-red-500 text-center">
                      <div>API Error: {error}</div>
                      <div className="text-xs text-slate-400 mt-1">
                        {!isInitialized ? "Google Places API is still loading..." : "Please check your Google Maps API configuration"}
                      </div>
                    </li>
                  ) : !isInitialized && destination.trim().length >= 2 ? (
                    <li className="px-5 py-4 text-sm text-slate-500 text-center">
                      <div className="flex items-center justify-center">
                        <Loader2 className="w-4 h-4 animate-spin text-[#2BB0BB] mr-2" />
                        <span>Initializing Google Places...</span>
                      </div>
                    </li>
                  ) : destination.trim().length >= 2 ? (
                    <li className="px-5 py-4 text-sm text-slate-500 text-center">
                      <div>No destinations found</div>
                      <div className="text-xs text-slate-400 mt-1">
                        Try a different search term or check your internet connection
                      </div>
                    </li>
                  ) : (
                    SUGGESTIONS.map((s, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 mx-1.5 px-3.5 py-2.5 rounded-xl cursor-pointer hover:bg-slate-900/[0.04] transition-colors"
                        onMouseDown={() => {
                          setSelectedPlace(null);
                          setDestination(toPlaceToken(s.title));
                          setShowSuggestions(false);
                        }}
                      >
                        <span className="shrink-0">{s.icon}</span>
                        <div className="min-w-0">
                          <div className="font-medium text-slate-900 truncate">
                            {s.title}
                          </div>
                          <div className="text-xs text-slate-500 truncate">
                            {s.subtitle}
                          </div>
                        </div>
                      </li>
                    ))
                  )}
                </ul>
              </div>,
              document.body
            )}
        </div>
        )}

        {/* Date Filter Modal */}
        <DateFilter
          isOpen={showDateFilter}
          onClose={() => setShowDateFilter(false)}
          onSelectDates={handleDateSelect}
          initialDateRange={{ from: checkIn, to: checkOut }}
          currentDateRange={
            checkIn && checkOut ? { from: checkIn, to: checkOut } : undefined
          }
        />

        {/* Guest Filter Modal */}
        <GuestFilter
          isOpen={showGuestFilter}
          onClose={() => setShowGuestFilter(false)}
          guestCount={guestCount}
          onGuestChange={handleGuestChange}
        />
      </GoogleMapsLoader>
    </div>
  );
}
