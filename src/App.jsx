import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Reviews from "./components/Reviews";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";

const App = () => {
  return (
    <main className="pt-16">
      {/* NAVBAR */}
      <Navbar />

      {/* HOME */}
      <section id="home">
        <Hero />
      </section>

      {/* SERVICES */}
      <section id="services">
        <Services />
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio">
        <Portfolio />
      </section>

      {/* ABOUT */}
      <section id="about">
        <About />
      </section>

      {/* REVIEWS */}
      <section id="reviews">
        <Reviews />
      </section>

      {/* CONTACT */}
      <section id="contact">
        <ContactUs />
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
};

export default App;



