import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Settings, Train, Wrench, PackageSearch } from "lucide-react";

export default function Home() {
  const featuredItems = [
    {
      title: "MP15DC Locomotive",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/210/result_IMG8484-2.jpg",
      link: "/inventory"
    },
    {
      title: "SW1001 Switcher Locomotive",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/206/result_IMG5164.jpg",
      link: "/inventory"
    },
    {
      title: '54" Fan Assembly',
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/201/result_2814640---Fan-Assembly-.jpg",
      link: "/inventory"
    },
    {
      title: "GP15 Locomotive",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/193/result_IMG0133-2.jpg",
      link: "/inventory"
    },
    {
      title: "7 Groove Sheave",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/192/result_image2.jpg",
      link: "/inventory"
    },
    {
      title: "MP15 AC Locomotive",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/89/result_20251005172047.jpg",
      link: "/inventory"
    },
    {
      title: "Locomotive Seat",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/86/result_IMG8690.jpg",
      link: "/inventory"
    },
    {
      title: "EMD GP38 Locomotive",
      image: "https://www.sssalesandleasing.com/uploads/listing_mgr/81/result_IMG0282.jpg",
      link: "/inventory"
    }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1541427468627-a89a96e5ca1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Locomotive" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Your <span className="text-green-600">Locomotive</span> Specialist
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 font-medium">
              S&S locates, sells and delivers locomotives and their components to Class I railroads, industrial customers and short line carriers throughout the U.S.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="accent" className="text-lg font-bold px-8 py-6 rounded-md" asChild>
                <Link to="/inventory">View Inventory</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg font-bold px-8 py-6 rounded-md bg-white/10 border-white/20 text-white hover:bg-white hover:text-slate-900" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">One Stop Contact for All Your Locomotive Needs</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                S&S Sales and Leasing is your locomotive specialist, here to work for you, with a professional staff and unmatched Customer Service. Specializing in locomotive Sales, Leasing, and Purchasing.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                With S&S you can count on our vast inventory of locomotives and locomotive components, including EMD, GE, and Hybrid Locomotives, prime movers - locomotive engines, Traction Motors, main generators, compressors, wheel sets, load regulators and other miscellaneous components for sale.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-semibold">
                If we don't have it, we will get it, just ask! We go the extra mile to assist you in keeping your railroad running safely.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 text-center">
                <Train className="w-10 h-10 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-slate-900">Locomotives</h3>
                <p className="text-sm text-slate-500 mt-2">EMD, GE, and Hybrid Locomotives for sale or lease.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 text-center">
                <Settings className="w-10 h-10 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-slate-900">Prime Movers</h3>
                <p className="text-sm text-slate-500 mt-2">High-quality locomotive engines ready for shipment.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 text-center">
                <Wrench className="w-10 h-10 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-slate-900">Components</h3>
                <p className="text-sm text-slate-500 mt-2">Traction motors, main generators, compressors & more.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 text-center">
                <PackageSearch className="w-10 h-10 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-slate-900">We Buy</h3>
                <p className="text-sm text-slate-500 mt-2">Looking to sell? We buy locomotives and components.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Locomotives and Components */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Featured Locomotives and Components</h2>
              <p className="text-lg text-slate-600">Available for immediate sale or lease.</p>
            </div>
            <Button variant="outline" className="hidden md:flex" asChild>
              <Link to="/inventory">View All Inventory</Link>
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredItems.map((item, i) => (
              <Link key={i} to={item.link} className="group relative rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all block">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 line-clamp-2 group-hover:text-green-700 transition-colors">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" className="w-full" asChild>
              <Link to="/inventory">View All Inventory</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Video / About Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <a href="https://youtu.be/44LhsH6OpsA?si=1ALWgsSBn3Ojg4gp" target="_blank" rel="noopener noreferrer" className="block relative rounded-2xl overflow-hidden group">
                <img 
                  src="https://www.sssalesandleasing.com/uploads/files/51/med/salesleasingvideo.png" 
                  alt="SS sales video" 
                  className="w-full object-cover aspect-video opacity-80 group-hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                </div>
              </a>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-6">Your Go-To Locomotive Supply Partner</h2>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                We have an extensive inventory of rebuilt, re-qualified and Running Take Out (RTO) components currently available and ready for shipment.
              </p>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                The S&S service includes defining and consulting so the right locomotive and or locomotive components can be supplied to support the success of the S&S clients. From locomotive prime movers to auxiliary generators, S&S is your go-to locomotive supply partner. We meet operational demands for Class I railroads, industrial customers and short line carriers.
              </p>
              <Button size="lg" variant="accent" className="font-bold text-lg" asChild>
                <Link to="/contact">Contact Us Today</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
