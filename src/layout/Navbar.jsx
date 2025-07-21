import { Book, Menu, Sunset, Trees, Zap } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ModeToggle } from "@/components/mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/context/AuthContext";
import Loading from "@/components/Loading";

const Navbar1 = ({
  logo = {
    url: "/",
    src: "https://media.istockphoto.com/id/929047972/vector/world-news-flat-vector-icon-news-symbol-logo-illustration-business-concept-simple-flat.jpg?s=612x612&w=0&k=20&c=5jpcJ7xejjFa2qKCzeOXKJGeUl7KZi9qoojZj1Kq_po=",
    alt: "Newsly Logo",
    title: "Newsly",
  },
  menu = [
    {
      title: "Add Articles",
      url: "/add-article",
    },
    {
      title: "Subscription",
      url: "/subscription",
    },
    {
      title: "My Articles",
      url: "/my-articles",
    },
    {
      title: "My Profile",
      url: "/profile",
    },
  ],
  auth = {
    login: { title: "Login", url: "/login" },
    signup: { title: "Sign up", url: "/signup" },
    logout: { title: "Logout", url: "#" },
  },
}) => {
  const defaultAvater =
    "https://img.lovepik.com/png/20231125/man-avatar-image-for-profile-child-diverse-guy_693690_wh860.png";
  const { user, isLoading, logout } = useAuth();
  if (isLoading) {
    return <Loading />;
  }
  return (
    <section className="">
      <div className="container">
        {/* Desktop Menu */}
        <nav className="hidden items-center justify-between lg:flex">
          {/* Left side: Logo + Menu */}
          <div className="flex items-center gap-10">
            {/* Logo */}
            <a href={logo.url} className="flex items-center gap-2">
              <img src={logo.src} className="max-h-8" alt={logo.alt} />
              <span className="text-lg font-semibold tracking-tighter">
                {logo.title}
              </span>
            </a>
            {/* Menu items */}
            <NavigationMenu>
              <NavigationMenuList className="flex gap-2">
                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="/"
                    className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-accent-foreground"
                  >
                    Home
                  </NavigationMenuLink>
                  <NavigationMenuLink
                    href="/articles"
                    className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-accent-foreground"
                  >
                    All Articles
                  </NavigationMenuLink>
                </NavigationMenuItem>
                {user && menu.map((item) => renderMenuItem(item))}
                {/* if user have primium subcription */}
                {user?.dbdata?.premiumStatus && (
                  <>
                    <NavigationMenuItem>
                      <NavigationMenuLink
                        href="/premium-article"
                        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-accent-foreground"
                      >
                        Premium Articles
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  </>
                )}
                {/* If user admin then diaply dasbord menu */}
                {user?.dbdata?.role === "admin" ? (
                  <>
                    <NavigationMenuItem>
                      <NavigationMenuLink
                        href="/admin"
                        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-accent-foreground"
                      >
                        Dashboard
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  </>
                ) : (
                  ""
                )}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right side: Auth buttons */}
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <Avatar>
                  <a href="/profile">
                    <AvatarImage
                      src={user?.photoURL || defaultAvater}
                      alt={user?.displayName || "User Avatar"}
                    />
                  </a>
                </Avatar>
                <Button
                  className="cursor-pointer"
                  onClick={logout}
                  asChild
                  size="sm"
                >
                  <p>{auth.logout.title}</p>
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="outline" size="sm">
                  <a href={auth.login.url}>{auth.login.title}</a>
                </Button>
                <Button asChild size="sm">
                  <a href={auth.signup.url}>{auth.signup.title}</a>
                </Button>
              </>
            )}

            <ModeToggle />
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className="block lg:hidden">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href={logo.url} className="flex items-center gap-2">
              <img src={logo.src} className="max-h-8" alt={logo.alt} />
            </a>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>
                    <a href={logo.url} className="flex items-center gap-2">
                      <img src={logo.src} className="max-h-8" alt={logo.alt} />
                    </a>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6 p-4">
                  <Accordion
                    type="single"
                    collapsible
                    className="flex w-full flex-col gap-4"
                  >
                    {menu.map((item) => renderMobileMenuItem(item))}
                  </Accordion>

                  <div className="flex flex-col gap-3">
                    <ModeToggle></ModeToggle>
                    {user ? (
                      <>
                        <Avatar>
                          <a href="/profile">
                            <AvatarImage
                              src={user?.photoURL || defaultAvater}
                              alt={user?.displayName || "User Avatar"}
                            />
                          </a>
                        </Avatar>
                        <Button
                          className="cursor-pointer"
                          onClick={logout}
                          asChild
                          size="sm"
                        >
                          <p>{auth.logout.title}</p>
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button asChild variant="outline" size="sm">
                          <a href={auth.login.url}>{auth.login.title}</a>
                        </Button>
                        <Button asChild size="sm">
                          <a href={auth.signup.url}>{auth.signup.title}</a>
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </section>
  );
};

const renderMenuItem = (item) => {
  if (item.items) {
    return (
      <NavigationMenuItem key={item.title}>
        <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
        <NavigationMenuContent className="bg-popover text-popover-foreground">
          {item.items.map((subItem) => (
            <NavigationMenuLink asChild key={subItem.title} className="w-80">
              <SubMenuLink item={subItem} />
            </NavigationMenuLink>
          ))}
        </NavigationMenuContent>
      </NavigationMenuItem>
    );
  }

  return (
    <NavigationMenuItem key={item.title}>
      <NavigationMenuLink
        href={item.url}
        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-accent-foreground"
      >
        {item.title}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};

const renderMobileMenuItem = (item) => {
  if (item.items) {
    return (
      <AccordionItem key={item.title} value={item.title} className="border-b-0">
        <AccordionTrigger className="text-md py-0 font-semibold hover:no-underline">
          {item.title}
        </AccordionTrigger>
        <AccordionContent className="mt-2">
          {item.items.map((subItem) => (
            <SubMenuLink key={subItem.title} item={subItem} />
          ))}
        </AccordionContent>
      </AccordionItem>
    );
  }

  return (
    <a key={item.title} href={item.url} className="text-md font-semibold">
      {item.title}
    </a>
  );
};

const SubMenuLink = ({ item }) => {
  return (
    <a
      className="flex flex-row gap-4 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-muted hover:text-accent-foreground"
      href={item.url}
    >
      <div className="text-foreground">{item.icon}</div>
      <div>
        <div className="text-sm font-semibold">{item.title}</div>
        {item.description && (
          <p className="text-sm leading-snug text-muted-foreground">
            {item.description}
          </p>
        )}
      </div>
    </a>
  );
};

export default Navbar1;

// items: [
//   {
//     title: "Blog",
//     description: "The latest industry news, updates, and info",
//     icon: <Book className="size-5 shrink-0" />,
//     url: "#",
//   },
//   {
//     title: "Company",
//     description: "Our mission is to innovate and empower the world",
//     icon: <Trees className="size-5 shrink-0" />,
//     url: "#",
//   },
//   {
//     title: "Careers",
//     description: "Browse job listing and discover our workspace",
//     icon: <Sunset className="size-5 shrink-0" />,
//     url: "#",
//   },
//   {
//     title: "Support",
//     description:
//       "Get in touch with our support team or visit our community forums",
//     icon: <Zap className="size-5 shrink-0" />,
//     url: "#",
//   },
// ]

// items: [
//   {
//     title: "Help Center",
//     description: "Get all the answers you need right here",
//     icon: <Zap className="size-5 shrink-0" />,
//     url: "#",
//   },
//   {
//     title: "Contact Us",
//     description: "We are here to help you with any questions you have",
//     icon: <Sunset className="size-5 shrink-0" />,
//     url: "#",
//   },
//   {
//     title: "Status",
//     description: "Check the current status of our services and APIs",
//     icon: <Trees className="size-5 shrink-0" />,
//     url: "#",
//   },
//   {
//     title: "Terms of Service",
//     description: "Our terms and conditions for using our services",
//     icon: <Book className="size-5 shrink-0" />,
//     url: "#",
//   },
// ]
