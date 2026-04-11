import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ChevronRight, ArrowLeft } from 'lucide-react';

export default function Blog() {
  return (
    <div className="min-h-screen bg-[var(--color-brand-dark)] pt-32 pb-24 relative">
      <Helmet>
        <title>Le Blog de la Toiture | Artisan Winaud</title>
        <meta name="description" content="Guides, tarifs et conseils d'experts sur la rénovation de toiture, l'isolation et la charpente en Drôme-Ardèche." />
      </Helmet>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Link to="/" className="inline-flex items-center text-gray-400 hover:text-[var(--color-brand-gold)] transition-colors mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" /> Retour à l'accueil
        </Link>
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Nos Guides <span className="text-[var(--color-brand-gold)]">Experts</span></h1>
          <p className="text-xl text-gray-400">Tout ce que vous devez savoir avant d'engager des travaux sur votre couverture ou votre charpente.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel border border-white/5 rounded-3xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 flex flex-col group hover:border-[var(--color-brand-gold)]/30"
            >
              <div className="h-48 relative overflow-hidden">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[var(--color-brand-gold)] border border-white/10">
                  {post.category}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="text-xs text-gray-500 mb-3">{post.date} • Par {post.author}</div>
                <h3 className="text-xl font-bold text-white mb-4 line-clamp-2">{post.title}</h3>
                <p className="text-gray-400 mb-6 flex-1 line-clamp-3 leading-relaxed">{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="mt-auto inline-flex items-center text-[var(--color-brand-gold)] font-medium hover:text-white transition-colors">
                  Lire l'article <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
