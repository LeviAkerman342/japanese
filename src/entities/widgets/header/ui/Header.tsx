// src/entities/widgets/header/ui/Header.tsx
import { useState } from "react";
import { Container } from "../../../../shared/ui/Container";
import { BookingModal } from "../../../features/booking/ui/BookingModal";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBooking, setShowBooking] = useState(false);

  const toggleMenu = () => setIsOpen(prev => !prev);
  const closeMenu = () => setIsOpen(false);

  const openBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    closeMenu();
    setShowBooking(true);
  };

  return (
    <>
      <header className="header">
        <Container>
          <div className="header-inner">
            {/* Логотип */}
            <svg width="110" height="36" viewBox="0 0 110 36" xmlns="http://www.w3.org/2000/svg">
              <text x="0" y="26" fontFamily="serif" fontSize="28" fontWeight="300" fill="currentColor" letterSpacing="0.1em">
                Sakura
              </text>
            </svg>

            {/* Десктоп */}
            <nav className="desktop-nav">
              <a href="#menu">Menu</a>
              <a href="#gallery">Gallery</a>
              <a href="#" onClick={openBooking}>Reservations</a>
              <a href="#contact">Contact</a>
            </nav>

            {/* Бургер */}
            <button
              onClick={toggleMenu}
              className={`burger ${isOpen ? "open" : ""}`}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </Container>

        {/* Мобильное меню */}
        <div 
          className={`mobile-menu ${isOpen ? "open" : ""}`}
          onClick={closeMenu}
        >
          <div className="mobile-menu-content" onClick={e => e.stopPropagation()}>
            <a href="#menu" onClick={closeMenu}>Menu</a>
            <a href="#gallery" onClick={closeMenu}>Gallery</a>
            <a href="#" onClick={openBooking}>Reservations</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </div>
        </div>
      </header>

      <BookingModal isOpen={showBooking} onClose={() => setShowBooking(false)} />
    </>
  );
};