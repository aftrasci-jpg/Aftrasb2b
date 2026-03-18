import React, { useState, useEffect } from 'react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { LOI, LOIStatus } from '../types';
import { 
  Building2, MapPin, Globe, User, Phone, Briefcase, 
  FileText, Plus, ChevronDown, ChevronUp, Clock, 
  CheckCircle2, AlertCircle, Info, Package, DollarSign, 
  Truck, Calendar, MessageSquare, Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const statusConfig: Record<LOIStatus, { color: string; icon: any; bg: string; border: string }> = {
  "En recherche fournisseur": { color: "text-gray-600", bg: "bg-gray-50", border: "border-gray-200", icon: Clock },
  "Offre envoyée": { color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200", icon: Info },
  "En négociation": { color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", icon: AlertCircle },
  "Fournisseur identifié": { color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", icon: CheckCircle2 },
  "Transaction finalisée": { color: "text-emerald-800", bg: "bg-emerald-100", border: "border-emerald-300", icon: CheckCircle2 },
};

const LOIBadge = ({ loi }: { loi: LOI }) => {
  const [isOpen, setIsOpen] = useState(false);
  const config = statusConfig[loi.status];
  const StatusIcon = config.icon;

  return (
    <div className={cn("rounded-2xl border transition-all overflow-hidden", config.bg, config.border)}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-left"
      >
        <div className="flex items-center gap-4">
          <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shadow-sm", config.bg, config.border)}>
            <FileText className={cn("w-6 h-6", config.color)} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-gray-900">{loi.product}</h4>
            <p className="text-sm text-gray-500">Quantité: {loi.quantity} • Demandé le {loi.createdAt?.toDate().toLocaleDateString()}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <div className={cn("px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2", config.bg, config.color, "border", config.border)}>
            <StatusIcon className="w-3 h-3" />
            {loi.status}
          </div>
          {isOpen ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-white/50"
          >
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h5 className="text-sm font-bold uppercase tracking-widest text-gray-400">Détails de la demande</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400 font-medium">Budget indicatif</p>
                    <p className="text-sm font-bold text-gray-900 flex items-center gap-2"><DollarSign className="w-4 h-4 text-emerald-600" /> {loi.budget || 'N/A'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400 font-medium">Incoterm</p>
                    <p className="text-sm font-bold text-gray-900 flex items-center gap-2"><Package className="w-4 h-4 text-emerald-600" /> {loi.incoterm || 'N/A'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400 font-medium">Destination</p>
                    <p className="text-sm font-bold text-gray-900 flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-600" /> {loi.port || 'N/A'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400 font-medium">Délai souhaité</p>
                    <p className="text-sm font-bold text-gray-900 flex items-center gap-2"><Calendar className="w-4 h-4 text-emerald-600" /> {loi.deadline || 'N/A'}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-400 font-medium">Spécifications</p>
                  <p className="text-sm text-gray-600 bg-white/50 p-4 rounded-xl border border-white">
                    {loi.specifications || 'Aucune spécification fournie.'}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <h5 className="text-sm font-bold uppercase tracking-widest text-emerald-600">Réponse Africa Trading Solutions</h5>
                {loi.adminResponse ? (
                  <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-sm space-y-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -mr-8 -mt-8 opacity-50" />
                    <div className="grid grid-cols-2 gap-4 relative z-10">
                      <div className="space-y-1">
                        <p className="text-xs text-gray-400 font-medium">Quantité proposée</p>
                        <p className="text-sm font-bold text-gray-900">{loi.adminResponse.quantity}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-gray-400 font-medium">Prix proposé</p>
                        <p className="text-sm font-bold text-emerald-600">{loi.adminResponse.price}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-gray-400 font-medium">Incoterm</p>
                        <p className="text-sm font-bold text-gray-900">{loi.adminResponse.incoterm}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-gray-400 font-medium">Délai de livraison</p>
                        <p className="text-sm font-bold text-gray-900">{loi.adminResponse.delay} jours</p>
                      </div>
                    </div>
                    <div className="space-y-2 relative z-10">
                      <p className="text-xs text-gray-400 font-medium flex items-center gap-1"><MessageSquare className="w-3 h-3" /> Message de l'expert</p>
                      <p className="text-sm text-gray-600 italic leading-relaxed">
                        "{loi.adminResponse.message}"
                      </p>
                    </div>
                    {loi.adminResponse.attachments && loi.adminResponse.attachments.length > 0 && (
                      <div className="pt-4 border-t border-gray-50 flex flex-wrap gap-2">
                        {loi.adminResponse.attachments.map((url, i) => (
                          <a 
                            key={i} 
                            href={url} 
                            target="_blank" 
                            rel="noreferrer"
                            className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 hover:bg-emerald-50 text-xs font-bold text-gray-600 hover:text-emerald-600 rounded-lg transition-all border border-gray-100"
                          >
                            <Download className="w-3 h-3" /> Document {i + 1}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-white/50 rounded-2xl p-8 border border-dashed border-gray-200 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                      <Clock className="w-6 h-6" />
                    </div>
                    <p className="text-sm text-gray-400 font-medium">
                      Votre demande est en cours d'analyse par nos experts. Une réponse vous sera envoyée prochainement.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Account = () => {
  const { profile, user } = useAuth();
  const [lois, setLois] = useState<LOI[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'lois'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LOI));
      setLois(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user]);

  if (!profile) return null;

  return (
    <div className="pb-24 space-y-12">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center text-emerald-600 shadow-inner">
                <Building2 className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{profile.companyName}</h1>
                <p className="text-gray-500 flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> {profile.country} • {profile.address}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="bg-emerald-50 px-6 py-3 rounded-2xl border border-emerald-100">
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-1">LOIs envoyées</p>
                <p className="text-2xl font-bold text-emerald-900">{lois.length}</p>
              </div>
              <Link
                to="/loi"
                className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 flex items-center gap-2"
              >
                <Plus className="w-5 h-5" /> Nouvelle LOI
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Profile Details */}
        <aside className="lg:col-span-1 space-y-8">
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-8">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Informations de contact</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Représentant</p>
                  <p className="text-gray-900 font-bold">{profile.representativeName}</p>
                  <p className="text-sm text-gray-500">{profile.position}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Téléphone / WhatsApp</p>
                  <p className="text-gray-900 font-bold">{profile.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Site Web</p>
                  <p className="text-gray-900 font-bold">{profile.website || 'Non renseigné'}</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* LOI List */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">Vos demandes (LOI)</h3>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-24 bg-white rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : lois.length > 0 ? (
            <div className="space-y-4">
              {lois.map((loi) => (
                <LOIBadge key={loi.id} loi={loi} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-16 border border-dashed border-gray-200 text-center space-y-6">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
                <FileText className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-gray-900">Aucune demande pour le moment</h4>
                <p className="text-gray-500 max-w-sm mx-auto">
                  Commencez par envoyer une Lettre d'Intention d'Achat (LOI) pour les produits qui vous intéressent.
                </p>
              </div>
              <Link
                to="/loi"
                className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all"
              >
                <Plus className="w-5 h-5" /> Créer ma première LOI
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Account;
