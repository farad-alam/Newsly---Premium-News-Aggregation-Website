import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Crown,
  Check,
  Star,
  Zap,
  Shield,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Subscription = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState("5-days");
  const [isLoading, setIsLoading] = useState(false);

  const subscriptionPlans = {
    "1-minute": {
      duration: "1 Minute",
      price: 1.99,
      description: "Perfect for testing",
      popular: false,
      savings: null,
    },
    "5-days": {
      duration: "5 Days",
      price: 9.99,
      description: "Great for short-term access",
      popular: true,
      savings: null,
    },
    "10-days": {
      duration: "10 Days",
      price: 17.99,
      description: "Best value for extended reading",
      popular: false,
      savings: "10% OFF",
    },
  };

  const premiumFeatures = [
    {
      icon: Crown,
      title: "Premium Articles",
      description: "Access to exclusive premium content from top publishers",
    },
    {
      icon: Zap,
      title: "Ad-Free Experience",
      description: "Enjoy uninterrupted reading without any advertisements",
    },
    {
      icon: Star,
      title: "Early Access",
      description: "Get first access to new articles before regular users",
    },
    {
      icon: Shield,
      title: "Priority Support",
      description: "24/7 premium customer support for all your needs",
    },
  ];

  const handleSubscribe = () => {
    setIsLoading(true);
    // Simulate loading
    setTimeout(() => {
      navigate("/payment", {
        state: {
          plan: selectedPlan,
          price: subscriptionPlans[selectedPlan].price,
          duration: subscriptionPlans[selectedPlan].duration,
        },
      });
      setIsLoading(false);
    }, 1000);
  };

  const formatExpiryDate = (timestamp) => {
    if (!timestamp) return null;
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mb-6"
            >
              <Crown className="w-10 h-10 text-white" />
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
              Unlock{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Premium
              </span>{" "}
              Content
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get unlimited access to exclusive articles, ad-free reading, and
              premium features
            </p>

            {user?.dbdata.premiumStatus && user?.dbdata.premiumTaken && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full mb-6"
              >
                <Sparkles className="w-4 h-4" />
                <span className="font-medium">
                  Premium Active until{" "}
                  {formatExpiryDate(user.dbdata.premiumTaken)}
                </span>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-8">
              Why Choose Premium?
            </h2>

            <div className="space-y-6">
              {premiumFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-start space-x-4 p-4 rounded-lg bg-card border hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Subscription Plans */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <Card className="relative overflow-hidden">
              {subscriptionPlans[selectedPlan]?.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-4 py-1 text-sm font-medium">
                  Most Popular
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold">
                  Choose Your Plan
                </CardTitle>
                <CardDescription>
                  Select the subscription period that works best for you
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Plan Selector */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Subscription Period
                  </label>
                  <Select value={selectedPlan} onValueChange={setSelectedPlan}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select subscription period" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(subscriptionPlans).map(([key, plan]) => (
                        <SelectItem key={key} value={key}>
                          <div className="flex items-center justify-between w-full">
                            <span>{plan.duration}</span>
                            <div className="flex items-center gap-2 ml-4">
                              <span className="font-semibold">
                                ${plan.price}
                              </span>
                              {plan.savings && (
                                <Badge variant="secondary" className="text-xs">
                                  {plan.savings}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Selected Plan Details */}
                <motion.div
                  key={selectedPlan}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-muted/50 rounded-lg p-4 border"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">
                      {subscriptionPlans[selectedPlan]?.duration} Premium
                    </h3>
                    {subscriptionPlans[selectedPlan]?.savings && (
                      <Badge className="bg-green-100 text-green-800">
                        {subscriptionPlans[selectedPlan].savings}
                      </Badge>
                    )}
                  </div>

                  <p className="text-muted-foreground text-sm mb-3">
                    {subscriptionPlans[selectedPlan]?.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-2xl font-bold text-foreground">
                      <span>${subscriptionPlans[selectedPlan]?.price}</span>
                      <span className="text-sm text-muted-foreground ml-1">
                        /{" "}
                        {subscriptionPlans[
                          selectedPlan
                        ]?.duration.toLowerCase()}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-1" />
                      Instant activation
                    </div>
                  </div>
                </motion.div>

                {/* Features List */}
                <div className="space-y-3">
                  <h4 className="font-medium text-foreground">
                    What's included:
                  </h4>
                  <div className="space-y-2">
                    {[
                      "Unlimited premium articles",
                      "Ad-free reading experience",
                      "Early access to new content",
                      "Priority customer support",
                      "Mobile app access",
                      "Offline reading capability",
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <Button
                  onClick={handleSubscribe}
                  disabled={
                    isLoading ||
                    (user?.dbdata.premiumStatus &&
                      user?.dbdata.premiumTaken > Date.now())
                  }
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold py-3"
                  size="lg"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing...
                    </div>
                  ) : user?.dbdata.premiumStatus &&
                    user?.dbdata.premiumTaken > Date.now() ? (
                    "Already Subscribed"
                  ) : (
                    <div className="flex items-center">
                      Subscribe Now
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  )}
                </Button>
              </CardFooter>
            </Card>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-6 text-center space-y-2"
            >
              <p className="text-sm text-muted-foreground">
                🔒 Secure payment • 📱 Cancel anytime • 💯 30-day money-back
                guarantee
              </p>
              <p className="text-xs text-muted-foreground">
                Join over 10,000+ premium subscribers
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
