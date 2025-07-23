import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useArticles } from "@/context/ArticleContext";
import Loading from "@/components/Loading";

const news = [
  {
    id: 1,
    title: "AI Takes Over Daily Newsroom",
    description:
      "Major publishers are using AI to write and edit headlines with incredible speed.",
    category: "Tech",
    image:
      "https://www.twipemobile.com/wp-content/uploads/2023/10/ai-newsroom1.png",
  },
  {
    id: 2,
    title: "Global Protests Rise Amid Climate Crisis",
    description:
      "Millions march worldwide to demand urgent action on climate change.",
    category: "World",
    image:
      "https://www.iuf.org/wp-content/uploads/2020/08/markus-spiske-tyfI3RGqL7Y-unsplash-scaled.jpg",
  },
  {
    id: 3,
    title: "Startup Raises $200M to Build Flying Cars",
    description:
      "The future of transport is here as startups race to create air taxis.",
    category: "Business",
    image:
      "https://eu-images.contentstack.com/v3/assets/blt31d6b0704ba96e9d/blt0dedaff28193cf16/681a0a1e5e3b4f179c923d68/AltoVolo2-2048x1277.jpg",
  },
];

export default function TrendingArticles() {
  const [trendingArticle, setTrendingArticle] = useState([]);
  const { articles } = useArticles();
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (articles?.length) {
      const sortedArticles = [...articles]
        .sort((a, b) => b.viewCount - a.viewCount)
        .slice(0, 6);
      setTrendingArticle(sortedArticles);
      setIndex(0); // reset index on new data
      setLoading(false);
    }
  }, [articles]);

  const nextSlide = () =>
    setIndex((prev) =>
      trendingArticle.length ? (prev + 1) % trendingArticle.length : 0
    );

  const prevSlide = () =>
    setIndex((prev) =>
      trendingArticle.length
        ? (prev - 1 + trendingArticle.length) % trendingArticle.length
        : 0
    );

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [trendingArticle]); // include trendingArticle to reset timer on update

  if (loading || trendingArticle.length === 0) {
    return <Loading />;
  }

  return (
    <>
      {/* <div className="text-center my-20">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Trending Now
        </h2>
        <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
          Stay updated with the hottest news today
        </p>
      </div> */}
      <div className="relative w-full h-[500px] overflow-hidden rounded">
        <AnimatePresence initial={false}>
          <motion.div
            key={trendingArticle[index]._id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 w-full h-full bg-cover bg-center rounded-sm"
            style={{ backgroundImage: `url(${trendingArticle[index].image})` }}
          >
            <div className="bg-black/50 dark:bg-black/60 h-full w-full flex items-center px-6 md:px-16">
              <div className="max-w-2xl text-white space-y-4">
                <Badge variant="secondary">
                  {trendingArticle[index].publisher.name}
                </Badge>
                <h1 className="text-3xl md:text-5xl font-bold">
                  {trendingArticle[index].title}
                </h1>
                <p className="text-md md:text-lg text-muted-foreground">
                  {trendingArticle[index].description}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="absolute inset-0 flex items-center justify-between px-4 z-10">
          <Button
            variant="ghost"
            size="icon"
            onClick={prevSlide}
            className="bg-black/30 hover:bg-black/50 text-white"
          >
            <ChevronLeft size={24} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={nextSlide}
            className="bg-black/30 hover:bg-black/50 text-white"
          >
            <ChevronRight size={24} />
          </Button>
        </div>
      </div>
    </>
  );
}
