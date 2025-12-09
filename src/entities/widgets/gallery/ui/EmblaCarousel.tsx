import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";


const images = [
  "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1200&q=85",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=85",
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=85",
  "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=85",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=85",
  "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1200&q=85",
];

export const EmblaCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Карусель */}
      <div className="overflow-hidden rounded-2xl shadow-2xl" ref={emblaRef}>
        <div style={{ display: "flex" }}>
          {images.map((src, index) => (
            <motion.div
              key={index}
              style={{ flex: "0 0 100%", position: "relative" }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                style={{
                  width: "100%",
                  height: "600px",
                  objectFit: "cover",
                  display: "block",
                }}
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>

      

      {/* Точки снизу */}
      <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "30px" }}>
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            style={{
              width: selectedIndex === index ? "40px" : "12px",
              height: "12px",
              borderRadius: "999px",
              background: selectedIndex === index ? "#ec4899" : "#ddd",
              transition: "all 0.4s ease",
              border: "none",
              cursor: "pointer",
            }}
          />
        ))}
      </div>
    </div>
  );
};