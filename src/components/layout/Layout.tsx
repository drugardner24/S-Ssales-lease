import { Outlet, Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, ChevronRight, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Locomotives & Parts", path: "/inventory" },
    { name: "Dismantle & Wanted", path: "/dismantle" },
    { name: "About Us", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50 text-slate-900">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white text-xs sm:text-sm py-2 px-4 flex justify-between items-center">
        <div className="container mx-auto flex justify-between items-center">
          <span className="hidden sm:inline-block font-medium">Locomotive Components, Sales and Service</span>
          <span className="sm:hidden font-medium">Locomotive Sales & Service</span>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 font-semibold text-green-600">
              <Phone className="w-3 h-3" />
              <a href="tel:801-451-2796" className="hover:underline">801.451.2796</a>
            </span>
            <span className="hidden md:flex items-center gap-2 font-semibold text-green-600">
              <Mail className="w-3 h-3" />
              <a href="mailto:karen@ssrxrail.com" className="hover:underline">karen@ssrxrail.com</a>
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-200 border-b",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-slate-200 py-2"
            : "bg-white border-transparent py-4"
        )}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="https://www.sssalesandleasing.com/uploads/files/13/xlarge/logo.png" 
              alt="S&S Sales and Leasing" 
              className={cn("transition-all duration-200", isScrolled ? "h-12" : "h-16 md:h-20")}
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-bold uppercase tracking-wide transition-colors hover:text-green-700",
                  location.pathname === link.path ? "text-green-700" : "text-slate-700"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="accent" asChild className="font-bold rounded-md px-6 shadow-lg shadow-green-700/20">
              <Link to="/contact">Get a Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[110px] z-40 bg-white border-t border-slate-100 p-4 flex flex-col gap-4 shadow-xl">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "p-4 rounded-lg text-lg font-semibold flex justify-between items-center",
                  location.pathname === link.path ? "bg-green-50 text-green-800" : "text-slate-700 hover:bg-slate-50"
                )}
              >
                {link.name}
                <ChevronRight className="w-5 h-5 opacity-50" />
              </Link>
            ))}
          </nav>
          <div className="mt-auto pb-8 flex flex-col gap-4">
            <Button variant="accent" size="lg" asChild className="w-full font-bold text-lg rounded-xl">
              <Link to="/contact">Get a Quote</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="w-full font-bold text-lg rounded-xl">
              <a href="tel:801-451-2796">
                <Phone className="w-5 h-5 mr-2" />
                Call 801.451.2796
              </a>
            </Button>
          </div>
        </div>
      )}

      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300 py-16 border-t border-slate-800">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 bg-white p-2 rounded inline-block">
              <img 
                src="https://www.sssalesandleasing.com/uploads/files/13/xlarge/logo.png" 
                alt="S&S Sales and Leasing" 
                className="h-12"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-sm text-slate-400 mb-6">
              S&S locates, sells and delivers locomotives and their components to Class I railroads, industrial customers and short line carriers throughout the U.S.
            </p>
            <div className="flex gap-4">
              <a href="mailto:karen@ssrxrail.com" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-700 transition-colors">
                <Mail className="w-5 h-5 text-white" />
              </a>
              <a href="https://www.linkedin.com/in/michael-flanders-9928b08/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-700 transition-colors">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
              </a>
              <a href="https://twitter.com/SSSalesLeasing" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-700 transition-colors">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
              <a href="https://www.facebook.com/sssalesandleasing" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-700 transition-colors">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="hover:text-green-600 transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Categories</h3>
            <ul className="space-y-3">
              <li><Link to="/inventory?category=locomotives" className="hover:text-green-600 transition-colors">Locomotives</Link></li>
              <li><Link to="/inventory?category=prime-movers" className="hover:text-green-600 transition-colors">Prime Movers</Link></li>
              <li><Link to="/inventory?category=traction-motors" className="hover:text-green-600 transition-colors">Traction Motors</Link></li>
              <li><Link to="/inventory?category=main-generators" className="hover:text-green-600 transition-colors">Main Generators</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Sales & Support</p>
                  <a href="tel:801-451-2796" className="hover:text-green-600 transition-colors">801.451.2796</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Email Us</p>
                  <a href="mailto:karen@ssrxrail.com" className="hover:text-green-600 transition-colors break-all">karen@ssrxrail.com</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} S&S Sales & Leasing | all rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
