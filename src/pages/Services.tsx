import React from 'react';
import { Search, Handshake, Truck, ShieldCheck, ArrowRight, Users, Globe, Zap, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      title: 'Recherche de fournisseurs fiables',
      desc: 'Nous identifions et auditons les meilleurs fournisseurs mondiaux pour répondre à vos besoins spécifiques en termes de qualité, de prix et de délais.',
      icon: Search,
      details: ['Audit de conformité', 'Vérification des certifications', 'Évaluation de la capacité de production']
    },
    {
      title: 'Négociation commerciale',
      desc: 'Nos experts négocient pour vous les meilleures conditions contractuelles, optimisant ainsi vos coûts d\'achat et sécurisant vos marges.',
      icon: Handshake,
      details: ['Optimisation des prix', 'Conditions de paiement favorables', 'Gestion des contrats']
    },
    {
      title: 'Intermédiation commerciale',
      desc: 'Nous facilitons les échanges entre acheteurs et vendeurs en assurant une communication fluide et une sécurisation des transactions.',
      icon: Users,
      details: ['Mise en relation stratégique', 'Sécurisation des paiements', 'Gestion des litiges']
    },
    {
      title: 'Organisation logistique et suivi',
      desc: 'Nous gérons l\'ensemble de la chaîne logistique, de l\'enlèvement des marchandises à la livraison finale, en assurant un suivi en temps réel.',
      icon: Truck,
      details: ['Transport multimodal', 'Dédouanement et transit', 'Suivi de cargaison']
    }
  ];

  return (
    <div className="pb-24 space-y-24">
      {/* Hero */}
      <section className="bg-emerald-900 text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Nos Services</h1>
            <p className="text-emerald-100 text-xl leading-relaxed">
              Une expertise complète pour sécuriser et optimiser vos échanges commerciaux internationaux.
            </p>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-1/3 h-full bg-emerald-800/20 skew-x-12 transform translate-x-20" />
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-12 border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <service.icon className="w-8 h-8" />
                </div>
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{service.desc}</p>
                  <ul className="space-y-3">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-900 rounded-3xl p-16 text-center text-white space-y-8 relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Besoin d'un service spécifique ?</h2>
            <p className="text-emerald-100 text-lg max-w-2xl mx-auto">
              Contactez-nous pour discuter de vos besoins particuliers. Nos experts sont là pour vous accompagner.
            </p>
          </div>
          <div className="relative z-10 flex justify-center gap-4">
            <Link to="/contact" className="bg-white text-emerald-900 px-12 py-4 rounded-full font-bold hover:bg-emerald-50 transition-all flex items-center gap-2">
              Contactez-nous <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-emerald-800 rounded-full opacity-50" />
          <div className="absolute -left-20 -top-20 w-48 h-48 bg-emerald-800 rounded-full opacity-50" />
        </div>
      </section>
    </div>
  );
};

export default Services;
