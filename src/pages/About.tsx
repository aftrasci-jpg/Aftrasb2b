import React from 'react';
import { Target, Eye, Rocket, Users, Globe, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const values = [
    { title: 'Vision', desc: 'Devenir un acteur panafricain majeur du négoce international en facilitant les échanges entre les continents.', icon: Eye },
    { title: 'Mission', desc: 'Faciliter les échanges commerciaux internationaux en offrant un service de sourcing fiable et sécurisé.', icon: Rocket },
    { title: 'Valeurs', desc: 'Intégrité, transparence, efficacité et engagement envers la réussite de nos partenaires.', icon: Target },
  ];

  return (
    <div className="pb-24 space-y-24">
      {/* Hero */}
      <section className="bg-emerald-900 text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">À Propos de Nous</h1>
            <p className="text-emerald-100 text-xl leading-relaxed">
              Africa Trading Solutions est une société de négoce international et d'intermédiation commerciale dédiée à la facilitation des échanges mondiaux.
            </p>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-1/3 h-full bg-emerald-800/20 skew-x-12 transform translate-x-20" />
      </section>

      {/* Who we are */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-600">Qui sommes-nous</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Votre partenaire de confiance en Afrique</h3>
              <p className="text-gray-500 text-lg leading-relaxed">
                Fondée avec la vision de combler le fossé entre les producteurs africains et les marchés mondiaux, Africa Trading Solutions s'est imposée comme un partenaire stratégique pour les entreprises cherchant à optimiser leur chaîne d'approvisionnement.
              </p>
              <p className="text-gray-500 text-lg leading-relaxed">
                Nous agissons comme un pont, identifiant les meilleures opportunités, négociant les conditions les plus favorables et assurant une logistique sans faille pour nos clients.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <p className="text-4xl font-bold text-emerald-600">100%</p>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Engagement</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-bold text-emerald-600">50+</p>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Partenaires</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1000"
                alt="Team"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Mission Values */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((v, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-12 bg-gray-50 rounded-3xl space-y-6 text-center group hover:bg-emerald-900 hover:text-white transition-all duration-500"
              >
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-emerald-800 group-hover:text-emerald-400 transition-all">
                  <v.icon className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold">{v.title}</h4>
                <p className="text-gray-500 leading-relaxed group-hover:text-emerald-100">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
