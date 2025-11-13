import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowUp, Mic, PlusCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { handleMicClick } from "./utils/microphone";

interface Message {
  id: number;
  text: string;
  type: "user" | "ai";
}

export function Homepage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hello! How can I help you today?", type: "ai" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [firstMessageSent, setFirstMessageSent] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Scroll to bottom whenever messages update
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Remove dummy AI message on first message
    if (!firstMessageSent) {
      setMessages([]);
      setFirstMessageSent(true);
    }

    const userMsg: Message = { id: Date.now(), text: inputValue, type: "user" };
    setMessages((prev) => [...prev, userMsg]);

    // Simulate AI response
    setTimeout(() => {
      const aiMsg: Message = { id: Date.now() + 1, text: `AI says: You typed "${inputValue}"`, type: "ai" };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1000);

    setInputValue("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileMsg: Message = { id: Date.now(), text: `Uploaded file: ${file.name}`, type: "user" };
      setMessages((prev) => [...prev, fileMsg]);
    }
  };


  

 return (
  <section className="min-h-screen text-white flex flex-col justify-center items-center text-center px-4 sm:px-6 overflow-x-hidden">
    {/* CHANGE: Updated max-w-3xl to md:max-w-4xl lg:max-w-5xl
    */}
<div className="w-full px-2 sm:px-4 md:px-6 lg:px-0 max-w-3xl md:max-w-4xl lg:max-w-5xl">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 ">
        Chat with <span className="text-blue-400">AI</span>
      </h1>
      <p className="text-gray-400 mb-8 text-base sm:text-lg px-2">
        Simply ask your AI chatbot assistant to generate anything you want.
      </p>

      <Card className="mt-5 rounded-xl text-left">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
<div className="flex items-center justify-center">
  <img
    src="/logo.png"       
    alt="App Logo"
    className="h-12 w-12 object-contain"  
  />
</div>
          <Button
            variant="ghost"
            size="sm"
            className="text-blue-700 hover:text-blue-900 dark:text-gray-400 dark:hover:text-gray-200"
            onClick={() => setMessages([])}
          >
            Clear chat
          </Button>
        </CardHeader>

        <CardContent>
          <ScrollArea ref={scrollRef} className="h-[250px] sm:h-[300px] pr-2">
            <div className="space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-3 rounded-lg max-w-[85%] sm:max-w-[80%] ${
                    msg.type === "user"
                      ? "ml-auto bg-blue-500/80 text-white w-fit"
                      : "bg-blue-50 text-slate-900 w-fit"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Input + Icons */}
          <div className="relative w-full mt-4">
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              onChange={handleFileChange}
            />

            <Input
              type="text"
              placeholder="Enter your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              className="w-full pr-32 pl-10 bg-blue-50 text-slate-900 border-blue-300 focus-visible:ring-blue-400 dark:bg-slate-800/70 dark:text-gray-300 dark:border-slate-700"
            />

            {/* Plus icon */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-blue-200 dark:hover:bg-slate-700 transition"
                >
                  <PlusCircle className="text-blue-500 w-5 h-5 dark:text-blue-400" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-40">
                <DropdownMenuItem onClick={handleFileSelect}>Upload File</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Send + Mic */}
            <div className="absolute right-1 top-1/2 -translate-y-1/2 flex gap-1 sm:gap-2">
              <Button
                size="sm"
                variant="outline"
                className="flex items-center p-2 dark:text-blue-400 dark:border-blue-400"
                onClick={() => handleMicClick(setInputValue, handleSend)}
              >
                <Mic className="w-5 h-5 text-blue-500 dark:text-blue-400" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="bg-blue-500 hover:bg-blue-600 px-3 py-1 flex items-center text-sm text-white"
                onClick={handleSend}
              >
                <ArrowUp className="w-5 h-5 text-blue-500" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
);
}
