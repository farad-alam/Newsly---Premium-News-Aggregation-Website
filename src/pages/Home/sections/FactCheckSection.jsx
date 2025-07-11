import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

// interface FactCheckItem {
//   id: number;
//   myth: string;
//   fact: string;
//   source: string;
//   date: string;
//   category: string;
// }

const data = [
  {
    id: 1,
    myth: "Vaccines cause infertility.",
    fact: "There's no scientific evidence supporting this. WHO and CDC confirm safety.",
    source: "https://www.cdc.gov/vaccinesafety",
    date: "2025-07-09",
    category: "Health",
  },
  {
    id: 2,
    myth: "5G spreads COVID-19.",
    fact: "5G technology does not spread viruses. This claim is scientifically false.",
    source: "https://www.who.int",
    date: "2025-07-01",
    category: "Technology",
  },
  {
    id: 3,
    myth: "Earth will be destroyed by a rogue planet next month.",
    fact: "NASA confirms no such celestial body is on a collision course with Earth.",
    source: "https://www.nasa.gov/factcheck",
    date: "2025-06-20",
    category: "Science",
  },
];

export default function FactCheckSection() {
  return (
    <section className="py-12 px-4 md:px-12 bg-background text-foreground">
      <div className="text-center my-20">
        <h2 className="text-3xl font-bold">Fact Check & Myth Busters</h2>
        <p className="text-muted-foreground mt-2">
          Debunking misinformation and setting the record straight.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.map((item) => (
          <Card
            key={item.id}
            className="border rounded-2xl shadow-md hover:shadow-lg transition"
          >
            <CardContent className="p-5 space-y-4">
              <div>
                <Badge variant="destructive">Myth</Badge>
                <h3 className="font-semibold text-lg mt-2">{item.myth}</h3>
              </div>

              <div>
                <Badge variant="default">Fact</Badge>
                <p className="text-sm mt-1 text-muted-foreground">
                  {item.fact}
                </p>
              </div>

              <div className="flex justify-between items-center text-xs text-muted-foreground pt-4">
                <span>📅 {item.date}</span>
                <span>🏷️ {item.category}</span>
              </div>

              <a
                href={item.source}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-primary hover:underline text-sm"
              >
                Read Source <ArrowRight className="w-4 h-4" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
