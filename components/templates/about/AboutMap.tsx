"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

// مختصات تقریبیه! روی نقطه‌ی دقیق فروشگاه توی گوگل مپ راست‌کلیک کن و عددها رو اینجا بذار
const POSITION: [number, number] = [32.637, 51.718];

export default function AboutMap() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;

    // لیفلت به window نیاز داره، پس فقط توی مرورگر لودش می‌کنیم
    import("leaflet").then((L) => {
      if (cancelled || !ref.current) return;
      map = L.map(ref.current, { scrollWheelZoom: false }).setView(
        POSITION,
        15,
      );
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(map);

      const icon = L.divIcon({
        className: "",
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        html: '<span style="display:block;width:24px;height:24px;border-radius:50%;background:#c6a15a;border:4px solid #14100c;box-shadow:0 0 0 6px rgba(198,161,90,.45)"></span>',
      });
      L.marker(POSITION, { icon, title: "آتر" })
        .addTo(map)
        .bindPopup("فروشگاه عود آتر")
        .openPopup();
    });

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div
      ref={ref}
      dir="ltr"
      className="isolate h-[22rem] w-full lg:h-[28rem]"
    />
  );
}
