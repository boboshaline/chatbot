import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export function Signup() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);


  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8">
      <Card
        className="
          flex flex-col md:flex-row
          w-full max-w-5xl lg:max-w-6xl xl:max-w-7xl
          overflow-hidden shadow-lg shadow-[var(--shadow-color)/0.15]
          h-auto md:h-[80vh]
          rounded-xl md:rounded-2xl
          bg-card text-card-foreground
          transition-all duration-300
        "
      >
        {/* Left Panel */}
        <div className="md:w-1/3 flex flex-col items-center justify-center relative p-6  text-primary-foreground">
          {/* Tabs */}
          <div className="absolute top-6 left-6 flex space-x-4">
            <button
              className={`font-semibold tracking-wide transition-colors ${
                isLogin ? "text-primary-foreground" : "text-secondary-foreground hover:text-white/90"
              }`}
              onClick={() => setIsLogin(true)}
            >
              LOGIN
            </button>
            <button
              className={`font-semibold tracking-wide transition-colors ${
                !isLogin ? "text-primary-foreground" : "text-secondary-foreground hover:text-white/90"
              }`}
              onClick={() => setIsLogin(false)}
            >
              SIGN UP
            </button>
          </div>

          <div className="text-center mt-12">
            <h2 className="text-xl font-bold">
              {isLogin ? "Welcome Back!" : "Create Account"}
            </h2>
            <p className="text-sm mt-3 opacity-80">
              {isLogin
                ? "Log in to continue your journey"
                : "Join us and start your experience"}
            </p>
          </div>
        </div>

        {/* Right Panel Form */}
        <div className="md:w-2/3 bg-card p-8 md:p-12 flex flex-col justify-center">
          <div className="mb-6 flex flex-col items-center">
            {/* Logo */}
          <div className="p-3 rounded-md mb-4 ">
  <img
    src="/logo.png"
    alt="App Logo"
    className="h-20 w-20 "
  />
</div>

            {/* <h2 className="text-lg font-semibold text-foreground">
              {isLogin ? "Login" : "Sign Up"}
            </h2> */}
          </div> 

          <form className="flex flex-col gap-4 md:gap-6">
            <div>
              <Label htmlFor="email" className="text-muted-foreground">
                Email
              </Label>
              <Input
                type="email"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-input border-border text-foreground"
              />
            </div>

            <div className="relative">
  <Label htmlFor="password" className="text-muted-foreground">
    Password
  </Label>
  <Input
    type={showPassword ? "text" : "password"}
    id="password"
    placeholder="Enter your password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    className="w-full bg-input border-border text-foreground pr-10" // add padding-right for icon space
  />
  
  {/* Eye Icon Button */}
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-6 text-muted-foreground hover:text-foreground"
  >
    {showPassword ? (
      <EyeOff className="w-6 h-6" />
    ) : (
      <Eye className="w-6 h-6" />
    )}
  </button>
</div>


            {isLogin && (
              <a
                href="#"
                className="text-sm self-end text-muted-foreground hover:text-foreground hover:underline"
              >
                Forgot Password?
              </a>
            )}

            <Button
              type="submit"
              className="mt-2 text-white rounded-full py-2 w-full md:w-fit self-end bg-primary hover:bg-primary/90"
            >
              {isLogin ? "Login" : "Sign Up"}
            </Button>

            <div className="text-center mt-4 text-muted-foreground">
              Or {isLogin ? "login" : "sign up"} with
            </div>

            <div className="flex justify-center gap-4 mt-2 flex-wrap">
              <Button
                variant="outline"
                className="flex items-center gap-2 border-border text-foreground"
              >
                <img src="/google.png" alt="Google" className="w-5 h-5" />
                Google
              </Button>
              <Button
                variant="outline"
                className="flex items-center gap-2 border-border text-foreground"
              >
                <img src="/facebook.png" alt="Facebook" className="w-5 h-5" />
                Facebook
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
}
