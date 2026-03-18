import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, where, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';
import { ShoppingBag, Search, ChevronRight, ChevronLeft, Filter, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Catalog = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    'Tous',
    'Céréales & Grains',
    'Légumineuses',
    'Noix & Oléagineux',
    'Produits d’export',
    'Épices & Condiments',
    'Fruits & Légumes',
    'Produits transformés'
  ];

  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('name'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const prods = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      setProducts(prods);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'Tous' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredProducts = products.filter(p => p.isFeatured);

  return (
    <div className="pb-24 space-y-24">
      {/* Header */}
      <header className="bg-emerald-900 text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Catalogue Produits</h1>
            <p className="text-emerald-100 text-xl leading-relaxed">
              Découvrez notre large gamme de produits agricoles et industriels que nous pouvons sourcer pour vous à travers le monde.
            </p>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-1/3 h-full bg-emerald-800/20 skew-x-12 transform translate-x-20" />
      </header>

      {/* Featured Slider */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-600">Sélection</h2>
              <h3 className="text-3xl font-bold text-gray-900">Produits Vedettes</h3>
            </div>
          </div>
          <div className="relative group">
            <div className="flex overflow-x-auto gap-8 pb-8 scrollbar-hide snap-x">
              {featuredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  className="min-w-[300px] md:min-w-[400px] snap-start bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group/card"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                      Vedette
                    </div>
                  </div>
                  <div className="p-8 space-y-4">
                    <span className="text-emerald-600 text-sm font-bold uppercase tracking-wider">{product.category}</span>
                    <h4 className="text-2xl font-bold text-gray-900">{product.name}</h4>
                    <p className="text-gray-500 line-clamp-2 text-sm leading-relaxed">{product.description}</p>
                    <Link
                      to="/loi"
                      className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:gap-4 transition-all"
                    >
                      Demander une LOI <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 space-y-8">
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                <Filter className="w-4 h-4" /> Catégories
              </h4>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
                      selectedCategory === cat
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100'
                        : 'bg-white text-gray-600 hover:bg-emerald-50 hover:text-emerald-600'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow space-y-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none shadow-sm transition-all"
              />
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="bg-white rounded-2xl h-96 animate-pulse" />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <motion.div
                      layout
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group"
                    >
                      <div className="aspect-square overflow-hidden relative">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Link
                            to="/loi"
                            className="bg-white text-emerald-900 px-6 py-3 rounded-full font-bold shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all"
                          >
                            Demander une LOI
                          </Link>
                        </div>
                      </div>
                      <div className="p-6 space-y-2">
                        <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">{product.category}</span>
                        <h4 className="text-lg font-bold text-gray-900">{product.name}</h4>
                        <p className="text-gray-500 text-sm line-clamp-2">{product.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="text-center py-24 space-y-4">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Aucun produit trouvé</h3>
                <p className="text-gray-500">Essayez de modifier vos filtres ou votre recherche.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Catalog;
