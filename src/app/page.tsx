import Header from "@/components/Header";
import Hero from "@/components/Hero";
// Membership is hidden for now: add it back to this import and un-comment it below.
import { About, Attractions, PhotoBanner, Pricing, WhyUs } from "@/components/Sections";
import RevealObserver from "@/components/RevealObserver";
import Birthday from "@/components/Birthday";
import Shop from "@/components/Shop";
import Gallery from "@/components/Gallery";
// Testimonials is hidden until after the opening: add it back to this import and un-comment it below.
import { BookingForm, FAQ, FloatingActions, Footer } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <About />
        <PhotoBanner />
        <Attractions />
        <Pricing />
        <Birthday />
        <Shop />
        {/* <Membership /> */}
        <Gallery />
        {/* <Testimonials /> */}
        <FAQ />
        <BookingForm />
      </main>
      <Footer />
      <FloatingActions />
      <RevealObserver />
    </>
  );
}
