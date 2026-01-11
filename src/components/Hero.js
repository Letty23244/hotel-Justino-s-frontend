import React from "react";
import BookingCard from "./BookingCard";

const Hero = () => {
  const colors = {
    navy: "#2b2f4a",
    cream: "#e6e8c9"
  };

  const styles = {
    section: {
      position: "relative",
      height: "85vh",
      backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      alignItems: "center",
      padding: "0 8%"
    },
    overlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "linear-gradient(to right, rgba(43, 47, 74, 0.7) 0%, rgba(43, 47, 74, 0) 100%)",
      zIndex: 1
    },
    content: {
      position: "relative",
      zIndex: 2,
      color: colors.cream,
      maxWidth: "600px"
    },
    title: {
      fontSize: "4rem",
      fontWeight: "300",
      lineHeight: 1.1,
      margin: "0 0 20px 0",
      letterSpacing: "-1px",
      textTransform: "uppercase"
    },
    subtitle: {
      fontSize: "1.1rem",
      letterSpacing: "3px",
      textTransform: "uppercase",
      opacity: 0.9,
      fontWeight: 400,
      marginBottom: "10px"
    }
  };

  return (
    <section style={styles.section}>
      {/* Dark overlay */}
      <div style={styles.overlay} />

      {/* Hero Text */}
      <div style={styles.content}>
        <p style={styles.subtitle}>EXPERIENCE KAMPALA</p>
        <h1 style={styles.title}>
          Luxury, Comfort & <br />
          <span style={{ fontWeight: 600 }}>Unforgettable</span>
        </h1>
      </div>

      {/* BookingCard floating at bottom */}
      <div style={{
        position: "absolute",
        zIndex: 3,
        bottom: "-40px",
        left: "8%",
        right: "8%"
      }}>
        <BookingCard />
      </div>
    </section>
  );
};

export default Hero;
