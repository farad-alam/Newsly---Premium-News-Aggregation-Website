import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/3d-testimonails";

// Unique reviews data
// const testimonials = [
//   {
//     name: "Ava Green",
//     username: "@ava",
//     body: "Cascade AI made my workflow 10x faster!",
//     img: "https://randomuser.me/api/portraits/women/32.jpg",
//     country: "🇦🇺 Australia",
//   },
//   {
//     name: "Ana Miller",
//     username: "@ana",
//     body: "Vertical marquee is a game changer!",
//     img: "https://randomuser.me/api/portraits/women/68.jpg",
//     country: "🇩🇪 Germany",
//   },
//   {
//     name: "Mateo Rossi",
//     username: "@mat",
//     body: "Animations are buttery smooth!",
//     img: "https://randomuser.me/api/portraits/men/51.jpg",
//     country: "🇮🇹 Italy",
//   },
//   {
//     name: "Maya Patel",
//     username: "@maya",
//     body: "Setup was a breeze!",
//     img: "https://randomuser.me/api/portraits/women/53.jpg",
//     country: "🇮🇳 India",
//   },
//   {
//     name: "Noah Smith",
//     username: "@noah",
//     body: "Best marquee component!",
//     img: "https://randomuser.me/api/portraits/men/33.jpg",
//     country: "🇺🇸 USA",
//   },
//   {
//     name: "Lucas Stone",
//     username: "@luc",
//     body: "Very customizable and smooth.",
//     img: "https://randomuser.me/api/portraits/men/22.jpg",
//     country: "🇫🇷 France",
//   },
//   {
//     name: "Haruto Sato",
//     username: "@haru",
//     body: "Impressive performance on mobile!",
//     img: "https://randomuser.me/api/portraits/men/85.jpg",
//     country: "🇯🇵 Japan",
//   },
//   {
//     name: "Emma Lee",
//     username: "@emma",
//     body: "Love the pause on hover feature!",
//     img: "https://randomuser.me/api/portraits/women/45.jpg",
//     country: "🇨🇦 Canada",
//   },
//   {
//     name: "Carlos Ray",
//     username: "@carl",
//     body: "Great for testimonials and logos.",
//     img: "https://randomuser.me/api/portraits/men/61.jpg",
//     country: "🇪🇸 Spain",
//   },
// ];

const testimonials = [
  {
    name: "Ava Green",
    username: "@ava",
    body: "The in-depth analysis sets this newspaper apart from all others!",
    img: "https://randomuser.me/api/portraits/women/32.jpg",
    country: "🇦🇺 Australia",
  },
  {
    name: "Ana Miller",
    username: "@ana",
    body: "Finally, journalism with integrity and premium quality reporting.",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
    country: "🇩🇪 Germany",
  },
  {
    name: "Mateo Rossi",
    username: "@mat",
    body: "The investigative pieces are worth the subscription alone!",
    img: "https://randomuser.me/api/portraits/men/51.jpg",
    country: "🇮🇹 Italy",
  },
  {
    name: "Maya Patel",
    username: "@maya",
    body: "My morning isn't complete without reading your front page insights.",
    img: "https://randomuser.me/api/portraits/women/53.jpg",
    country: "🇮🇳 India",
  },
  {
    name: "Noah Smith",
    username: "@noah",
    body: "The most trustworthy source in today's media landscape.",
    img: "https://randomuser.me/api/portraits/men/33.jpg",
    country: "🇺🇸 USA",
  },
  {
    name: "Lucas Stone",
    username: "@luc",
    body: "Your foreign correspondents provide perspectives I can't find anywhere else.",
    img: "https://randomuser.me/api/portraits/men/22.jpg",
    country: "🇫🇷 France",
  },
  {
    name: "Haruto Sato",
    username: "@haru",
    body: "The premium edition is beautifully designed - a collector's item!",
    img: "https://randomuser.me/api/portraits/men/85.jpg",
    country: "🇯🇵 Japan",
  },
  {
    name: "Emma Lee",
    username: "@emma",
    body: "Worth every penny for the quality of writing and fact-checking.",
    img: "https://randomuser.me/api/portraits/women/45.jpg",
    country: "🇨🇦 Canada",
  },
  {
    name: "Carlos Ray",
    username: "@carl",
    body: "Your long-form journalism sets the standard for the industry.",
    img: "https://randomuser.me/api/portraits/men/61.jpg",
    country: "🇪🇸 Spain",
  },
];

function TestimonialCard({
  img,
  name,
  username,
  body,
  country,
}) {
  return (
    <Card className="w-50">
      <CardContent>
        <div className="flex items-center gap-2.5">
          <Avatar className="size-9">
            <AvatarImage src={img} alt="@reui_io" />
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <figcaption className="text-sm font-medium text-foreground flex items-center gap-1">
              {name} <span className="text-xs">{country}</span>
            </figcaption>
            <p className="text-xs font-medium text-muted-foreground">
              {username}
            </p>
          </div>
        </div>
        <blockquote className="mt-3 text-sm text-econdary-foreground">
          {body}
        </blockquote>
      </CardContent>
    </Card>
  );
}

export default function Testimonial() {
  return (
    <>
      <div className="text-center my-20">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          What Our Readers Say
        </h2>
        <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
          Real feedback from people who rely on our platform for accurate and
          trustworthy news every day.
        </p>
      </div>

      <div className="border border-border rounded-lg relative flex h-96 w-full flex-row items-center justify-center overflow-hidden gap-1.5 [perspective:300px]">
        <div
          className="flex flex-row items-center gap-4"
          style={{
            transform:
              "translateX(-100px) translateY(0px) translateZ(-100px) rotateX(20deg) rotateY(-10deg) rotateZ(20deg)",
          }}
        >
          {/* Vertical Marquee (downwards) */}
          <Marquee
            vertical
            pauseOnHover
            repeat={3}
            className="[--duration:40s]"
          >
            {testimonials.map((review) => (
              <TestimonialCard key={review.username} {...review} />
            ))}
          </Marquee>
          {/* Vertical Marquee (upwards) */}
          <Marquee
            vertical
            pauseOnHover
            reverse
            repeat={3}
            className="[--duration:40s]"
          >
            {testimonials.map((review) => (
              <TestimonialCard key={review.username} {...review} />
            ))}
          </Marquee>
          {/* Vertical Marquee (upwards) */}
          <Marquee
            vertical
            pauseOnHover
            repeat={3}
            className="[--duration:40s]"
          >
            {testimonials.map((review) => (
              <TestimonialCard key={review.username} {...review} />
            ))}
          </Marquee>
          {/* Vertical Marquee (upwards) */}
          <Marquee
            vertical
            pauseOnHover
            reverse
            repeat={3}
            className="[--duration:40s]"
          >
            {testimonials.map((review) => (
              <TestimonialCard key={review.username} {...review} />
            ))}
          </Marquee>
          {/* Gradient overlays for vertical marquee */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-background"></div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background"></div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
        </div>
      </div>
    </>
  );
}
