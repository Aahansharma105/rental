import React from 'react';
import { ShieldCheck, MessageSquare, Calendar, Sparkles, Building, Lock } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: ShieldCheck,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
      title: 'Verified Property Owners',
      desc: 'Every listing undergoes Aadhaar & Govt ID verification badge checks to eliminate fake landlords and brokers.',
    },
    {
      icon: MessageSquare,
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      title: 'Direct Owner Connect',
      desc: 'Chat or request visits directly with owners. No middlemen, no zero-value brokers, and no hidden commission fees.',
    },
    {
      icon: Calendar,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
      title: '1-Click Visit Scheduling',
      desc: 'Pick your preferred date and time slot. Property owners confirm visits instantly with direct contact info.',
    },
    {
      icon: Lock,
      color: 'bg-teal-50 text-teal-600 border-teal-200',
      title: 'Transparent Reservations',
      desc: 'Reserve flats or PG beds online securely with full transparency on rent and refundable security deposit.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Why Choose UrbanNest
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 font-outfit">
            Renting solved for modern India
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Built specifically to eliminate stress, fake listings, and high brokerage fees for students, bachelors, families, and owners alike.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="p-6 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-slate-200 hover:shadow-xl transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${f.color} mb-4`}>
                  <Icon className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-base font-bold text-slate-900 font-outfit mb-2">{f.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
