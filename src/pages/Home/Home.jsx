import React from "react";
import Subscription from "../Subscription/Subscription";
import Statics from "./sections/Statics";
import PricingSectionCards from "./sections/PricingSec";
import Publisher from "./sections/Publisher";
import TrendingArticles from "./sections/TrendingArticles";
import NewsBentoGrid from "./sections/NewsBentoGrid";
import FactCheckSection from "./sections/FactCheckSection";
import Testimonial from "./sections/Testimonials";

function Home() {
  return (
    <>
    <NewsBentoGrid></NewsBentoGrid>
    <TrendingArticles></TrendingArticles>
      <Publisher></Publisher>
      <FactCheckSection></FactCheckSection>
      <Statics></Statics>
      <Testimonial></Testimonial>
      <PricingSectionCards></PricingSectionCards>
    </>
  );
}

export default Home;
