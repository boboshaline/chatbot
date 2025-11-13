import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./components/ui/theme-provider";
import { Features } from "./features/features";
import { Homepage } from "./features/homepage";
import { Navbar } from "./features/navbar";
import { Pricing } from "./features/pricing";
import { Signup } from "./features/signup";

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
    <BrowserRouter>
      <div className="min-h-screen bg-background  ">
        <Navbar />
        <div className="pt-20 flex justify-center items-center h-full">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/signup" element={<Signup/>}/>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
    </ThemeProvider>
  );
}
