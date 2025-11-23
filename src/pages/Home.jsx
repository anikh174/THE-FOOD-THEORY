import Banner from "../components/Home/Banner";
import Hero from "../components/Home/Hero";
import Intro from "../components/Home/Intro";
import Itemslider from "../components/Home/Itemslider";
import Omenu from "../components/Home/Omenu";
import Sabout from "../components/Home/Sabout";
import Testimonials from "../components/Home/Testimonials";

export default function Home() {
  return (
    <>
      <Banner />
      <Hero />
      <Itemslider />
      <Intro />
      <Omenu />
      <Sabout />
      <Testimonials />
    </>
  );
}
