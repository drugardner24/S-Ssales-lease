import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Wrench, Search, ArrowRight, Phone } from "lucide-react";

export default function Dismantle() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Locomotive Dismantle & Wanted</h1>
          <p className="text-xl text-slate-300">
            S&S Sales and Leasing is your go-to company when you have a locomotive needing dismantle, or if you have parts to sell.
          </p>
        </div>
      </section>

      {/* Dismantle Section */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://www.sssalesandleasing.com/uploads/files/25/med/photo%201.jpg" 
                  alt="Locomotive Dismantle 1" 
                  className="rounded-2xl shadow-xl w-full object-cover aspect-[3/4]"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://www.sssalesandleasing.com/uploads/files/26/med/photo%202.jpg" 
                  alt="Locomotive Dismantle 2" 
                  className="rounded-2xl shadow-xl w-full object-cover aspect-[3/4] mt-8"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="w-16 h-16 bg-green-100 text-green-700 rounded-2xl flex items-center justify-center mb-6">
                <Wrench className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">S&S Sales and Leasing and Locomotive Dismantle</h2>
              <p className="text-lg text-slate-600 mb-4">
                S&S Sales and Leasing is often involved in Locomotive Dismantle projects. We would like to be your go-to company when you have a locomotive needing dismantle. We will send a representative to your location, evaluate your project and determine the best course of action.
              </p>
              <p className="text-lg text-slate-600 mb-4">
                We harvest all working components out of all our dismantle projects: Locomotive Prime Mover, Auxiliary Generators, Wheel Sets, Air Compressors, Control Stands, Load Regulators, Main Generators, Traction Motors, and all other working locomotive parts. We then send those components to our locomotive shop to inspect and repair if needed and onto our valued customers.
              </p>
              <p className="text-lg text-slate-600 mb-6">
                S&S is quick, efficient and cost effective. We always leave the dismantle site clean and clear of all debris.
              </p>
              
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-8">
                <h3 className="font-bold text-slate-900 mb-2">Evaluate Your Project</h3>
                <p className="text-slate-600 mb-4">Contact Steve Flanders if you would like one of our professional team members to evaluate your dismantle project.</p>
                <div className="flex items-center gap-3 text-green-700 font-bold text-xl">
                  <Phone className="w-6 h-6" />
                  <a href="tel:801-589-4793" className="hover:underline">801-589-4793</a>
                </div>
              </div>

              <Button variant="accent" size="lg" asChild>
                <Link to="/contact">Contact Us About Dismantling <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Wanted Section */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Wanted Locomotives" 
                className="rounded-2xl shadow-xl w-full object-cover aspect-video"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:w-1/2">
              <div className="w-16 h-16 bg-green-100 text-green-700 rounded-2xl flex items-center justify-center mb-6">
                <Search className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Wanted: We Buy Locomotives & Parts</h2>
              <p className="text-lg text-slate-600 mb-6">
                S&S Sales and Leasing is on the search for Locomotive Parts and components, New, Used, Rebuilt, RTO, UTEX. Whether you have a single unit or an entire fleet, we offer competitive pricing and a smooth transaction process.
              </p>
              
              <div className="mb-8">
                <h3 className="font-bold text-slate-900 mb-3">Below is a list of items we are currently looking for:</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-slate-700"><CheckCircle2 className="w-5 h-5 text-green-600" /> F Bearing Wheel Sets</li>
                  <li className="flex items-center gap-2 text-slate-700"><CheckCircle2 className="w-5 h-5 text-green-600" /> EMD, GE, and Hybrid Locomotives</li>
                  <li className="flex items-center gap-2 text-slate-700"><CheckCircle2 className="w-5 h-5 text-green-600" /> Prime movers and locomotive engines</li>
                  <li className="flex items-center gap-2 text-slate-700"><CheckCircle2 className="w-5 h-5 text-green-600" /> Traction motors and main generators</li>
                  <li className="flex items-center gap-2 text-slate-700"><CheckCircle2 className="w-5 h-5 text-green-600" /> Compressors, wheel sets, and parts</li>
                </ul>
              </div>
              
              <p className="text-lg text-slate-600 font-medium mb-8">
                If you have any other Locomotive Parts you need to sell, give us a call.
              </p>

              <Button variant="accent" size="lg" asChild>
                <Link to="/contact">Sell Your Equipment <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-green-600 py-16 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Need a specific component?</h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Our specialists are standing by to help you locate the exact parts you need to keep your railroad running safely.
          </p>
          <Button size="lg" variant="default" className="bg-slate-900 text-white hover:bg-slate-800 text-lg font-bold px-8 py-6 rounded-xl" asChild>
            <Link to="/contact">Contact Us Today</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
