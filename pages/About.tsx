import React from 'react';
import { Leaf, Users, Heart, Target } from 'lucide-react';

const About: React.FC<{ setPage: (p: string) => void }> = ({ setPage }) => {
  return (
    <div className="bg-white">
       <div className="bg-slate-50 py-20">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">About MealX</h1>
            <p className="text-xl text-slate-600 leading-relaxed">We're on a mission to create a world where no food goes to waste and no one goes hungry. Through technology and community, we're building bridges between surplus and need.</p>
         </div>
       </div>

       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
             <div>
                <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070&auto=format&fit=crop" className="rounded-2xl shadow-xl" alt="Volunteers packing food" />
             </div>
             <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
                <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-8">
                   <p className="text-lg text-slate-700 italic font-medium">
                      "To eliminate food waste and hunger simultaneously by creating an efficient, technology-driven platform that connects food donors with organizations serving communities in need. We believe that every meal matters and every action counts."
                   </p>
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Vision</h2>
                <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                   <p className="text-lg text-slate-700 italic font-medium">
                      "A world where technology empowers communities to solve hunger and waste problems locally. Where every restaurant, event, and household becomes part of a network of compassion that ensures no one sleeps hungry."
                   </p>
                </div>
             </div>
          </div>

          <div className="mt-32">
             <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-slate-900">Our Story</h2>
                <div className="w-24 h-1 bg-green-500 mx-auto mt-4 rounded-full"></div>
                <p className="text-slate-500 mt-4">Born from a simple observation that sparked a movement</p>
             </div>
             
             <div className="prose prose-lg mx-auto text-slate-600">
                <p>
                   It started with a walk past a restaurant at closing time. Mountains of perfectly good food being thrown away, while just blocks away, a local shelter was struggling to feed everyone who came through their doors.
                </p>
                <p className="mt-4">
                   This jarring contrast sparked the idea for MealX. We realized the problem wasn't a lack of food or a lack of need—it was a lack of connection. Restaurants, catering companies, and event organizers had surplus food but no easy way to get it to those who needed it quickly and safely.
                </p>
                <p className="mt-4">
                   We built a platform to bridge that gap. Starting with just 5 local restaurants and 2 shelters in our pilot program, we've grown into a network that has rescued tons of food and served thousands of meals.
                </p>
             </div>
          </div>

          <div className="mt-32">
             <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">Our Values</h2>
             <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                   { icon: <Heart className="text-red-500" />, title: "Compassion First", desc: "Every decision we make is guided by empathy and care for both people and planet." },
                   { icon: <Users className="text-blue-500" />, title: "Community Driven", desc: "We believe in the power of communities working together to solve local challenges." },
                   { icon: <Leaf className="text-green-500" />, title: "Sustainability", desc: "Creating lasting solutions that benefit both environment and society." },
                   { icon: <Target className="text-amber-500" />, title: "Impact Focused", desc: "Measuring success by the meals delivered and waste prevented, not just numbers." }
                ].map((v, i) => (
                   <div key={i} className="text-center p-6 border border-slate-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                         {v.icon}
                      </div>
                      <h3 className="font-bold text-slate-900 mb-2">{v.title}</h3>
                      <p className="text-sm text-slate-500">{v.desc}</p>
                   </div>
                ))}
             </div>
          </div>
       </div>

       <div className="bg-green-600 py-20 text-center text-white">
          <div className="max-w-3xl mx-auto px-4">
             <h2 className="text-3xl font-bold mb-6">Be Part of the Solution</h2>
             <p className="text-xl text-green-100 mb-8">Whether you're a restaurant with surplus food or an organization serving your community, there's a place for you in our mission.</p>
             <button onClick={() => setPage('donate')} className="bg-white text-green-700 px-8 py-3 rounded-full font-bold hover:bg-green-50 transition-colors">Join as Donor</button>
          </div>
       </div>
    </div>
  );
};

export default About;