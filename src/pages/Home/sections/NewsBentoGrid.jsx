// You are given a task to integrate an existing React component in the codebase

// The codebase should support:
// - React with TypeScript
// - Tailwind CSS
// - Modern build tools (Vite/Next.js)

// If your project doesn't support these, provide instructions on how to set them up.

// Copy-paste this component to your project:
// App.tsx

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, User, ExternalLink, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

// interface NewsItem {
//   id: number
//   title: string
//   description: string
//   category: string
//   author: string
//   publishedAt: string
//   readTime: string
//   imageUrl: string
//   trending?: boolean
//   span: string
// }

// interface NewsCardProps {
//   item: NewsItem
//   className?: string
//   onClick?: () => void
// }

const NewsCard = ({ item, className, onClick }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-xl cursor-pointer group",
        "bg-background border border-border shadow-sm",
        className
      )}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative h-full">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {item.trending && (
          <motion.div
            className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <TrendingUp className="w-3 h-3" />
            Trending
          </motion.div>
        )}

        <div className="absolute top-3 left-3">
          <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
            {item.category}
          </span>
        </div>

        <motion.div
          className="absolute inset-x-0 bottom-0 p-4 text-white"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0.9 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-lg font-semibold mb-2 line-clamp-2">
            {item.title}
          </h3>
          
          <motion.p
            className="text-white/80 text-sm mb-3 line-clamp-2"
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: isHovered ? 'auto' : 0, 
              opacity: isHovered ? 1 : 0 
            }}
            transition={{ duration: 0.3 }}
          >
            {item.description}
          </motion.p>

          <div className="flex items-center justify-between text-xs text-white/70">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                {item.author}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {item.readTime}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {item.publishedAt}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          whileHover={{ scale: 1.1 }}
        >
          <ExternalLink className="w-5 h-5 text-white" />
        </motion.div>
      </div>
    </motion.div>
  )
}

// interface NewsBentoGridProps {
//   newsItems?: NewsItem[]
//   title?: string
//   description?: string
// }

const NewsBentoGrid = ({
  newsItems = [
    {
      id: 1,
      title:
        "Breaking: Major Tech Company Announces Revolutionary AI Breakthrough",
      description:
        "Scientists have developed a new artificial intelligence system that can understand and generate human-like responses with unprecedented accuracy.",
      category: "Technology",
      author: "Sarah Johnson",
      publishedAt: "2024-01-15",
      readTime: "5 min read",
      imageUrl:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2532&auto=format&fit=crop",
      trending: true,
      span: "md:col-span-2 md:row-span-2",
    },
    {
      id: 2,
      title: "Climate Summit Reaches Historic Agreement",
      description:
        "World leaders unite on ambitious climate goals for the next decade.",
      category: "Environment",
      author: "Michael Chen",
      publishedAt: "2024-01-14",
      readTime: "3 min read",
      imageUrl:
        "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?q=80&w=2532&auto=format&fit=crop",
      span: "md:col-span-1 md:row-span-1",
    },
    {
      id: 3,
      title: "Space Mission Discovers New Exoplanet",
      description:
        "NASA's latest mission has identified a potentially habitable planet in a nearby star system.",
      category: "Science",
      author: "Dr. Emily Rodriguez",
      publishedAt: "2024-01-13",
      readTime: "4 min read",
      imageUrl:
        "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?q=80&w=2532&auto=format&fit=crop",
      span: "md:col-span-1 md:row-span-1",
    },
    {
      id: 4,
      title: "Global Economy Shows Signs of Recovery",
      description:
        "Economic indicators suggest a positive trend in global markets following recent policy changes.",
      category: "Business",
      author: "Robert Kim",
      publishedAt: "2024-01-12",
      readTime: "6 min read",
      imageUrl:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2532&auto=format&fit=crop",
      span: "md:col-span-2 md:row-span-1",
    },
    {
      id: 5,
      title: "Revolutionary Medical Treatment Shows Promise",
      description:
        "Clinical trials reveal breakthrough therapy for previously untreatable conditions.",
      category: "Health",
      author: "Dr. Lisa Wang",
      publishedAt: "2024-01-11",
      readTime: "7 min read",
      imageUrl:
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=2532&auto=format&fit=crop",
      trending: true,
      span: "md:col-span-1 md:row-span-2",
    },
    {
      id: 6,
      title: "Sports Championship Breaks Viewership Records",
      description:
        "The latest championship game attracted the largest global audience in sports history.",
      category: "Sports",
      author: "Alex Thompson",
      publishedAt: "2024-01-10",
      readTime: "2 min read",
      imageUrl:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2532&auto=format&fit=crop",
      span: "md:col-span-1 md:row-span-1",
    },
    {
      id: 7,
      title: "Sports Championship Breaks Viewership Records",
      description:
        "The latest championship game attracted the largest global audience in sports history.",
      category: "Sports",
      author: "Alex Thompson",
      publishedAt: "2024-01-10",
      readTime: "2 min read",
      imageUrl:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2532&auto=format&fit=crop",
      span: "md:col-span-1 md:row-span-1",
    },
  ],
  title = "Latest News",
  description = "Stay updated with the most important stories from around the world",
}) => {
  const [selectedNews, setSelectedNews] = useState(null);

  const handleNewsClick = (item) => {
    setSelectedNews(item);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* <div className="mb-8 text-center">
        <motion.h1
          className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="text-muted-foreground text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {description}
        </motion.p>
      </div> */}

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
      >
        {newsItems.map((item, index) => (
          <motion.div
            key={item.id}
            className={item.span}
            variants={{
              hidden: { y: 50, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: {
                  type: "spring",
                  stiffness: 300,
                  damping: 25,
                  delay: index * 0.05,
                },
              },
            }}
          >
            <NewsCard
              item={item}
              className="h-full"
              onClick={() => handleNewsClick(item)}
            />
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {selectedNews && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNews(null)}
          >
            <motion.div
              className="bg-background rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedNews.imageUrl}
                  alt={selectedNews.title}
                  className="w-full h-64 object-cover rounded-t-xl"
                />
                <button
                  className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                  onClick={() => setSelectedNews(null)}
                >
                  <ExternalLink className="w-4 h-4 rotate-45" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {selectedNews.category}
                  </span>
                  {selectedNews.trending && (
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      Trending
                    </span>
                  )}
                </div>

                <h2 className="text-2xl font-bold text-foreground mb-4">
                  {selectedNews.title}
                </h2>

                <p className="text-muted-foreground mb-6">
                  {selectedNews.description}
                </p>

                <div className="flex items-center justify-between text-sm text-muted-foreground border-t pt-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {selectedNews.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {selectedNews.readTime}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {selectedNews.publishedAt}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NewsBentoGrid


// Install NPM dependencies:
// ```bash
// npm install framer-motion @remixicon/react
// ```


// Additional setup:
// 1. Make sure you have Tailwind CSS configured in your project
// 2. Update your main App component or create a new component file
// 3. Import and use the component in your application

// The component is designed to work standalone and includes all necessary styling and functionality.