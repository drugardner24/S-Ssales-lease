import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contact Our Professional Team Today!</h1>
          <p className="text-xl text-slate-300">
            Contact us online or call today at 801-451-2796 to learn how we can help.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-slate-50 min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">We're Here to Help</h2>
              <p className="text-lg text-slate-600 mb-12">
                S&S Sales and Leasing is your one stop contact for all your locomotive needs. Whether you’re looking to buy, sell, or lease any type of used locomotive, our experienced team can help.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">Call Us Directly</h3>
                    <p className="text-slate-600 mb-2">Speak with a specialist immediately.</p>
                    <a href="tel:801-451-2796" className="text-2xl font-bold text-green-700 hover:underline">801.451.2796</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">S&S Sales and Leasing General Contact Info</h3>
                    <p className="text-slate-600">
                      PO Box 604<br />
                      Farmington, UT 84025
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200">
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">Our Professional Team</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-slate-900">Steve Flanders</h4>
                      <p className="text-sm text-slate-500 mb-1">Manager</p>
                      <a href="mailto:steve@ssrxrail.com" className="text-green-700 hover:underline text-sm font-medium">steve@ssrxrail.com</a>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Karen Wubker</h4>
                      <p className="text-sm text-slate-500 mb-1">Manager</p>
                      <a href="mailto:karen@ssrxrail.com" className="text-green-700 hover:underline text-sm font-medium">karen@ssrxrail.com</a>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Michael Flanders</h4>
                      <p className="text-sm text-slate-500 mb-1">Sales</p>
                      <a href="mailto:michael@ssrxrail.com" className="text-green-700 hover:underline text-sm font-medium">michael@ssrxrail.com</a>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Curt Sunderland</h4>
                      <p className="text-sm text-slate-500 mb-1">Sales</p>
                      <a href="mailto:curt@ssrxrail.com" className="text-green-700 hover:underline text-sm font-medium">curt@ssrxrail.com</a>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Keara Naisbitt</h4>
                      <p className="text-sm text-slate-500 mb-1">Shipping</p>
                      <a href="mailto:keara@ssrxrail.com" className="text-green-700 hover:underline text-sm font-medium">keara@ssrxrail.com</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Send Us a Message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" placeholder="John" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" placeholder="Doe" required />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="company">Company Name</Label>
                  <Input id="company" placeholder="Railroad Co." />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="john@company.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input id="phone" type="tel" placeholder="(555) 123-4567" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interest">I am interested in:</Label>
                  <select id="interest" className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2">
                    <option>Purchasing Locomotives</option>
                    <option>Leasing Locomotives</option>
                    <option>Locomotive Components</option>
                    <option>Selling Equipment (Wanted)</option>
                    <option>Dismantling Services</option>
                    <option>General Inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">How can we help you? *</Label>
                  <Textarea id="message" placeholder="Please describe the equipment you need, your timeline, or any specific questions..." className="min-h-[120px] resize-y" required />
                </div>

                <Button type="submit" variant="accent" size="lg" className="w-full text-lg font-bold rounded-xl h-14">
                  Submit Request
                </Button>
                <p className="text-xs text-center text-slate-500 mt-4">
                  We respect your privacy. Your information is secure and will never be sold to third parties.
                </p>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
