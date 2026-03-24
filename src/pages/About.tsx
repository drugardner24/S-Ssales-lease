import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Train, Users, ShieldCheck, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1541427468627-a89a96e5ca1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Locomotive" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">About Us</h1>
          <p className="text-xl text-slate-300">
            S&S Sales and Leasing, LLC has been expanding and growing in the locomotive industry since 1997 with unmatched customer service, a knowledgeable staff and professional business practices.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Your Locomotive Supply Partner</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Our Headquarters are located in Farmington, Utah, and our reach is vast. We reach and assist railroads all over North America, providing advanced knowledge and dedicated service to Railroads in need of updated, and reliable locomotive power.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Our inventory includes all types and models of locomotives for sale, locomotive parts and components for sale, that have all been tested and delivered to our valued customers. S&S is dedicated, and committed to providing railroads with their specific needs, from re-built, re-conditioned, RTO's, and core locomotives and locomotive components. We are here to provide what you are looking for. We strive to supply each and every railroad with the specific locomotive, or locomotive component to keep their Railroad working, and working safely.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Our locomotive component inventory is changing every day, we build our inventory through many channels, from locomotive dismantles, providing trade in assistance, and purchasing and reconditioning locomotive parts and components from all over the country.
              </p>
            </div>
            <div className="md:w-1/2 relative">
              <div className="absolute -inset-4 bg-green-100 rounded-3xl transform rotate-3 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Our Team" 
                className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose S&S</h2>
            <p className="text-lg text-slate-600">We go the extra mile to assist you in keeping your railroad running safely.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
              <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Train className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Extensive Inventory</h3>
              <p className="text-slate-600">
                To view some of our current inventory, check out our Locomotives & Parts page. Our professional staff is here to assist you.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
              <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Unmatched Service</h3>
              <p className="text-slate-600">
                Let us know what you are looking for and allow us to help you locate it. We strive to provide our upmost efforts to get every request fulfilled with the fastest results possible.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
              <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Quality Assured</h3>
              <p className="text-slate-600">
                We meet operational demands for Class I railroads, industrial customers and short line carriers with rebuilt and re-qualified components.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Experience the S&S Difference</h2>
          <p className="text-lg text-slate-600 mb-8">
            Contact us online or call today at 801-451-2796 to learn how we can help.
          </p>
          <Button size="lg" variant="accent" className="text-lg font-bold px-8 py-6 rounded-xl" asChild>
            <Link to="/contact">Get in Touch Today <ArrowRight className="w-5 h-5 ml-2" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
