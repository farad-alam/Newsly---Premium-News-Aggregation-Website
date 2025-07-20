import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import {
  CreditCard,
  Lock,
  ArrowLeft,
  Check,
  Shield,
  Crown,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Swal from "sweetalert2";

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { updateUserPremium } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
  });

  // Get plan details from navigation state
  const { plan, price, duration } = location.state || {};

  // Redirect if no plan data
  if (!plan || !price || !duration) {
    navigate("/subscription");
    return null;
  }

  const handleInputChange = (field, value) => {
    setPaymentData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const formatCardNumber = (value) => {
    // Remove all non-digits
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    // Add spaces every 4 digits
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4);
    }
    return v;
  };

  const handlePayment = async () => {
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      // Update user premium status
      updateUserPremium(plan);

      setIsProcessing(false);
      Swal.fire({
        icon: "success",
        title : "Subcription purchsed successfully"
      })
      // Navigate to success page or back to articles
      navigate("/", {
        state: {
          paymentSuccess: true,
          plan: duration,
        },
      });
    }, 3000);
  };

  const isFormValid = () => {
    return (
      paymentData.cardNumber.replace(/\s/g, "").length >= 16 &&
      paymentData.expiryDate.length >= 5 &&
      paymentData.cvv.length >= 3 &&
      paymentData.cardholderName.trim().length > 0
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Header */}
      <header className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              onClick={() => navigate("/subscription")}
              className="flex items-center text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Subscription
            </Button>

            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-muted-foreground">
                Secure Payment
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Crown className="w-5 h-5 mr-2 text-amber-500" />
                  Order Summary
                </CardTitle>
                <CardDescription>
                  Review your subscription details
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className=" border-amber-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-foreground">
                      Premium Subscription
                    </h3>
                    <span className="text-2xl font-bold text-foreground">
                      ${price}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-3">
                    {duration} of unlimited premium access
                  </p>

                  <div className="space-y-2">
                    {[
                      "Unlimited premium articles",
                      "Ad-free reading experience",
                      "Early access to new content",
                      "Priority customer support",
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-muted-foreground">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-lg font-semibold">
                    <span>Total</span>
                    <span>${price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Billed once • Cancel anytime
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Payment Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Payment Information
                </CardTitle>
                <CardDescription>
                  Enter your payment details securely
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Cardholder Name
                  </label>
                  <Input
                    placeholder="John Doe"
                    value={paymentData.cardholderName}
                    onChange={(e) =>
                      handleInputChange("cardholderName", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Card Number
                  </label>
                  <Input
                    placeholder="1234 5678 9012 3456"
                    value={paymentData.cardNumber}
                    onChange={(e) =>
                      handleInputChange(
                        "cardNumber",
                        formatCardNumber(e.target.value)
                      )
                    }
                    maxLength={19}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Expiry Date
                    </label>
                    <Input
                      placeholder="MM/YY"
                      value={paymentData.expiryDate}
                      onChange={(e) =>
                        handleInputChange(
                          "expiryDate",
                          formatExpiryDate(e.target.value)
                        )
                      }
                      maxLength={5}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      CVV
                    </label>
                    <Input
                      placeholder="123"
                      value={paymentData.cvv}
                      onChange={(e) =>
                        handleInputChange(
                          "cvv",
                          e.target.value.replace(/\D/g, "")
                        )
                      }
                      maxLength={4}
                      type="password"
                    />
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3 border">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Lock className="w-4 h-4" />
                    <span>
                      Your payment information is encrypted and secure
                    </span>
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <Button
                  onClick={handlePayment}
                  disabled={!isFormValid() || isProcessing}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-3"
                  size="lg"
                >
                  {isProcessing ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing Payment...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <Lock className="w-4 h-4 mr-2" />
                      Complete Payment ${price}
                    </div>
                  )}
                </Button>
              </CardFooter>
            </Card>

            {/* Security Notice */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-6 text-center space-y-2"
            >
              <p className="text-sm text-muted-foreground">
                🔒 256-bit SSL encryption • 💳 PCI DSS compliant • 🛡️ Fraud
                protection
              </p>
              <p className="text-xs text-muted-foreground">
                Your subscription will be activated immediately after payment
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
