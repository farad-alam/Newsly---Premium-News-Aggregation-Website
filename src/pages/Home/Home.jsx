import React, { useEffect, useState } from "react";
import Subscription from "../Subscription/Subscription";
import Statics from "./sections/Statics";
import PricingSectionCards from "./sections/PricingSec";
import Publisher from "./sections/Publisher";
import TrendingArticles from "./sections/TrendingArticles";
import NewsBentoGrid from "./sections/NewsBentoGrid";
import FactCheckSection from "./sections/FactCheckSection";
import Testimonial from "./sections/Testimonials";
import { useNavigate } from "react-router";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

function Home() {
    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
      const timer = setTimeout(() => {
        setShowModal(true);
      }, 10000); // 10 seconds

      return () => clearTimeout(timer);
    }, []);

    const handleSubscribe = () => {
      setShowModal(false);
      navigate("/subscription");
    };
  return (
    <>
      {/* <NewsBentoGrid></NewsBentoGrid> */}
      <TrendingArticles></TrendingArticles>
      <Publisher></Publisher>
      <FactCheckSection></FactCheckSection>
      <Statics></Statics>
      <Testimonial></Testimonial>
      <PricingSectionCards></PricingSectionCards>

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="bg-zinc-900 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl">Don’t Miss Out!</DialogTitle>
          </DialogHeader>
          <p className="mb-4">
            Subscribe now to unlock unlimited features and exclusive content.
          </p>
          <DialogFooter>
            <Button
              onClick={handleSubscribe}
              className=""
            >
              Go to Subscription
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default Home;
