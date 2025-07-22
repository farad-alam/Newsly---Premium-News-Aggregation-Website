import { Card, CardContent } from "@/components/ui/card"
import { useArticles } from "@/context/ArticleContext";

// const brands = [
//   { name: "Google", logo: "/logos/google.png" },
//   { name: "Facebook", logo: "/logos/facebook.png" },
//   { name: "Netflix", logo: "/logos/netflix.png" },
//   { name: "Amazon", logo: "/logos/amazon.png" },
//   { name: "Tesla", logo: "/logos/tesla.png" },
//   { name: "OpenAI", logo: "/logos/openai.png" },
//   { name: "YouTube", logo: "/logos/youtube.png" },
// ]

export default function Publisher() {
  const { publishers } = useArticles();
  const brands = publishers;
  return (
    <>
      <div className="text-center my-20">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Featured Publishers
        </h2>
        <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
          Trusted voices from around the world
        </p>
      </div>

      <div className="overflow-hidden py-6">
        <div className="whitespace-nowrap animate-scroll flex gap-6">
          {brands.map((brand, idx) => (
            <Card
              key={idx}
              className="min-w-[260px] flex-shrink-0 bg-white dark:bg-zinc-900 shadow-md border"
            >
              <CardContent className="flex flex-col items-center justify-center p-4">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="h-16 w-16 object-contain mb-2 rounded-2xl"
                />
                <span className="text-lg font-medium text-center">
                  {brand.name}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
