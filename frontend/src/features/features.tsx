import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Brain,
    Globe,
    MessageSquare,
    Settings,
    ShieldCheck,
    Zap,
} from "lucide-react"

export function Features() {
  const features = [
    {
      icon: <Brain className="h-10 w-10 text-blue-500" />,
      title: "AI-Powered Conversations",
      description:
        "Experience intelligent and engaging chat responses powered by modern AI models.",
    },
    {
      icon: <MessageSquare className="h-10 w-10 text-blue-500" />,
      title: "Real-Time Interaction",
      description:
        "Get instant replies and continue your chats seamlessly with smooth transitions.",
    },
    {
      icon: <Settings className="h-10 w-10 text-blue-500" />,
      title: "Customizable Interface",
      description:
        "Switch between light and dark themes for a more comfortable chatting experience.",
    },
    {
      icon: <ShieldCheck className="h-10 w-10 text-blue-500" />,
      title: "Secure Conversations",
      description:
        "Your privacy is protected with strong encryption and zero data tracking.",
    },
    {
      icon: <Zap className="h-10 w-10 text-blue-500" />,
      title: "Fast & Reliable",
      description:
        "Enjoy lightning-fast performance optimized for both desktop and mobile devices.",
    },
    {
      icon: <Globe className="h-10 w-10 text-blue-500" />,
      title: "Global Access",
      description:
        "Chat anytime, anywhere. Our platform is available 24/7 worldwide.",
    },
  ]

  return (
    <section className="min-h-screen bg-background text-foreground py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Powerful Features
        </h2>

        <div className="grid gap-10 md:grid-cols-3 sm:grid-cols-2">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="rounded-2xl border border-border shadow-sm hover:shadow-lg transition-all hover:scale-[1.02]"
            >
              <CardHeader className="flex flex-col items-center space-y-2">
                {feature.icon}
                <CardTitle className="text-center text-xl">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
