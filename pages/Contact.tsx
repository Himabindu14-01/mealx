import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
// Import Utensils/Users/Heart locally for this file's icons to work without prop drilling
import { Utensils, Users, Heart } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Get in Touch</h1>
          <p className="text-xl text-slate-600">Ready to join the fight against food waste? Have questions about our platform? We'd love to hear from you and help you get started.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
           <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                  <Mail />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Email Us</h3>
              <p className="text-slate-500 mb-4">General inquiries and support</p>
              <a href="mailto:hello@mealx.com" className="text-green-600 font-medium hover:underline">hello@mealx.com</a>
           </div>

           <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                  <Phone />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Call Us</h3>
              <p className="text-slate-500 mb-4">Monday to Friday, 9am - 6pm PST</p>
              <a href="tel:+15551233663" className="text-green-600 font-medium hover:underline">+1 (555) 123-FOOD</a>
           </div>

           <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                  <MapPin />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Visit Us</h3>
              <p className="text-slate-500 mb-4">Mumbai, India</p>
              <a href="#" className="text-green-600 font-medium hover:underline">Schedule an appointment</a>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
           {/* Contact Form */}
           <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
              <form className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-slate-50" placeholder="Rahul" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-slate-50" placeholder="Sharma" />
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-slate-50" placeholder="rahul@example.com" />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Organization (Optional)</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-slate-50" placeholder="Your restaurant, NGO, or company" />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-slate-50">
                        <option>How can we help?</option>
                        <option>Partnership Inquiry</option>
                        <option>Technical Support</option>
                        <option>Press & Media</option>
                        <option>Other</option>
                    </select>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                    <textarea className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-slate-50 h-32" placeholder="Tell us more about your inquiry..."></textarea>
                 </div>
                 <button className="w-full py-4 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center">
                    <Send className="w-4 h-4 mr-2" /> Send Message
                 </button>
              </form>
           </div>

           {/* Info/Map Section */}
           <div>
               <h2 className="text-2xl font-bold text-slate-900 mb-6">Partnership Opportunities</h2>
               <p className="text-slate-600 mb-8">Join our growing network of partners working together to eliminate food waste and fight hunger in communities across the country.</p>
               
               <div className="space-y-6">
                   <div className="flex items-start">
                       <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 mr-4">
                           <Utensils className="text-green-600" />
                       </div>
                       <div>
                           <h4 className="font-bold text-slate-900 text-lg">Restaurant Partnership</h4>
                           <p className="text-slate-500 text-sm">Join our network of food donors and make a daily impact</p>
                       </div>
                   </div>
                   <div className="flex items-start">
                       <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 mr-4">
                           <Users className="text-green-600" />
                       </div>
                       <div>
                           <h4 className="font-bold text-slate-900 text-lg">NGO Partnership</h4>
                           <p className="text-slate-500 text-sm">Receive regular food donations for your community programs</p>
                       </div>
                   </div>
                    <div className="flex items-start">
                       <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 mr-4">
                           <Heart className="text-green-600" />
                       </div>
                       <div>
                           <h4 className="font-bold text-slate-900 text-lg">Corporate Partnership</h4>
                           <p className="text-slate-500 text-sm">Integrate food donation into your company's CSR initiatives</p>
                       </div>
                   </div>
               </div>

               <div className="mt-12 bg-green-50 p-8 rounded-xl border border-green-100">
                   <h3 className="font-bold text-slate-900 mb-2">Quick Partnership</h3>
                   <p className="text-slate-600 text-sm mb-4">Ready to get started right away? Contact us via WhatsApp for immediate assistance.</p>
                   <button className="flex items-center text-green-700 font-bold hover:underline">
                        <Phone className="w-4 h-4 mr-2" /> WhatsApp Us
                   </button>
               </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;