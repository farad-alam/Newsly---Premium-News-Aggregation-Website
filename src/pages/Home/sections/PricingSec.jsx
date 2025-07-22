import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const subscriptionPlans = {
  Free: {
    duration: "Unlimited",
    price: 0.0,
    description: "Perfect for testing",
    popular: false,
    savings: null,
    features: [
      "Access to free articles",
      "Limited article views per day",
      "Basic newsletter",
      "No ads",
    ],
  },
  "5-days": {
    duration: "5 Days",
    price: 9.99,
    description: "Great for short-term access",
    popular: true,
    savings: null,
    features: [
      "Unlimited article access",
      "Access to premium stories",
      "Daily newsletter",
      "Ad-free reading",
      "Early access to breaking news",
    ],
  },
  "10-days": {
    duration: "10 Days",
    price: 17.99,
    description: "Best value for extended reading",
    popular: false,
    savings: "10% OFF",
    features: [
      "Unlimited article access",
      "Access to premium stories",
      "Daily newsletter",
      "Ad-free reading",
      "Early access to breaking news",
      "Exclusive editorial insights",
      "Download articles for offline reading",
    ],
  },
};

const SubscriptionPlans = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 py-28">
      <h2 className="text-3xl font-bold text-center mb-17">Choose Your Plan</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {Object.entries(subscriptionPlans).map(([planName, plan]) => (
          <Card
            key={planName}
            className={`border rounded-2xl shadow-md ${
              plan.popular ? "border-blue-600 shadow-blue-100" : ""
            }`}
          >
            <CardContent className="p-6 pb-0 h-full flex flex-col justify-between">
              <div>
                {plan.popular && (
                  <Badge variant="default" className="mb-2 bg-blue-600">
                    Most Popular
                  </Badge>
                )}
                <h3 className="text-2xl font-semibold mb-1 capitalize">
                  {planName}
                </h3>
                <p className="text-muted-foreground mb-1">{plan.description}</p>
                <p className="text-lg font-medium mb-4">{plan.duration}</p>
                <div className="text-4xl font-bold mb-4">
                  {plan.price === 0 ? "Free" : `$${plan.price}`}
                </div>
                {plan.savings && (
                  <p className="text-sm text-green-600 font-semibold mb-4">
                    {plan.savings}
                  </p>
                )}
                <ul className="mb-6 space-y-2">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <Check className="w-4 h-4 text-green-600 mr-2 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                onClick={() => navigate("/subscription")}
                variant="outline"
                className="w-full"
              >
                Get Subscription
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SubscriptionPlans;

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Label } from "@/components/ui/label";
// import { Switch } from "@/components/ui/switch";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { CheckIcon, MinusIcon } from "lucide-react";
// import React from "react";
// import { useNavigate } from "react-router";

// // interface PlanFeature {
// //   type: string;
// //   features: {
// //     name: string,
// //     free: boolean,
// //     startup: boolean,
// //     team: boolean,
// //     enterprise: boolean,
// //   }[];
// // }

// const planFeatures = [
//   {
//     type: "Financial data",
//     features: [
//       {
//         name: "Open/High/Low/Close",
//         free: true,
//         startup: true,
//         team: true,
//         enterprise: true,
//       },
//       {
//         name: "Price-volume difference indicator	",
//         free: true,
//         startup: true,
//         team: true,
//         enterprise: true,
//       },
//     ],
//   },
//   {
//     type: "On-chain data",
//     features: [
//       {
//         name: "Network growth",
//         free: true,
//         startup: false,
//         team: true,
//         enterprise: true,
//       },
//       {
//         name: "Average token age consumed",
//         free: true,
//         startup: false,
//         team: true,
//         enterprise: true,
//       },
//       {
//         name: "Exchange flow",
//         free: false,
//         startup: false,
//         team: true,
//         enterprise: true,
//       },
//       {
//         name: "Total ERC20 exchange funds flow",
//         free: false,
//         startup: false,
//         team: true,
//         enterprise: true,
//       },
//     ],
//   },
//   {
//     type: "Social data",
//     features: [
//       {
//         name: "Dev activity",
//         free: false,
//         startup: true,
//         team: false,
//         enterprise: true,
//       },
//       {
//         name: "Topic search",
//         free: true,
//         startup: true,
//         team: true,
//         enterprise: true,
//       },
//       {
//         name: "Relative social dominance",
//         free: true,
//         startup: true,
//         team: false,
//         enterprise: true,
//       },
//     ],
//   },
// ];

// export default function PricingSectionCards() {
//   const navigate = useNavigate()
//   return (
//     <>
//       <div className="text-center my-20">
//         <h2 className="text-3xl font-bold">Choose Your Plan</h2>
//         <p className="text-muted-foreground mt-2">
//           Free vs Premium – What fits you best?
//         </p>
//       </div>
//       {/* Pricing */}
//       <div className="container mx-auto px-4 md:px-6 2xl:max-w-[1400px] pb-24 lg:pb-32">
//         {/* Title */}
//         <div className="max-w-2xl mx-auto text-center mb-10 lg:mb-14"></div>
//         {/* End Title */}
//         {/* Switch */}
//         {/* <div className="flex justify-center items-center">
//           <Label htmlFor="payment-schedule" className="me-3">
//             Monthly
//           </Label>
//           <Switch id="payment-schedule" />
//           <Label htmlFor="payment-schedule" className="relative ms-3">
//             Annual
//             <span className="absolute -top-10 start-auto -end-28">
//               <span className="flex items-center">
//                 <svg
//                   className="w-14 h-8 -me-6"
//                   width={45}
//                   height={25}
//                   viewBox="0 0 45 25"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     d="M43.2951 3.47877C43.8357 3.59191 44.3656 3.24541 44.4788 2.70484C44.5919 2.16427 44.2454 1.63433 43.7049 1.52119L43.2951 3.47877ZM4.63031 24.4936C4.90293 24.9739 5.51329 25.1423 5.99361 24.8697L13.8208 20.4272C14.3011 20.1546 14.4695 19.5443 14.1969 19.0639C13.9242 18.5836 13.3139 18.4152 12.8336 18.6879L5.87608 22.6367L1.92723 15.6792C1.65462 15.1989 1.04426 15.0305 0.563943 15.3031C0.0836291 15.5757 -0.0847477 16.1861 0.187863 16.6664L4.63031 24.4936ZM43.7049 1.52119C32.7389 -0.77401 23.9595 0.99522 17.3905 5.28788C10.8356 9.57127 6.58742 16.2977 4.53601 23.7341L6.46399 24.2659C8.41258 17.2023 12.4144 10.9287 18.4845 6.96211C24.5405 3.00476 32.7611 1.27399 43.2951 3.47877L43.7049 1.52119Z"
//                     fill="currentColor"
//                     className="text-muted-foreground"
//                   />
//                 </svg>
//                 <Badge className="mt-3 uppercase">Save up to 10%</Badge>
//               </span>
//             </span>
//           </Label>
//         </div> */}
//         {/* End Switch */}
//         {/* Grid */}
//         <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:items-center">
//           {/* Card */}
//           <Card className="flex flex-col">
//             <CardHeader className="text-center pb-2">
//               <CardTitle className="mb-7">Free</CardTitle>
//               <span className="font-bold text-5xl">Free</span>
//             </CardHeader>
//             <CardDescription className="text-center">
//               Forever free
//             </CardDescription>
//             <CardContent className="flex-1">
//               <ul className="mt-7 space-y-2.5 text-sm">
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">1 user</span>
//                 </li>
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">Plan features</span>
//                 </li>
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">Product support</span>
//                 </li>
//               </ul>
//             </CardContent>
//             <CardFooter>
//               <Button
//                 onClick={() => {
//                   navigate("/subscription");
//                 }}
//                 className="w-full"
//                 variant={"outline"}
//               >
//                 Get Subscrption
//               </Button>
//             </CardFooter>
//           </Card>
//           {/* End Card */}
//           {/* Card */}
//           <Card className="border-primary flex flex-col">
//             <CardHeader className="text-center pb-2">
//               <Badge className="uppercase w-max self-center mb-3">
//                 Most popular
//               </Badge>
//               <CardTitle className="!mb-7">Startup</CardTitle>
//               <span className="font-bold text-5xl">£39</span>
//             </CardHeader>
//             <CardDescription className="text-center w-11/12 mx-auto">
//               All the basics for starting a new business
//             </CardDescription>
//             <CardContent className="flex-1">
//               <ul className="mt-7 space-y-2.5 text-sm">
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">2 user</span>
//                 </li>
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">Plan features</span>
//                 </li>
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">Product support</span>
//                 </li>
//               </ul>
//             </CardContent>
//             <CardFooter>
//               <Button
//                 onClick={() => {
//                   navigate("/subscription");
//                 }}
//                 className="w-full"
//               >
//                 Get Subscription
//               </Button>
//             </CardFooter>
//           </Card>
//           {/* End Card */}
//           {/* Card */}
//           <Card className="flex flex-col">
//             <CardHeader className="text-center pb-2">
//               <CardTitle className="mb-7">Team</CardTitle>
//               <span className="font-bold text-5xl">£89</span>
//             </CardHeader>
//             <CardDescription className="text-center  w-11/12 mx-auto">
//               Everything you need for a growing business
//             </CardDescription>
//             <CardContent className="flex-1">
//               <ul className="mt-7 space-y-2.5 text-sm">
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">5 user</span>
//                 </li>
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">Plan features</span>
//                 </li>
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">Product support</span>
//                 </li>
//               </ul>
//             </CardContent>
//             <CardFooter>
//               <Button
//                 onClick={() => {
//                   navigate("/subscription");
//                 }}
//                 className="w-full"
//                 variant={"outline"}
//               >
//                 Get Subscription
//               </Button>
//             </CardFooter>
//           </Card>
//           {/* End Card */}
//           {/* Card */}
//           {/* <Card className="flex flex-col">
//             <CardHeader className="text-center pb-2">
//               <CardTitle className="mb-7">Enterprise</CardTitle>
//               <span className="font-bold text-5xl">149</span>
//             </CardHeader>
//             <CardDescription className="text-center  w-11/12 mx-auto">
//               Advanced features for scaling your business
//             </CardDescription>
//             <CardContent>
//               <ul className="mt-7 space-y-2.5 text-sm">
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">10 user</span>
//                 </li>
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">Plan features</span>
//                 </li>
//                 <li className="flex space-x-2">
//                   <CheckIcon className="flex-shrink-0 mt-0.5 h-4 w-4" />
//                   <span className="text-muted-foreground">Product support</span>
//                 </li>
//               </ul>
//             </CardContent>
//             <CardFooter>
//               <Button className="w-full" variant={"outline"}>
//                 Sign up
//               </Button>
//             </CardFooter>
//           </Card> */}
//           {/* End Card */}
//         </div>
//         {/* End Grid */}

//         {/* Comparison table */}
//         {/*
//         <div className="mt-20 lg:mt-32">
//           <div className="lg:text-center mb-10 lg:mb-20">
//             <h3 className="text-2xl font-semibold dark:text-white">
//               Compare plans
//             </h3>
//           </div>

//           <Table className="hidden lg:table">
//             <TableHeader>
//               <TableRow className="bg-muted hover:bg-muted">
//                 <TableHead className="w-3/12 text-primary">Plans</TableHead>
//                 <TableHead className="w-2/12 text-primary text-lg font-medium text-center">
//                   Free
//                 </TableHead>
//                 <TableHead className="w-2/12 text-primary text-lg font-medium text-center">
//                   Startup
//                 </TableHead>
//                 <TableHead className="w-2/12 text-primary text-lg font-medium text-center">
//                   Team
//                 </TableHead>
//                 <TableHead className="w-2/12 text-primary text-lg font-medium text-center">
//                   Enterprise
//                 </TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {planFeatures.map((featureType) => (
//                 <React.Fragment key={featureType.type}>
//                   <TableRow className="bg-muted/50">
//                     <TableCell colSpan={5} className="font-bold">
//                       {featureType.type}
//                     </TableCell>
//                   </TableRow>
//                   {featureType.features.map((feature) => (
//                     <TableRow
//                       key={feature.name}
//                       className="text-muted-foreground"
//                     >
//                       <TableCell>{feature.name}</TableCell>
//                       <TableCell>
//                         <div className="mx-auto w-min">
//                           {feature.free ? (
//                             <CheckIcon className="h-5 w-5" />
//                           ) : (
//                             <MinusIcon className="h-5 w-5" />
//                           )}
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <div className="mx-auto w-min">
//                           {feature.startup ? (
//                             <CheckIcon className="h-5 w-5" />
//                           ) : (
//                             <MinusIcon className="h-5 w-5" />
//                           )}
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <div className="mx-auto w-min">
//                           {feature.team ? (
//                             <CheckIcon className="h-5 w-5" />
//                           ) : (
//                             <MinusIcon className="h-5 w-5" />
//                           )}
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <div className="mx-auto w-min">
//                           {feature.enterprise ? (
//                             <CheckIcon className="h-5 w-5" />
//                           ) : (
//                             <MinusIcon className="h-5 w-5" />
//                           )}
//                         </div>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </React.Fragment>
//               ))}
//             </TableBody>
//           </Table>

//           <div className="space-y-24 lg:hidden">
//             <section>
//               <div className="mb-4">
//                 <h4 className="text-xl font-medium">Free</h4>
//               </div>
//               <Table>
//                 {planFeatures.map((featureType) => (
//                   <React.Fragment key={featureType.type}>
//                     <TableRow className="bg-muted hover:bg-muted">
//                       <TableCell
//                         colSpan={2}
//                         className="w-10/12 text-primary font-bold"
//                       >
//                         {featureType.type}
//                       </TableCell>
//                     </TableRow>
//                     {featureType.features.map((feature) => (
//                       <TableRow
//                         className="text-muted-foreground"
//                         key={feature.name}
//                       >
//                         <TableCell className="w-11/12">
//                           {feature.name}
//                         </TableCell>
//                         <TableCell className="text-right">
//                           {feature.enterprise ? (
//                             <CheckIcon className="h-5 w-5" />
//                           ) : (
//                             <MinusIcon className="h-5 w-5" />
//                           )}
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </React.Fragment>
//                 ))}
//               </Table>
//             </section>
//             <section>
//               <div className="mb-4">
//                 <h4 className="text-xl font-medium">Startup</h4>
//               </div>
//               <Table>
//                 {planFeatures.map((featureType) => (
//                   <React.Fragment key={featureType.type}>
//                     <TableRow className="bg-muted hover:bg-muted">
//                       <TableCell
//                         colSpan={2}
//                         className="w-10/12 text-primary font-bold"
//                       >
//                         {featureType.type}
//                       </TableCell>
//                     </TableRow>
//                     {featureType.features.map((feature) => (
//                       <TableRow
//                         className="text-muted-foreground"
//                         key={feature.name}
//                       >
//                         <TableCell className="w-11/12">
//                           {feature.name}
//                         </TableCell>
//                         <TableCell className="text-right">
//                           {feature.startup ? (
//                             <CheckIcon className="h-5 w-5" />
//                           ) : (
//                             <MinusIcon className="h-5 w-5" />
//                           )}
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </React.Fragment>
//                 ))}
//               </Table>
//             </section>
//             <section>
//               <div className="mb-4">
//                 <h4 className="text-xl font-medium">Team</h4>
//               </div>
//               <Table>
//                 {planFeatures.map((featureType) => (
//                   <React.Fragment key={featureType.type}>
//                     <TableRow className="bg-muted hover:bg-muted">
//                       <TableCell
//                         colSpan={2}
//                         className="w-10/12 text-primary font-bold"
//                       >
//                         {featureType.type}
//                       </TableCell>
//                     </TableRow>
//                     {featureType.features.map((feature) => (
//                       <TableRow
//                         className="text-muted-foreground"
//                         key={feature.name}
//                       >
//                         <TableCell className="w-11/12">
//                           {feature.name}
//                         </TableCell>
//                         <TableCell className="text-right">
//                           {feature.team ? (
//                             <CheckIcon className="h-5 w-5" />
//                           ) : (
//                             <MinusIcon className="h-5 w-5" />
//                           )}
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </React.Fragment>
//                 ))}
//               </Table>
//             </section>
//             <section>
//               <div className="mb-4">
//                 <h4 className="text-xl font-medium">Enterprise</h4>
//               </div>
//               <Table>
//                 {planFeatures.map((featureType) => (
//                   <React.Fragment key={featureType.type}>
//                     <TableRow className="bg-muted hover:bg-muted">
//                       <TableCell
//                         colSpan={2}
//                         className="w-10/12 text-primary font-bold"
//                       >
//                         {featureType.type}
//                       </TableCell>
//                     </TableRow>
//                     {featureType.features.map((feature) => (
//                       <TableRow
//                         className="text-muted-foreground"
//                         key={feature.name}
//                       >
//                         <TableCell className="w-11/12">
//                           {feature.name}
//                         </TableCell>
//                         <TableCell className="text-right">
//                           {feature.enterprise ? (
//                             <CheckIcon className="h-5 w-5" />
//                           ) : (
//                             <MinusIcon className="h-5 w-5" />
//                           )}
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </React.Fragment>
//                 ))}
//               </Table>
//             </section>
//           </div>

//         </div>
//         */}
//         {/* End Comparison table */}
//       </div>
//       {/* End Pricing */}
//     </>
//   );
// }
