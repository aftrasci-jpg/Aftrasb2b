import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { LOI, LOIStatus, Product, AdminResponse } from '../types';
import { 
  LayoutDashboard, ShoppingBag, FileText, Plus, 
  Trash2, Edit, Save, X, ChevronDown, ChevronUp, 
  CheckCircle2, Clock, AlertCircle, Info, Send, 
  Image as ImageIcon, Loader2, Search, Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const statusConfig: Record<LOIStatus, { color: string; bg: string; border: string }> = {
  "En recherche fournisseur": { color: "text-gray-600", bg: "bg-gray-50", border: "border-gray-200" },
  "Offre envoyée": { color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200" },
  "En négociation": { color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" },
  "Fournisseur identifié": { color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" },
  "Transaction finalisée": { color: "text-emerald-800", bg: "bg-emerald-100", border: "border-emerald-300" },
};

const Admin = () => {
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState<'products' | 'lois'>('lois');
  const [products, setProducts] = useState<Product[]>([]);
  const [lois, setLois] = useState<LOI[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Product Form State
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Céréales & Grains',
    description: '',
    imageUrl: '',
    isFeatured: false
  });

  // LOI Response State
  const [respondingTo, setRespondingTo] = useState<string | null>(null);
  const [responseForm, setResponseForm] = useState<AdminResponse>({
    quantity: '',
    incoterm: 'FOB',
    location: '',
    price: '',
    delay: '',
    message: ''
  });
  const [newStatus, setNewStatus] = useState<LOIStatus>("En recherche fournisseur");

  useEffect(() => {
    if (!isAdmin) return;

    const unsubProducts = onSnapshot(query(collection(db, 'products'), orderBy('name')), (snap) => {
      setProducts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
    });

    const unsubLois = onSnapshot(query(collection(db, 'lois'), orderBy('createdAt', 'desc')), (snap) => {
      setLois(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as LOI)));
      setLoading(false);
    });

    return () => {
      unsubProducts();
      unsubLois();
    };
  }, [isAdmin]);

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await updateDoc(doc(db, 'products', editingProduct.id), productForm);
        setEditingProduct(null);
      } else {
        await addDoc(collection(db, 'products'), productForm);
        setIsAddingProduct(false);
      }
      setProductForm({ name: '', category: 'Céréales & Grains', description: '', imageUrl: '', isFeatured: false });
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm('Supprimer ce produit ?')) {
      await deleteDoc(doc(db, 'products', id));
    }
  };

  const handleResponseSubmit = async (loiId: string) => {
    try {
      await updateDoc(doc(db, 'lois', loiId), {
        adminResponse: responseForm,
        status: newStatus
      });
      setRespondingTo(null);
      setResponseForm({ quantity: '', incoterm: 'FOB', location: '', price: '', delay: '', message: '' });
    } catch (error) {
      console.error('Error saving response:', error);
    }
  };

  if (!isAdmin) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-4">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto" />
        <h2 className="text-2xl font-bold text-gray-900">Accès restreint</h2>
        <p className="text-gray-500">Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
      </div>
    </div>
  );

  return (
    <div className="pb-24 pt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard Admin</h1>
            <p className="text-gray-500">Gestion du catalogue et des demandes clients.</p>
          </div>
          <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
            <button
              onClick={() => setActiveTab('lois')}
              className={cn(
                "px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                activeTab === 'lois' ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" : "text-gray-500 hover:bg-gray-50"
              )}
            >
              <FileText className="w-4 h-4" /> Demandes (LOI)
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={cn(
                "px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                activeTab === 'products' ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" : "text-gray-500 hover:bg-gray-50"
              )}
            >
              <ShoppingBag className="w-4 h-4" /> Catalogue
            </button>
          </div>
        </header>

        {activeTab === 'products' ? (
          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Gestion des produits</h2>
              <button
                onClick={() => setIsAddingProduct(true)}
                className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 flex items-center gap-2"
              >
                <Plus className="w-5 h-5" /> Ajouter un produit
              </button>
            </div>

            {/* Product Form Modal */}
            <AnimatePresence>
              {(isAddingProduct || editingProduct) && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white rounded-3xl p-8 w-full max-w-2xl shadow-2xl space-y-8"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-bold text-gray-900">
                        {editingProduct ? 'Modifier le produit' : 'Ajouter un produit'}
                      </h3>
                      <button onClick={() => { setIsAddingProduct(false); setEditingProduct(null); }} className="p-2 hover:bg-gray-100 rounded-full">
                        <X className="w-6 h-6 text-gray-400" />
                      </button>
                    </div>
                    <form onSubmit={handleProductSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Nom du produit</label>
                          <input
                            type="text"
                            required
                            value={productForm.name}
                            onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Catégorie</label>
                          <select
                            value={productForm.category}
                            onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                          >
                            <option>Céréales & Grains</option>
                            <option>Légumineuses</option>
                            <option>Noix & Oléagineux</option>
                            <option>Produits d’export</option>
                            <option>Épices & Condiments</option>
                            <option>Fruits & Légumes</option>
                            <option>Produits transformés</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-400">URL Image (Cloudinary)</label>
                        <input
                          type="text"
                          required
                          value={productForm.imageUrl}
                          onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                          placeholder="https://res.cloudinary.com/..."
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Description</label>
                        <textarea
                          rows={4}
                          value={productForm.description}
                          onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
                        />
                      </div>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={productForm.isFeatured}
                          onChange={(e) => setProductForm({ ...productForm, isFeatured: e.target.checked })}
                          className="w-5 h-5 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500"
                        />
                        <span className="text-sm font-bold text-gray-700">Produit vedette (Slider)</span>
                      </label>
                      <button
                        type="submit"
                        className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
                      >
                        Enregistrer le produit
                      </button>
                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm group">
                  <div className="aspect-video relative overflow-hidden">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 right-4 flex gap-2">
                      <button
                        onClick={() => {
                          setEditingProduct(product);
                          setProductForm({
                            name: product.name,
                            category: product.category,
                            description: product.description,
                            imageUrl: product.imageUrl,
                            isFeatured: product.isFeatured
                          });
                        }}
                        className="p-2 bg-white/90 hover:bg-white text-emerald-600 rounded-lg shadow-lg backdrop-blur-sm transition-all"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="p-2 bg-white/90 hover:bg-white text-red-600 rounded-lg shadow-lg backdrop-blur-sm transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {product.isFeatured && (
                      <div className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                        Vedette
                      </div>
                    )}
                  </div>
                  <div className="p-6 space-y-2">
                    <span className="text-emerald-600 text-[10px] font-bold uppercase tracking-widest">{product.category}</span>
                    <h4 className="text-lg font-bold text-gray-900">{product.name}</h4>
                    <p className="text-gray-500 text-sm line-clamp-2">{product.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Demandes clients (LOI)</h2>
              <div className="flex gap-4">
                {/* Filters could go here */}
              </div>
            </div>

            <div className="space-y-6">
              {lois.map((loi) => {
                const config = statusConfig[loi.status];
                const isResponding = respondingTo === loi.id;

                return (
                  <div key={loi.id} className={cn("bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden transition-all", isResponding && "ring-2 ring-emerald-500 shadow-xl")}>
                    <div className="p-8 flex flex-col lg:flex-row gap-8">
                      <div className="flex-grow space-y-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", config.bg, config.color)}>
                              <FileText className="w-6 h-6" />
                            </div>
                            <div>
                              <h4 className="text-xl font-bold text-gray-900">{loi.product}</h4>
                              <p className="text-sm text-gray-500">Par User ID: {loi.userId} • {loi.createdAt?.toDate().toLocaleDateString()}</p>
                            </div>
                          </div>
                          <div className={cn("px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border", config.bg, config.color, config.border)}>
                            {loi.status}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                          <div className="space-y-1">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Quantité</p>
                            <p className="text-sm font-bold text-gray-900">{loi.quantity}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Budget</p>
                            <p className="text-sm font-bold text-gray-900">{loi.budget || 'N/A'}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Incoterm</p>
                            <p className="text-sm font-bold text-gray-900">{loi.incoterm}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Destination</p>
                            <p className="text-sm font-bold text-gray-900">{loi.port}</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Spécifications client</p>
                          <p className="text-sm text-gray-600 leading-relaxed">{loi.specifications || 'Aucune spécification.'}</p>
                        </div>
                      </div>

                      <div className="lg:w-96 space-y-6">
                        {!isResponding ? (
                          <div className="h-full flex flex-col justify-between gap-6">
                            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 space-y-4">
                              <h5 className="text-sm font-bold text-emerald-900 flex items-center gap-2">
                                <Send className="w-4 h-4" /> Réponse actuelle
                              </h5>
                              {loi.adminResponse ? (
                                <div className="space-y-2">
                                  <p className="text-xs text-emerald-700 font-medium line-clamp-3 italic">"{loi.adminResponse.message}"</p>
                                  <p className="text-[10px] font-bold text-emerald-600 uppercase">Prix: {loi.adminResponse.price}</p>
                                </div>
                              ) : (
                                <p className="text-xs text-emerald-600 italic">Aucune réponse envoyée pour le moment.</p>
                              )}
                            </div>
                            <button
                              onClick={() => {
                                setRespondingTo(loi.id);
                                setNewStatus(loi.status);
                                if (loi.adminResponse) setResponseForm(loi.adminResponse);
                              }}
                              className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 flex items-center justify-center gap-2"
                            >
                              {loi.adminResponse ? 'Modifier la réponse' : 'Répondre à la LOI'}
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <div className="flex items-center justify-between">
                              <h5 className="text-sm font-bold text-emerald-600 uppercase tracking-widest">Réponse automatisée</h5>
                              <button onClick={() => setRespondingTo(null)} className="text-gray-400 hover:text-red-500"><X className="w-5 h-5" /></button>
                            </div>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <input
                                  type="text"
                                  placeholder="Quantité"
                                  value={responseForm.quantity}
                                  onChange={(e) => setResponseForm({ ...responseForm, quantity: e.target.value })}
                                  className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-xs outline-none focus:ring-1 focus:ring-emerald-500"
                                />
                                <select
                                  value={responseForm.incoterm}
                                  onChange={(e) => setResponseForm({ ...responseForm, incoterm: e.target.value })}
                                  className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-xs outline-none focus:ring-1 focus:ring-emerald-500"
                                >
                                  <option>FOB</option>
                                  <option>CIF</option>
                                  <option>EXW</option>
                                </select>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <input
                                  type="text"
                                  placeholder="Prix"
                                  value={responseForm.price}
                                  onChange={(e) => setResponseForm({ ...responseForm, price: e.target.value })}
                                  className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-xs outline-none focus:ring-1 focus:ring-emerald-500"
                                />
                                <input
                                  type="text"
                                  placeholder="Délai (jours)"
                                  value={responseForm.delay}
                                  onChange={(e) => setResponseForm({ ...responseForm, delay: e.target.value })}
                                  className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-xs outline-none focus:ring-1 focus:ring-emerald-500"
                                />
                              </div>
                              <textarea
                                placeholder="Message personnalisé..."
                                rows={3}
                                value={responseForm.message}
                                onChange={(e) => setResponseForm({ ...responseForm, message: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-xs outline-none focus:ring-1 focus:ring-emerald-500 resize-none"
                              />
                              <div className="space-y-2">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nouveau Statut</p>
                                <select
                                  value={newStatus}
                                  onChange={(e) => setNewStatus(e.target.value as LOIStatus)}
                                  className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-xs outline-none focus:ring-1 focus:ring-emerald-500"
                                >
                                  <option>En recherche fournisseur</option>
                                  <option>Offre envoyée</option>
                                  <option>En négociation</option>
                                  <option>Fournisseur identifié</option>
                                  <option>Transaction finalisée</option>
                                </select>
                              </div>
                              <button
                                onClick={() => handleResponseSubmit(loi.id)}
                                className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 flex items-center justify-center gap-2"
                              >
                                <Save className="w-4 h-4" /> Enregistrer la réponse
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Admin;
