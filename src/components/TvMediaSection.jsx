import { useState, useRef } from 'react';
import { Play, Tv, ShieldCheck, Phone } from 'lucide-react';

export default function TvMediaSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section id="presse" className="py-20 bg-[#0d0f14] border-t border-b border-white/10 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Official M6 Badge */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-black uppercase tracking-wider shadow-lg">
            <Tv className="w-4 h-4 text-red-500 animate-pulse" />
            <span>Vu à la Télévision • Le 19:45 sur M6</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white font-['Outfit']">
            Artisan Winaud à l'Honneur sur <span className="text-red-500">M6</span>
          </h2>

          <p className="text-gray-300 text-base leading-relaxed">
            Découvrez le reportage télévisé diffusé dans le journal <strong className="text-white">Le 19:45 sur M6</strong> mettant en avant la transparence, la rigueur et l'exigence de notre travail d'artisan en Drôme-Ardèche et région.
          </p>
        </div>

        {/* Video Player Card */}
        <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden bg-black/90 p-2 sm:p-4 shadow-2xl border border-[#D4AF37]/30 relative group">
          
          <div className="relative rounded-2xl overflow-hidden bg-black aspect-video flex items-center justify-center">
            
            {/* HTML5 Video Element */}
            <video 
              ref={videoRef}
              src="/videos/m6_reportage.mp4"
              controls
              playsInline
              className="w-full h-full object-contain"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />

            {/* Custom Overlay Play Button when paused */}
            {!isPlaying && (
              <div 
                onClick={togglePlay}
                className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center cursor-pointer group-hover:bg-black/30 transition-all"
              >
                <div className="w-20 h-20 rounded-full bg-red-600 text-white flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.7)] transform group-hover:scale-110 transition-transform">
                  <Play className="w-9 h-9 fill-current ml-1" />
                </div>
                
                <span className="absolute bottom-6 px-4 py-2 rounded-xl bg-black/80 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                  ▶ Regarder le reportage M6 (19:45)
                </span>
              </div>
            )}
          </div>

          {/* Video Footer Key Takeaways */}
          <div className="p-4 sm:p-6 bg-black text-white flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
            <div className="flex items-center space-x-3 text-xs sm:text-sm text-gray-300">
              <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <span>Savoir-faire et professionnalisme reconnus à la télévision nationale.</span>
            </div>

            <a 
              href="tel:0658220849" 
              className="inline-flex items-center px-6 py-3 rounded-xl font-extrabold text-black bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-xs uppercase tracking-wider shadow-lg hover:brightness-110 transition-all flex-shrink-0"
            >
              <Phone className="w-4 h-4 mr-2 fill-current" />
              Demander un Devis (06 58 22 08 49)
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
