import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { collection, addDoc, serverTimestamp, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { Product } from '../types';
import { 
  FileText, Package, DollarSign, MapPin, Calendar, 
  MessageSquare, ShieldCheck, ArrowRight, Loader2, 
  CheckCircle2, Info, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LOIForm = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  
  const [formData, setFormData] = useState({
    product: '',
    quantity: '',
    budget: '',
    incoterm: 'FOB',
    port: '',
    deadline: '',
    specifications: '',
    isSerious: false
  });

  useEffect(() => {
    const fetchProducts = async () => {
      const q = query(collection(db, 'products'), orderBy('name'));
      const snapshot = await getDocs(q);
      setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
    };
    fetchProducts();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setFormData({ ...formData, [name]: target.checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!formData.isSerious) {
      alert('Veuillez confirmer le sérieux de votre demande.');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'lois'), {
        userId: user.uid,
        product: formData.product,
        quantity: formData.quantity,
        budget: formData.budget,
        incoterm: formData.incoterm,
        port: formData.port,
        deadline: formData.deadline,
        specifications: formData.specifications,
        status: 'En recherche fournisseur',
        createdAt: serverTimestamp()
      });
      setSubmitted(true);
      setTimeout(() => navigate('/account'), 3000);
    } catch (error) {
      console.error('Error submitting LOI:', error);
      alert('Une erreur est survenue lors de l\'envoi de votre demande.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-sm text-center space-y-6 max-w-md">
          <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-600">
            <AlertCircle className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-900">Connexion requise</h3>
            <p className="text-gray-500">Vous devez être connecté pour envoyer une Lettre d'Intention d'Achat (LOI).</p>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all"
          >
            Se connecter
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-16 border border-emerald-100 shadow-xl text-center space-y-8"
            >
              <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-inner">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-gray-900">Demande envoyée avec succès !</h2>
                <p className="text-gray-500 text-lg max-w-md mx-auto">
                  Votre Lettre d'Intention d'Achat a été transmise à nos experts. Vous allez être redirigé vers votre tableau de bord.
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
                <Loader2 className="w-5 h-5 animate-spin" /> Redirection en cours...
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
            >
              <div className="bg-emerald-900 p-12 text-white relative overflow-hidden">
                <div className="relative z-10 space-y-4">
                  <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight">Nouvelle Lettre d'Intention d'Achat (LOI)</h1>
                  <p className="text-emerald-100 max-w-xl leading-relaxed">
                    Remplissez ce formulaire pour nous faire part de vos besoins. Nos experts analyseront votre demande et reviendront vers vous avec une offre adaptée.
                  </p>
                </div>
                <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-emerald-800 rounded-full opacity-50" />
              </div>

              <form onSubmit={handleSubmit} className="p-12 space-y-12">
                {/* Section 1: Produit */}
                <div className="space-y-8">
                  <div className="flex items-center gap-4 text-emerald-600">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center font-bold">1</div>
                    <h3 className="text-lg font-bold uppercase tracking-widest">Informations Produit</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Produit demandé</label>
                      <div className="relative">
                        <Package className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <select
                          name="product"
                          required
                          value={formData.product}
                          onChange={handleChange}
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all appearance-none"
                        >
                          <option value="">Sélectionnez un produit...</option>
                          {products.map(p => (
                            <option key={p.id} value={p.name}>{p.name}</option>
                          ))}
                          <option value="Autre">Autre (précisez dans les spécifications)</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Quantité souhaitée</label>
                      <div className="relative">
                        <Package className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="quantity"
                          required
                          value={formData.quantity}
                          onChange={handleChange}
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                          placeholder="Ex: 500 MT"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Conditions */}
                <div className="space-y-8">
                  <div className="flex items-center gap-4 text-emerald-600">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center font-bold">2</div>
                    <h3 className="text-lg font-bold uppercase tracking-widest">Conditions Commerciales</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Budget indicatif</label>
                      <div className="relative">
                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                          placeholder="Ex: 500,000 USD"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Incoterm souhaité</label>
                      <div className="relative">
                        <Package className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <select
                          name="incoterm"
                          value={formData.incoterm}
                          onChange={handleChange}
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all appearance-none"
                        >
                          <option value="FOB">FOB (Free On Board)</option>
                          <option value="CIF">CIF (Cost, Insurance and Freight)</option>
                          <option value="EXW">EXW (Ex Works)</option>
                          <option value="DDP">DDP (Delivered Duty Paid)</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Port / Pays de destination</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="port"
                          required
                          value={formData.port}
                          onChange={handleChange}
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                          placeholder="Ex: Port d'Abidjan, CI"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Délai souhaité</label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="deadline"
                          value={formData.deadline}
                          onChange={handleChange}
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                          placeholder="Ex: Sous 30 jours"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 3: Spécifications */}
                <div className="space-y-8">
                  <div className="flex items-center gap-4 text-emerald-600">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center font-bold">3</div>
                    <h3 className="text-lg font-bold uppercase tracking-widest">Informations Complémentaires</h3>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Spécifications techniques / Message</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                      <textarea
                        name="specifications"
                        rows={5}
                        value={formData.specifications}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all resize-none"
                        placeholder="Détaillez ici vos besoins spécifiques (qualité, emballage, certifications requises...)"
                      />
                    </div>
                  </div>
                </div>

                {/* Declaration */}
                <div className="p-8 bg-emerald-50 rounded-3xl border border-emerald-100 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 flex-shrink-0">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-lg font-bold text-emerald-900">Déclaration de sérieux</h4>
                      <p className="text-sm text-emerald-700 leading-relaxed">
                        En envoyant cette LOI, vous confirmez que votre entreprise a l'intention réelle d'acheter les produits mentionnés et dispose des fonds nécessaires pour conclure la transaction.
                      </p>
                    </div>
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative">
                      <input
                        type="checkbox"
                        name="isSerious"
                        checked={formData.isSerious}
                        onChange={handleChange}
                        className="peer sr-only"
                      />
                      <div className="w-6 h-6 bg-white border-2 border-emerald-200 rounded-md peer-checked:bg-emerald-600 peer-checked:border-emerald-600 transition-all" />
                      <CheckCircle2 className="absolute inset-0 w-6 h-6 text-white opacity-0 peer-checked:opacity-100 transition-opacity p-1" />
                    </div>
                    <span className="text-sm font-bold text-emerald-900 group-hover:text-emerald-700 transition-colors">
                      Je confirme le sérieux de ma demande
                    </span>
                  </label>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-8">
                  <div className="flex items-center gap-4 text-gray-400">
                    <Info className="w-5 h-5" />
                    <p className="text-xs font-medium max-w-xs">
                      Vos données sont sécurisées et traitées avec la plus grande confidentialité par nos experts.
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full md:w-auto bg-emerald-600 text-white px-12 py-5 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <>
                        Envoyer la LOI <ArrowRight className="w-6 h-6" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LOIForm;
