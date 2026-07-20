import Hero from "../Component/sections/Hero";
import Features from "../Component/sections/Features";
import Research from "../Component/sections/Research";
import Statistics from "../Component/sections/Statistics";
import Blogs from "../Component/sections/Blogs";
import Newsletter from "../Component/sections/Newsletter";

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
      <Research />
      <Statistics />
      <Blogs />
      <Newsletter/>
    </>
  );
};

export default Home;