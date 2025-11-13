import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function Pricing() {
  const navigate=useNavigate();
  const plans = [
    {
      name: "Free Plan",
      price: "$0",
      period: "/month",
      features: [
        "Basic AI responses",
        "Limited chat sessions",
        "Community support",
      ],
      highlighted: false,
    },
    {
      name: "Pro Plan",
      price: "$20",
      period: "/month",
      features: [
        "Advanced AI conversations",
        "Unlimited chats",
        "Priority support",
        "Early access to new tools",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise Plan",
      price: "$500",
      period: "/month",
      features: [
        "Custom AI models",
        "Dedicated support team",
        "Integration API access",
        "24/7 uptime guarantee",
      ],
      highlighted: false,
    },
  ]

  return (
    <section className="min-h-screen bg-background text-foreground py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Choose Your Plan
        </h2>

        <div className="grid gap-10 md:grid-cols-3 sm:grid-cols-1">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`rounded-2xl border border-border shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.02] ${
                plan.highlighted
                  ? "bg-blue-600 text-white"
                  : "bg-card text-card-foreground"
              }`}
            >
              <CardHeader className="text-center space-y-2">
                <CardTitle className="text-2xl font-bold">
                  {plan.name}
                </CardTitle>
                <CardDescription
                  className={`text-lg ${
                    plan.highlighted ? "text-blue-100" : "text-muted-foreground"
                  }`}
                >
                  Best for {plan.name === "Free Plan"
                    ? "starters"
                    : plan.name === "Pro Plan"
                    ? "professionals"
                    : "large teams"}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col items-center">
                <div className="text-5xl font-bold">
                  {plan.price}
                  <span className="text-xl font-medium">{plan.period}</span>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <Check
                        className={`h-5 w-5 ${
                          plan.highlighted
                            ? "text-blue-100"
                            : "text-blue-500"
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="mt-8 flex justify-center">
                <Button
                  variant={plan.highlighted ? "secondary" : "default"}
                  size="lg"
                  className="w-full"
                  onClick={()=>navigate("/signup")}
                >
                  {plan.name === "Free Plan"
                    ? "Start for Free"
                    : "Get Started"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
