"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, Navigation, Clock, ExternalLink, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";

const DynamicMap = dynamic(() => import("@/components/ui/DynamicMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#081E18] flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-[#D8BF8A] animate-spin" />
    </div>
  ),
});

const RESORT_COORDS = siteConfig.coordinates;
const RESORT_MAPS_LINK = siteConfig.mapsLink;

export default function MapHero() {
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [routeGeometry, setRouteGeometry] = useState<[number, number][] | null>(null);
  const [status, setStatus] = useState<"idle" | "locating" | "routing" | "success" | "error">("idle");
  const [routeInfo, setRouteInfo] = useState<{ distance: string; duration: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleGetRoute = () => {
    setStatus("locating");

    if (!navigator.geolocation) {
      setErrorMsg("Geolocation is not supported by your browser.");
      setStatus("error");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;

        if (
          !Number.isFinite(userLat) ||
          !Number.isFinite(userLng) ||
          userLat < -90 ||
          userLat > 90 ||
          userLng < -180 ||
          userLng > 180
        ) {
          setErrorMsg("Invalid coordinates received from device.");
          setStatus("error");
          return;
        }

        setUserLocation([userLat, userLng]);
        setStatus("routing");

        try {
          const response = await fetch(
            `https://router.project-osrm.org/route/v1/driving/${encodeURIComponent(userLng)},${encodeURIComponent(userLat)};${RESORT_COORDS.lng},${RESORT_COORDS.lat}?overview=full&geometries=geojson`
          );
          const data = await response.json();

          if (data.code === "Ok" && data.routes.length > 0) {
            const route = data.routes[0];
            const durationMins = Math.round(route.duration / 60);
            const durationText =
              durationMins > 60
                ? `${Math.floor(durationMins / 60)}h ${durationMins % 60}m`
                : `${durationMins} mins`;
            const distanceKm = (route.distance / 1000).toFixed(1);

            setRouteInfo({ duration: durationText, distance: `${distanceKm} km` });
            const coords = route.geometry.coordinates.map((coord: [number, number]) => [coord[1], coord[0]]);
            setRouteGeometry(coords);
            setStatus("success");
          } else {
            throw new Error("Route not found. Please open Google Maps for directions.");
          }
        } catch (err: unknown) {
          setErrorMsg(err instanceof Error ? err.message : "Failed to calculate route.");
          setStatus("error");
        }
      },
      () => {
        setErrorMsg("Location access denied or unavailable.");
        setStatus("error");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <section className="relative z-20 w-full min-h-[640px] lg:min-h-[700px] bg-[#081E18] flex items-center justify-center overflow-hidden pt-28 pb-16 md:py-28">
      {/* Background Interactive Map */}
      <div className="absolute inset-0 z-0">
        <DynamicMap userLocation={userLocation} routeGeometry={routeGeometry} />
        {/* Protective Dark Emerald Scrim ensuring strong text contrast over street labels */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#081E18]/90 via-[#081E18]/65 to-[#081E18]/45 pointer-events-none z-10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F7F3EB] to-transparent pointer-events-none z-10"
        />
      </div>

      {/* Floating UI Panel */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-12">
        {/* Left Typography */}
        <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-3 px-3.5 py-1 rounded-full bg-[#081E18]/90 border border-[#D8BF8A]/35 mb-5">
            <span className="w-2 h-2 rounded-full bg-[#D8BF8A]" />
            <span className="text-[#D8BF8A] uppercase tracking-[0.2em] text-xs font-semibold">
              Your Destination
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-[#F7F3EB] leading-[1.06] mb-5 drop-shadow-lg">
            The Journey Begins Here.
          </h1>

          <p className="text-[#F7F3EB]/85 text-base sm:text-lg font-light max-w-md leading-relaxed">
            Located on Poranki-Nidamanuru Road in Vijayawada. Calculate driving directions from your location or open our verified Google Maps pin.
          </p>
        </div>

        {/* Right Interactive Card */}
        <div className="w-full lg:w-[420px] bg-[#081E18]/92 backdrop-blur-xl border border-[#D8BF8A]/30 p-6 sm:p-8 rounded-2xl shadow-2xl">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-11 h-11 rounded-full bg-[#D8BF8A]/15 flex items-center justify-center shrink-0 border border-[#D8BF8A]/35">
              <MapPin className="text-[#D8BF8A] w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[#F7F3EB] font-serif text-xl mb-1">{siteConfig.name}</h2>
              <p className="text-[#F7F3EB]/80 text-xs sm:text-sm leading-relaxed">
                {siteConfig.address.street}, {siteConfig.address.landmark},<br />
                {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.postalCode}
              </p>
            </div>
          </div>

          {status === "idle" && (
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={handleGetRoute}
                className="w-full btn-primary-gold"
              >
                <Navigation size={14} />
                <span>Calculate My Route</span>
              </button>
              <a
                href={RESORT_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-outline-light"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>
          )}

          {(status === "locating" || status === "routing") && (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <Loader2 className="w-6 h-6 text-[#D8BF8A] animate-spin mb-3" />
              <p className="text-[#F7F3EB]/85 text-sm">
                {status === "locating" ? "Requesting your location..." : "Mapping optimal route..."}
              </p>
            </div>
          )}

          {status === "success" && routeInfo && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <Clock className="w-4 h-4 text-[#D8BF8A] mb-1.5" />
                  <span className="block text-[11px] uppercase tracking-widest text-[#F7F3EB]/65">
                    Est. Drive
                  </span>
                  <span className="text-xl font-serif text-white">{routeInfo.duration}</span>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <Navigation className="w-4 h-4 text-[#D8BF8A] mb-1.5" />
                  <span className="block text-[11px] uppercase tracking-widest text-[#F7F3EB]/65">
                    Distance
                  </span>
                  <span className="text-xl font-serif text-white">{routeInfo.distance}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <a
                  href={
                    userLocation
                      ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(userLocation[0])},${encodeURIComponent(userLocation[1])}&destination=${RESORT_COORDS.lat},${RESORT_COORDS.lng}&travelmode=driving`
                      : RESORT_MAPS_LINK
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-primary-gold"
                >
                  Start Driving
                </a>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="px-4 min-h-[44px] rounded-full border border-white/25 text-white text-xs uppercase tracking-wider hover:bg-white/10 transition-colors"
                >
                  Reset
                </button>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="bg-red-950/60 border border-red-400/30 rounded-xl p-4 text-center">
              <p className="text-red-100 text-sm mb-3">{errorMsg}</p>
              <a
                href={RESORT_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-primary-gold mb-2"
              >
                Open Google Maps Instead
              </a>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-2 text-[#F7F3EB]/75 hover:text-white uppercase tracking-wider text-xs min-h-[36px] px-3"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
