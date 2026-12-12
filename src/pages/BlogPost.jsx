import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-brand-dark)]">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Article introuvable</h1>
          <Link to="/blog" className="text-[var(--color-brand-gold)] hover:underline">Retour au blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-brand-dark)] pt-32 pb-24 border-t border-white/5">
      <Helmet>
        <title>{post.title} | Blog Artisan Winaud</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`https://www.winaud-artisan.fr/blog/${post.slug}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:url" content={`https://www.winaud-artisan.fr/blog/${post.slug}`} />
        <meta property="og:image" content={`https://www.winaud-artisan.fr${post.imageUrl}`} />
      </Helmet>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center text-gray-400 hover:text-[var(--color-brand-gold)] transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 mr-2" /> Retour aux guides
        </Link>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold rounded-full bg-[var(--color-brand-gold)]/10 text-[var(--color-brand-gold)] border border-[var(--color-brand-gold)]/30">
            {post.category}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-8 leading-tight">{post.title}</h1>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
            <span className="flex items-center"><Calendar className="w-4 h-4 mr-2 text-gray-500"/> {post.date}</span>
            <span className="flex items-center"><User className="w-4 h-4 mr-2 text-gray-500"/> {post.author}</span>
          </div>
        </motion.div>
        
        <motion.img 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
          src={post.imageUrl} alt={post.title} 
          className="w-full h-80 md:h-[500px] object-cover rounded-3xl mb-16 border border-white/10 shadow-2xl" 
        />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="prose prose-lg md:prose-xl prose-invert prose-headings:text-white prose-p:text-gray-300 prose-strong:text-white prose-a:text-[var(--color-brand-gold)] prose-ul:text-gray-300 prose-li:marker:text-[var(--color-brand-gold)] max-w-none glass-panel p-8 md:p-16 rounded-[2.5rem] border border-white/5 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-brand-gold)] rounded-full blur-[100px] opacity-10 pointer-events-none" />
          <div className="relative z-10">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
