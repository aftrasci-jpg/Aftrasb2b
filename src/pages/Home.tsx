import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Handshake, Truck, ShieldCheck, ArrowRight, Users, Globe, Zap, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Slider } from '../components/Slider';

const Home = () => {
  const slides = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000',
      title: 'Africa Trading Solutions – Votre partenaire de négoce international',
      subtitle: 'Votre partenaire de négoce international fiable'
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1591084728795-1149f32d9866?auto=format&fit=crop&q=80&w=2000',
      title: 'Nous trouvons les bons fournisseurs pour vos besoins',
      subtitle: 'Nous identifions les meilleurs fournisseurs pour vos besoins'
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=2000',
      title: 'Transactions sécurisées et accompagnement complet',
      subtitle: 'Transactions sécurisées et accompagnement complet'
    }
  ];

  const steps = [
    { title: 'Identification', desc: 'Nous analysons vos besoins spécifiques.', icon: Search },
    { title: 'Sourcing', desc: 'Nous identifions les meilleurs fournisseurs mondiaux.', icon: Globe },
    { title: 'Négociation', desc: 'Nous négocions les meilleures conditions pour vous.', icon: Handshake },
    { title: 'Logistique', desc: 'Nous organisons le transport et le suivi complet.', icon: Truck },
  ];

  const services = [
    { title: 'Recherche fournisseurs', desc: 'Accès à un réseau mondial de fournisseurs certifiés.', icon: Search },
    { title: 'Négociation commerciale', desc: 'Optimisation des coûts et des conditions contractuelles.', icon: Handshake },
    { title: 'Intermédiation commerciale', desc: 'Facilitation des échanges et sécurisation des transactions.', icon: Users },
    { title: 'Logistique et suivi', desc: 'Gestion de la chaîne logistique de bout en bout.', icon: Truck },
  ];

  const reasons = [
    { title: 'Réseau international', desc: 'Présence sur plusieurs continents pour un sourcing optimal.', icon: Globe },
    { title: 'Expertise métier', desc: 'Des années d\'expérience dans le négoce international.', icon: Zap },
    { title: 'Sécurisation', desc: 'Processus rigoureux pour garantir la sécurité de vos échanges.', icon: ShieldCheck },
    { title: 'Optimisation', desc: 'Réduction des coûts et des délais de livraison.', icon: CheckCircle2 },
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Slider */}
      <Slider slides={slides} />

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-900 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 text-white relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Prêt à lancer votre demande ?</h2>
            <p className="text-emerald-100 text-lg max-w-xl">
              Créez un compte entreprise pour envoyer vos Lettres d'Intention d'Achat (LOI) et suivre l'avancement de vos demandes en temps réel.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap gap-4">
            <Link to="/login" className="bg-white text-emerald-900 px-8 py-4 rounded-full font-bold hover:bg-emerald-50 transition-all flex items-center gap-2">
              Créer un compte <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/catalog" className="bg-emerald-800 text-white border border-emerald-700 px-8 py-4 rounded-full font-bold hover:bg-emerald-700 transition-all">
              Voir le catalogue
            </Link>
          </div>
          {/* Decorative circles */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-emerald-800 rounded-full opacity-50" />
          <div className="absolute -left-20 -top-20 w-48 h-48 bg-emerald-800 rounded-full opacity-50" />
        </div>
      </section>

      {/* How we work */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-600">Processus</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Comment nous travaillons</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-emerald-200">
                0{idx + 1}
              </div>
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <step.icon className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h4>
              <p className="text-gray-500 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-600">Expertise</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Nos Services</h3>
                <p className="text-gray-500 text-lg leading-relaxed">
                  Nous offrons une gamme complète de services pour sécuriser et optimiser vos transactions internationales.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {services.map((service, idx) => (
                  <div key={idx} className="space-y-4">
                    <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                      <service.icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900">{service.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&q=80&w=1000"
                  alt="Services"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-emerald-600 p-8 rounded-2xl text-white shadow-xl hidden md:block">
                <p className="text-4xl font-bold mb-1">10+</p>
                <p className="text-emerald-100 text-sm font-medium">Années d'expérience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-600">Valeurs</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Pourquoi nous choisir</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {reasons.map((reason, idx) => (
            <div key={idx} className="text-center space-y-4 p-8 rounded-2xl hover:bg-white hover:shadow-sm transition-all">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <reason.icon className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-gray-900">{reason.title}</h4>
              <p className="text-gray-500 leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
