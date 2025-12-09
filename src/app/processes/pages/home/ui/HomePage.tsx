// src/pages/home/ui/HomePage.tsx
import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Header } from "../../../../../entities/widgets/header/ui/Header";
import { EmblaCarousel } from "../../../../../entities/widgets/gallery/ui/EmblaCarousel";

const fadeUp = {
  hidden: { opacity: 0, y: 80 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.2 } },
};

export const HomePage = () => {
  // Для параллакса
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const images = [
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1800&q=85",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&q=85",
    "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1800&q=85",
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1800&q=85",
  ];
  
  const [currentSlide, setCurrentSlide] = useState(0);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const scaleText = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const opacityText = useTransform(scrollYProgress, [0.3, 0.7], [1, 0]);

  // Для анимации при скролле (остальные секции)
  const aboutRef = useRef(null);
  const isInView = useInView(aboutRef, { once: true, margin: "-100px" });

  return (
    <>
      <Header />
      {/* ПАРАЛЛАКС ГЕРОЙ + СЛАЙДЕР С КНОПКАМИ */}
      <section ref={heroRef} className="hero" style={{ height: "100vh", overflow: "hidden", position: "relative" }}>
        {/* Массив фоток для слайдера */}
        {[
          "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1800&q=85",
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&q=85",
          "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1800&q=85",
          "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1800&q=85",
        ].map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentSlide === index ? 1 : 0 }}
            transition={{ duration: 1.2 }}
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "brightness(0.75)",
              y: yBg,
            }}
          />
        ))}

        {/* Тёмная подложка */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.6))",
        }} />

        {/* КНОПКИ ВЛЕВО/ВПРАВО */}
        <button
          onClick={() => setCurrentSlide(prev => (prev === 0 ? images.length - 1 : prev - 1))}
          style={{
            position: "absolute",
            left: "40px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.2)",
            backdropFilter: "blur(10px)",
            border: "none",
            width: "70px",
            height: "70px",
            borderRadius: "50%",
            fontSize: "32px",
            color: "white",
            cursor: "pointer",
            zIndex: 20,
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.4)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
        >
          ←
        </button>

        <button
          onClick={() => setCurrentSlide(prev => (prev === images.length - 1 ? 0 : prev + 1))}
          style={{
            position: "absolute",
            right: "40px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255,255,255,0.2)",
            backdropFilter: "blur(10px)",
            border: "none",
            width: "70px",
            height: "70px",
            borderRadius: "50%",
            fontSize: "32px",
            color: "white",
            cursor: "pointer",
            zIndex: 20,
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.4)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
        >
          →
        </button>

        {/* ТОЧКИ ВНИЗУ */}
        <div style={{
          position: "absolute",
          bottom: "50px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "12px",
          zIndex: 20,
        }}>
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              style={{
                width: currentSlide === index ? "40px" : "12px",
                height: "12px",
                borderRadius: "999px",
                background: currentSlide === index ? "#ec4899" : "rgba(255,255,255,0.5)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.4s ease",
              }}
            />
          ))}
        </div>

        {/* Контент по центру */}
        <motion.div
          style={{
            y: yText,
            scale: scaleText,
            opacity: opacityText,
            position: "relative",
            zIndex: 10,
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            textAlign: "center",
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="hiragana"
            style={{ fontSize: "220px", marginBottom: "20px" }}
          >
            あ
          </motion.div>

          <div className="pink-blob" style={{
            width: "300px",
            height: "300px",
            background: "rgba(255,182,193,0.5)",
            filter: "blur(120px)",
            position: "absolute",
            zIndex: -1,
          }} />

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1.4 }}
            style={{
              fontSize: "120px",
              fontWeight: 300,
              letterSpacing: "22px",
              marginLeft: "22px",
              textShadow: "0 20px 40px rgba(0,0,0,0.6)",
            }}
          >
            Sakura
          </motion.h1>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section ref={aboutRef}>
        <div className="container grid-2">
          <motion.img
            src="https://i.pinimg.com/736x/df/5a/d7/df5ad774dd0c5f059cbf579c0c789465.jpg"
            alt="Interior"
            className="rounded shadow"
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h2 variants={fadeUp} className="h2">
              Sakura
            </motion.h2>
            <motion.p variants={fadeUp} className="text-body">
              We have created an unusual space combining Japanese minimalism with modern European comfort...
            </motion.p>

            <motion.div variants={fadeUp} className="food-grid">
              {[
                { src: "https://i.pinimg.com/736x/5f/f0/6b/5ff06b2840a0466cd101191c5e1db236.jpg", label: "Food" },
                { src: "https://i.pinimg.com/736x/ec/1f/7b/ec1f7b8356bbb1f4b33bba059b93329d.jpg", label: "Drinks" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ overflow: "hidden", borderRadius: "12px" }}
                >
                  <img src={item.src} alt="" className="rounded shadow-sm" />
                  <div className="text-small" style={{ textAlign: "center", marginTop: "12px" }}>
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* MENU */}
      <section style={{ background: "#faf6f3" }}>
        <div className="container grid-2">
          <motion.img
            src="https://i.pinimg.com/736x/39/a3/7e/39a37efbeed08fd96ec3ba1b33c988c1.jpg"
            alt="Temple"
            className="rounded shadow"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.6 }}
          />

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <h2 className="h2">Menu</h2>

            {["Nikkei", "Omakase"].map((title, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.3 }}
                style={{ marginBottom: "60px" }}
              >
                <h3 className="h3">{title}</h3>
                <p className="text-body">
                  {title === "Nikkei"
                    ? "Japanese techniques in combination with Peruvian ingredients — bright, fresh and unexpected combinations..."
                    : "“I trust the chef” — a tasting set of 12–16 courses, where every dish is a surprise. Available only by pre-order."}
                </p>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ display: "flex", alignItems: "center", gap: "30px", marginTop: "40px" }}
            >
              <img
                src="https://i.pinimg.com/1200x/7e/64/59/7e6459144f7108cf5d7523ff3b1d1dd5.jpg"
                alt="Chef"
                className="chef-img shadow"
              />
              <div>
                <div style={{ fontWeight: 600, fontSize: "20px" }}>Akira Yamamoto</div>
                <div style={{ color: "#888", fontSize: "14px" }}>Brand-chef Sakura</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* GALLERY — СВАЙП КАРУСЕЛЬ */}
      <section style={{ padding: "140px 0", background: "#fff" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="h2"
            style={{ marginBottom: "80px" }}
          >
            Gallery
          </motion.h2>

          <EmblaCarousel />
        </div>
      </section>

    </>
  );
};