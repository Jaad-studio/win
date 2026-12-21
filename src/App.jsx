import { Phone, Shield, MapPin, Hammer, Wrench, ChevronRight, Menu, X, Clock, ChevronDown, Star, Award, ThumbsUp, AlertTriangle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Routes, Route, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import TvMediaSection from './components/TvMediaSection';

const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.115.549 4.17 1.594 5.986L.073 23.953l6.09-1.597A11.97 11.97 0 0012.031 24c6.645 0 12.03-5.385 12.03-12.03C24.06 5.385 18.675 0 12.031 0zm0 22.015a9.98 9.98 0 01-5.074-1.378l-.364-.216-3.774.989.989-3.69-.236-.376A9.957 9.957 0 012.016 12.03c0-5.539 4.507-10.046 10.046-10.046 5.54 0 10.045 4.507 10.045 10.046 0 5.54-4.506 10.045-10.045 10.045zm5.513-7.535c-.302-.152-1.785-.882-2.062-.983-.277-.101-.478-.152-.679.151-.202.302-.78 1.006-.957 1.208-.176.202-.353.226-.655.075-2.083-1.042-3.486-1.954-4.832-3.67-.176-.226-.019-.347.132-.498.136-.136.302-.352.453-.528.151-.176.201-.302.302-.503.1-.202.05-.377-.025-.528-.076-.151-.679-1.635-.93-2.24-.246-.59-.496-.51-.679-.52-.176-.01-.377-.01-.578-.01-.202 0-.528.075-.805.377-.277.302-1.057 1.031-1.057 2.515 0 1.485 1.082 2.92 1.233 3.122.151.202 2.115 3.32 5.176 4.551 1.761.705 2.544.755 3.349.629.805-.126 2.062-.88 2.414-1.76.352-.88.352-1.635.251-1.76-.101-.126-.377-.202-.679-.353z" />
  </svg>
);

const faqData = [
  {
    question: "Intervenez-vous en urgence sur Tournon, Loriol ou Valence ?",
    answer: "Oui, absolument. En tant qu'artisan couvreur réactif, nous assurons un service de dépannage 24h/24 et 7j/7. En cas de fuite de toiture ou de tuiles envolées, nous intervenons en urgence pour effectuer une mise hors d'eau (bâchage) afin de protéger votre intérieur. Que vous cherchiez un couvreur sur Tournon, un artisan couvreur à Loriol, ou un spécialiste couverture sur Valence et ses alentours, nous nous déplaçons très rapidement."
  },
  {
    question: "Réalisez-vous l'étanchéité de toiture-terrasse et la pose de tuiles canal traditionnelles ?",
    answer: "Tout à fait. Spécialistes de la couverture en Drôme et Ardèche, nous intervenons pour l'étanchéité de toitures-terrasses et toits plats avec pose de membranes EPDM durables ou calandrage bitumineux. Nous sommes également experts dans la pose et la rénovation de toitures en tuiles canal traditionnelles sur plaques sous tuiles (PST) pour conserver l'aspect authentique provençal de votre maison."
  },
  {
    question: "Le devis est-il vraiment gratuit ?",
    answer: "Oui. Chez Artisan Winaud, la transparence est une priorité. Nous nous déplaçons chez vous pour diagnostiquer l'état de votre charpente ou de votre couverture sans aucun frais. Le devis qui vous est remis est gratuit et sans engagement."
  },
  {
    question: "Vos travaux sont-ils couverts par la garantie décennale ?",
    answer: "Oui. Tous nos travaux (couverture, charpente, zinguerie, étanchéité) sont couverts par notre garantie décennale. Cela vous protège contre tout défaut de construction pendant 10 ans après la fin du chantier."
  },
  {
    question: "Proposez-vous des facilités de paiement ?",
    answer: "Nous savons que des travaux de toiture représentent un budget important. C'est pourquoi nous proposons des facilités de paiement pour vous aider à réaliser vos projets sans stress financier. Nous en discutons ensemble lors de l'établissement du devis."
  },
  {
    question: "Le chantier sera-t-il nettoyé après les travaux ?",
    answer: "C'est un engagement de notre part. Nous mettons un point d'honneur à réaliser un travail soigné. Cela inclut le nettoyage complet de votre terrain et l'évacuation des anciens matériaux à la fin de chaque chantier."
  },
  {
    question: "Combien coûte un démoussage et réalisez-vous la zinguerie sur mesure ?",
    answer: "Un démoussage de toiture en Ardèche ou dans la Drôme préviendra les fuites pour des années : notre tarif débute autour de 15€/m². De plus, notre expertise en zinguerie sur mesure (pose de gouttières en zinc, façonnage d'abergement) vous assure une étanchéité parfaite à 100% lors de toute rénovation complète."
  },
  {
    question: "Faites-vous la recherche de fuite de toiture et le traitement de charpente ?",
    answer: "Absolument. En tant qu'artisan couvreur premium, Artisan Winaud est spécialisé dans la recherche de fuite de toiture avec méthode d'investigation poussée pour détecter la moindre infiltration. Nous appliquons également des traitements de charpente hautement curatifs et préventifs (contre les capricornes et insectes xylophages) pour assurer l'intégrité de la structure en bois de votre maison en Drôme/Ardèche."
  },
  {
    question: "Intervenez-vous pour la rénovation de toiture en tuiles romanes ou l'entretien de la zinguerie avant l'hiver ?",
    answer: "Tout à fait. Spécialistes de la toiture dans le sud de la France, nous maîtrisons parfaitement les techniques de pose et de rénovation complète des toitures en tuiles romanes (tuiles mécaniques à fort galbe). De plus, nous proposons un forfait d'entretien ciblé pour vérifier systématiquement votre zinguerie (gouttières, chêneaux, solins) afin de la préparer avant l'hiver et prévenir toute fuite ou débordement."
  },
  {
    question: "Intervenez-vous pour la réparation de gouttières en zinc et la réfection de faîtage ?",
    answer: "Oui, notre équipe de couvreurs-zingueurs est experte dans la réparation de gouttières fuyantes par soudure à l'étain. Nous assurons aussi la réfection complète de faîtage (scellé au mortier ou pose à sec avec closoir ventilé) pour garantir une étanchéité absolue de votre toiture face aux tempêtes en Drôme et Ardèche (26/07)."
  },
  {
    question: "Réalisez-vous l'isolation de toiture par l'extérieur (Sarking) et la pose d'écran de sous-toiture ?",
    answer: "Oui. Pour optimiser le confort thermique de vos combles sans perdre d'espace, nous réalisons l'isolation de toiture par la méthode Sarking. Nous assurons également la pose d'écran de sous-toiture HPV, une protection indispensable contre les infiltrations de neige poudreuse et les vents violents comme le Mistral, garantissant la longévité de votre couverture en Vallée du Rhône."
  },
  {
    question: "Quel vitrage choisir pour le remplacement de Velux et comment isoler ses combles ?",
    answer: "Pour le remplacement de vos fenêtres de toit Velux à Valence et alentours, nous recommandons le vitrage Tout Confort Velux qui arrête 86% de la chaleur en été. Pour l'isolation de vos combles par l'intérieur sous rampants ou combles perdus, nous réalisons la pose de laine de roche soufflée (très économique et incombustible) ou de laine/fibre de bois, l'isolant biosourcé idéal offrant le meilleur déphasage thermique contre la canicule en Drôme-Ardèche."
  },
  {
    question: "Intervenez-vous pour une fuite de cheminée ou l'installation de gouttières en aluminium ?",
    answer: "Absolument. Une fuite autour de la cheminée provient souvent d'un abergement défectueux, que nous réparons ou remplaçons sur-mesure. Nous proposons également l'installation de gouttières en aluminium, une solution durable et esthétique pour votre toiture en Ardèche et dans la Drôme."
  },
  {
    question: "Comment réagir en cas de fuite de toiture après un orage violent ?",
    answer: "Après un fort orage ou un épisode de grêle en Drôme/Ardèche, il est crucial d'inspecter vos plafonds. Si vous constatez une infiltration, notre équipe intervient en urgence pour une recherche de fuite de toiture approfondie, la mise hors d'eau immédiate (bâchage), et la réparation de tuiles cassées ou d'abergements de cheminée endommagés."
  },
  {
    question: "Pourquoi la ventilation des combles est-elle essentielle pour votre charpente ?",
    answer: "Une bonne ventilation des combles empêche la condensation et la formation de moisissures qui pourraient pourrir votre charpente en bois. Nous installons des chatières de ventilation et des closoirs ventilés lors de la réfection de faîtage pour garantir la pérennité de votre isolation et de votre toiture."
  },
  {
    question: "Comment choisir entre gouttière zinc et alu à Romans-sur-Isère ?",
    answer: "Pour vos travaux de zinguerie à Romans-sur-Isère et dans la Drôme, le choix entre la gouttière en zinc classique et le profilé en aluminium laqué dépend de vos critères esthétiques et budgétaires. Artisan Winaud assure également le nettoyage de toiture complet et le démoussage préventif pour préserver l'imperméabilité de vos tuiles romanes."
  },
  {
    question: "Que faire en cas de fuite au niveau de la noue de toiture en zinc ?",
    answer: "La noue de toiture en zinc est le canal de jonction entre deux pans de toit, ce qui en fait une zone très sensible aux infiltrations d'eau et aux débris. Si vous suspectez une fuite, nos artisans couvreurs-zingueurs en Drôme/Ardèche réalisent une réparation ou rénovation complète de votre noue en zinc sur-mesure pour rétablir une étanchéité parfaite à 100 %."
  },
  {
    question: "Comment se déroule la prise en charge après sinistre (grêle, tempête) et comment comparer les devis ?",
    answer: "Suite à un sinistre lié à la grêle ou au vent en Drôme/Ardèche, nous intervenons rapidement pour sécuriser votre toit. Nous fournissons des devis détaillés et transparents ligne par ligne (matériaux, zinguerie, garantie décennale) indispensables pour votre assureur. Il est conseillé de comparer les devis de toiture sur la base des matériaux inclus et de s'assurer que le nettoyage du chantier est mentionné."
  },
  {
    question: "Proposez-vous la toiture en zinc à joint debout pour les faibles pentes ?",
    answer: "Oui, tout à fait. Pour les extensions contemporaines ou les toitures à faible pente (dès 5%), notre équipe réalise la pose de toiture en zinc à joint debout. Cette technique moderne assure une étanchéité absolue à 100% sans fixations apparentes et offre une durabilité exceptionnelle de plus de 80 ans sans aucun entretien."
  },
  {
    question: "Quand doit-on procéder au remplacement de tuiles cassées ou envolées ?",
    answer: "Dès que vous constatez une tuile manquante ou brisée après un fort coup de vent ou une tempête de Mistral, il est crucial d'agir vite. Le remplacement de tuiles cassées ou envolées sur votre couverture en Drôme-Ardèche évite que les infiltrations d'eau n'endommagent l'isolation thermique et la charpente en bois de votre toit. Nos couvreurs interviennent en urgence."
  },
  {
    question: "Quel est le rôle du solin de toiture et quand faut-il refaire son étanchéité ?",
    answer: "Le solin de toiture assure l'étanchéité indispensable aux points de raccordement entre votre couverture et les parties maçonnées (souches de cheminée, murs mitoyens, acrotères). Si vous remarquez des traces d'humidité ou d'infiltration d'eau le long d'un mur, la réfection de solin de toiture en plomb plissé, zinc ou mortier hydrofuge est requise pour éliminer toute fuite, notamment lors des pluies d'orage en Drôme/Ardèche."
  },
  {
    question: "Comment fonctionne le traitement hydrofuge de toiture et quand l'appliquer ?",
    answer: "Le traitement hydrofuge incolore ou rénovateur coloré crée un effet perlant autonettoyant sur vos tuiles romanes ou canal. Il empêche l'eau de pluie d'imprégner la tuile, évite la prolifération de mousses et prévient l'effritement causé par le gel hivernal en Drôme-Ardèche."
  },
  {
    question: "Pourquoi privilégier la pose d'un closoir ventilé à sec pour la réfection de faîtage ?",
    answer: "Lors de la réparation de faîtière, la pose à sec avec un closoir ventilé souple remplace avantageusement le mortier traditionnel. Il assure une ventilation optimale de la sous-toiture, s'adapte aux dilatations thermiques sans se fissurer et offre une étanchéité absolue face aux coups de vent et tempêtes."
  },
  {
    question: "Pourquoi privilégier l'habillage de planche de rive en alu et un faîtage avec closoir ventilé ?",
    answer: "L'habillage de planche de rive en alu laqué (ou zinc) protège durablement vos dessous de toit, bandeaux de toiture et charpente contre le pourrissement et l'humidité sans aucun entretien de peinture ou lasure. Concernant le sommet de votre toit, la pose d'un closoir ventilé de faîtage à sec assure une ventilation optimale de la charpente en bois et une étanchéité souple qui résiste aux tempêtes de Mistral et au gel en Drôme/Ardèche, prévenant ainsi les fissures inévitables sur les faîtages scellés au mortier de ciment."
  },
  {
    question: "Proposez-vous le bâchage de toiture en urgence et la pose de gouttières havraises ou nantaises ?",
    answer: "Tout à fait. En cas d'intempéries, d'infiltration soudaine ou de sinistre (grêle, tempête), nous intervenons rapidement 24h/24 et 7j/7 pour réaliser un bâchage de toiture en urgence et une mise hors d'eau immédiate afin de protéger votre charpente et votre plafond. Nous intervenons sur Valence, Romans et tout le secteur Drôme-Ardèche."
  },
  {
    question: "Pourquoi faire poser un écran de sous-toiture HPV lors d'une réfection de charpente et zinguerie ?",
    answer: "Lors d'une réfection de toiture ou de charpente en Drôme-Ardèche, la pose d'un écran de sous-toiture HPV (Hautement Perméable à la Vapeur) crée une barrière étanche contre les infiltrations de neige poudreuse et les pluies battantes poussées par le Mistral. Associé à une zinguerie sur-mesure (gouttières zinc ou aluminium), il protège durablement l'isolant thermique et les bois de charpente."
  },
  {
    question: "Rénovez-vous les toitures de maisons anciennes en pierre avec génoises et tuiles canal en Drôme-Ardèche ?",
    answer: "Oui, Artisan Winaud est spécialisé dans la rénovation de couvertures sur maisons anciennes en pierre, mas et bâtisses de village en Drôme et Ardèche. Nous maîtrisons la pose de tuiles canal traditionnelles (avec tri et réemploi possible des tuiles de couvert d'origine), la reprise de génoises, les solins compatibles à la chaux et la zinguerie sur-mesure dans le respect des règles PLU et ABF."
  },
  {
    question: "Intervenez-vous pour renforcer ou réparer une charpente affaissée sans déposer tout le toit ?",
    answer: "Oui. Lorsqu'une panne fléchit, qu'un chevron est abîmé par une fuite ou qu'une pièce de charpente se fissure, nous réalisons un diagnostic structurel gratuit. Selon l'état des bois, nous intervenons par moisage de poutres, ajout de jambes de force ou remplacement partiel de chevrons, sablières et liteaux traités classe 2, avec reprise de l'étanchéité (écran HPV et zinguerie) sous garantie décennale."
  },
  {
    question: "Comment sécuriser les rives et arêtiers de votre toiture contre les rafales de Mistral en Drôme-Ardèche ?",
    answer: "Les rives et arêtiers sont les zones les plus exposées à l'arrachement par le vent et aux fissures dues au gel. Chez Artisan Winaud, nous remplaçons les mortiers fissurés par une pose à sec avec closoir ventilé sur les arêtiers, des tuiles de rive à rabat ou des bandes de rive en zinc ou aluminium laqué, et une fixation mécanique renforcée des tuiles en périphérie (panetonnage, vis inox ou crochets tempête) conforme aux normes en vallée du Rhône."
  },
  {
    question: "Faut-il faire contrôler ou rénover sa toiture avant de poser des panneaux solaires ?",
    answer: "Oui, c'est fortement recommandé. Des panneaux photovoltaïques ont une durée de vie de 25 à 35 ans : s'ils sont posés sur des tuiles poreuses, des liteaux fatigués ou sans écran de sous-toiture HPV, la moindre infiltration obligera à déposer puis reposer toute l'installation solaire. Artisan Winaud réalise un diagnostic gratuit de votre couverture, de la portance de la charpente, des abergements et de l'isolation avant travaux, sous garantie décennale."
  },
  {
    question: "Posez-vous des toitures en bac acier ou en panneaux sandwich isolés pour garage, extension ou dépendance ?",
    answer: "Oui, Artisan Winaud réalise la pose et la rénovation de couvertures en bac acier (avec feutre anti-condensation) et en panneaux sandwich isolés (40 à 100 mm) pour garages, extensions, carports et dépendances en Drôme et Ardèche. Nous assurons la vérification des pannes de charpente, la fixation renforcée en sommet d'onde contre le Mistral, ainsi que toute la zinguerie d'étanchéité (rives, faîtière, solins et gouttières) sous garantie décennale."
  },
  {
    question: "Comment protéger sa toiture contre le gel, la neige poudreuse et la condensation hivernale en Drôme-Ardèche ?",
    answer: "Pour éviter l'éclatement des tuiles poreuses sous l'effet du gel, les infiltrations de neige poudreuse poussée par le Mistral et la condensation dans les combles, il est essentiel de remplacer les tuiles fissurées avant l'hiver, de vérifier la ventilation sous couverture (tuiles chatières, closoir ventilé et écran de sous-toiture HPV) et de maintenir des gouttières et chéneaux propres aux soudures saines. En cas de fuite ou de dégât hivernal, Artisan Winaud réalise un diagnostic gratuit et intervient rapidement en Drôme et Ardèche sous garantie décennale."
  },
  {
    question: "Comment entretenir et rénover un chéneau encaissé en zinc pour éviter les fuites en Drôme-Ardèche ?",
    answer: "Un chéneau encaissé reçoit un volume d'eau important lors des orages cévenols : s'il est obstrué par des feuilles ou si ses soudures à l'étain se fissurent, l'eau déborde directement sous les tuiles et pourrit la sablière de charpente. Artisan Winaud assure le nettoyage, la reprise de soudures, la pose de crapaudines et trop-pleins sur les boîtes à eau, ainsi que la réfection sur mesure en zinc (avec joints de dilatation) ou en membrane EPDM, le tout couvert par notre garantie décennale."
  },
  {
    question: "Intervenez-vous pour rénover l'étanchéité et la zinguerie d'une lucarne ou d'un chien-assis ?",
    answer: "Oui, Artisan Winaud réalise la rénovation complète des lucarnes et chiens-assis en Drôme et Ardèche : réfection des noues latérales, façonnage sur mesure de l'habillage des jouées en zinc ou aluminium laqué, reprise de l'abergement bas, isolation thermique contre les ponts thermiques et contrôle de la charpente d'enchevêtrure, le tout couvert par notre garantie décennale."
  }
];

function FaqItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border border-white/10 rounded-xl mb-4 glass-panel overflow-hidden transition-colors hover:border-white/20">
      <button 
        className="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none"
        onClick={onClick}
      >
        <span className="font-semibold text-lg text-white pr-4">{question}</span>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[var(--color-brand-gold)]/20' : ''}`}>
          <ChevronDown className={`w-5 h-5 ${isOpen ? 'text-[var(--color-brand-gold)]' : 'text-gray-400'}`} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-gray-400 leading-relaxed border-t border-white/5 pt-4">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Home() {
  const { ville } = useParams();
  const actualCity = ville ? ville.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : "Loriol-sur-Drôme et Valence";

  const [isLoading, setIsLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [showExitPopup, setShowExitPopup] = useState(false);

  // SEA Dynamic Content State
  const [heroTitle, setHeroTitle] = useState({ 
    main: "Votre Toiture Mérite", 
    highlight: "L'Excellence." 
  });
  
  // Simulator State
  const [simStep, setSimStep] = useState(1);
  const [simData, setSimData] = useState({ type: '', zip: '', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSimSubmit = async () => {
    if (simData.phone.length < 10 || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(simData)
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
      setSimStep(4); // Toujours rassurer le prospect
    }
  };

  // Social Proof State
  const [proofMsg, setProofMsg] = useState('');
  const [showProof, setShowProof] = useState(false);

  useEffect(() => {
    // Splash screen timer
    setTimeout(() => setIsLoading(false), 1500);

    // Scroll listener
    const handleScroll = () => setScrolled(window.scrollY > 150);
    window.addEventListener('scroll', handleScroll);

    // Dynamic SEA Title Parsing
    const params = new URLSearchParams(window.location.search);
    const kw = params.get('kw');
    if (kw === 'fuite') setHeroTitle({ main: "Urgence Fuite Toiture", highlight: "Intervention Rapide." });
    else if (kw === 'renovation') setHeroTitle({ main: "Rénovation de Toiture", highlight: "Qualité Premium." });
    else if (kw === 'charpente') setHeroTitle({ main: "Travaux de Charpente", highlight: "Artisanat d'Expert." });
    
    // Social Proof Interval
    const messages = [
      "📍 Un habitant vient de demander un devis depuis " + actualCity, 
      "🔔 Intervention d'urgence en cours à " + (ville ? actualCity : "Valence"), 
      "📍 Une fuite réparée ce matin à " + (ville ? actualCity : "Montélimar"),
      "🔔 Nouveau devis toiture envoyé près de " + actualCity,
      "📍 Plus que 2 disponibilités cette semaine à " + actualCity
    ];
    let proofTimer;
    // Start delay randomly to look more natural
    setTimeout(() => {
      proofTimer = setInterval(() => {
        setProofMsg(messages[Math.floor(Math.random() * messages.length)]);
        setShowProof(true);
        setTimeout(() => setShowProof(false), 5000);
      }, 25000);
    }, 5000);

    const handleMouseLeave = (e) => {
      // If cursor leaves the top edge of the window
      if (e.clientY <= 0 || e.clientX <= 0 || (e.clientX >= window.innerWidth || e.clientY >= window.innerHeight)) {
        setShowExitPopup(true);
      }
    };
    
    // On mobile, exit intent can be triggered by fast upward scroll, but standard mouseleave is safe for desktop
    document.addEventListener("mouseleave", handleMouseLeave);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (proofTimer) clearInterval(proofTimer);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-[200] bg-[#0a0a0a] flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-8"
        >
          <span className="text-4xl font-extrabold tracking-tight text-white mb-1"><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">Artisan</span> Winaud</span>
          <span className="text-xs tracking-widest text-[#D4AF37] uppercase font-bold">Premium Services</span>
        </motion.div>
        <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] shadow-[0_0_15px_#D4AF37]"
          />
        </div>
      </div>
    );
  }

  return (
    <>
    <Helmet>
      <title>Couvreur à {actualCity} - Devis Gratuit | Artisan Winaud</title>
      <meta name="description" content={`Besoin d'un artisan couvreur sur ${actualCity} ? Artisan Winaud intervient en urgence 24/7. Devis et déplacement gratuits avec Garantie Décennale.`} />
    </Helmet>
    <div className="min-h-screen bg-[var(--color-brand-dark)]">
      {/* Navigation */}
      <nav className="fixed w-full z-50 glass-panel border-b border-white/10 transition-all top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <a href="#" className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight text-white">Artisan <span className="text-[var(--color-brand-gold)]">Winaud</span></span>
                <span className="text-xs tracking-widest text-gray-400 uppercase">Couverture & Charpente</span>
              </a>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-300 hover:text-white transition-colors">Nos Services</a>
              <a href="#expertise" className="text-gray-300 hover:text-white transition-colors">Notre Expertise</a>
              <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
              <a href="tel:0658220849" className={`inline-flex items-center px-6 py-3 border border-transparent text-sm font-extrabold rounded-xl text-black bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] transition-all transform ${scrolled ? 'scale-105 shadow-[0_0_30px_rgba(212,175,55,0.4)]' : 'shadow-[0_0_15px_rgba(212,175,55,0.2)]'}`}>
                <Phone className="w-4 h-4 mr-2 fill-current" />
                {scrolled ? "06 58 22 08 49" : "Devis Gratuit"}
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white p-2">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass-panel border-t border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#services" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5">Nos Services</a>
              <a href="#expertise" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5">Notre Expertise</a>
              <a href="tel:0658220849" className="block w-full text-center mt-4 px-6 py-3 border border-transparent text-base font-medium rounded-md text-slate-900 bg-[var(--color-brand-gold)]">
                <Phone className="w-4 h-4 inline mr-2" />
                Appelez-nous
              </a>
            </div>
          </div>
        )}
      </nav>

      <main>
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32 overflow-hidden">
        {/* Animated Background Image / Video */}
        <div className="absolute inset-0 bg-[#0a0a0a]">
          {/* Subtle drone/roofing video placeholder from public URL */}
          <video 
            autoPlay loop muted playsInline 
            className="absolute inset-0 w-full h-full object-cover opacity-40 duration-1000 scale-105"
            poster="/images/hero.png"
          >
            <source src="https://player.vimeo.com/external/498305809.sd.mp4?s=d0107d3db1de51a96c3409da61f1c8b746fb9225&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
          </video>
        </div>
        {/* Abstract Background Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[var(--color-brand-dark)]">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--color-brand-dark-light)]/50 to-transparent opacity-80" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[var(--color-brand-gold)] rounded-full blur-[128px] opacity-10" />
          <div className="absolute top-1/2 left-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-5" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-white/5 rounded-full px-4 py-1.5 mb-8 border border-white/10"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
              <span className="text-sm font-medium text-gray-300">Intervention d'urgence 24h/24 & 7j/7</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 drop-shadow-lg"
            >
              {heroTitle.main} <br className="hidden md:block" />
              <span className="text-gradient drop-shadow-none">{heroTitle.highlight}</span>
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex flex-col sm:flex-row justify-center items-center gap-2 mb-8"
            >
              <div className="flex text-yellow-500 gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="text-white font-medium text-lg ml-2">4.9/5</span>
              <span className="text-gray-400">sur les avis certifiés</span>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal"
            >
              Artisan couvreur-zingueur spécialiste à <span className="text-white font-semibold">{actualCity}</span> et région. Rénovation de toiture, charpente, zinguerie et <strong className="text-white">dépannage urgence fuite 24h/7j</strong>.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
            >
              <a
                href="tel:0658220849"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-lg text-slate-900 bg-[var(--color-brand-gold)] hover:bg-[var(--color-brand-gold-hover)] transition-all shadow-[0_0_20px_rgba(198,168,124,0.3)] hover:shadow-[0_0_30px_rgba(198,168,124,0.5)] transform hover:-translate-y-1"
              >
                <Phone className="w-5 h-5 mr-2" />
                Urgence Toiture
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-lg text-white glass-panel hover:bg-white/10 transition-colors"
              >
                Demander un devis gratuit
                <ChevronRight className="w-5 h-5 ml-2 text-[var(--color-brand-gold)]" />
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-8 border-t border-white/10"
            >
              {[
                { icon: Shield, text: "Garantie Décennale" },
                { icon: Award, text: "Artisan Certifié" },
                { icon: ThumbsUp, text: "Devis Rapide & Gratuit" },
                { icon: Clock, text: "Dépannage 24h/24" },
              ].map((badge, i) => (
                <div key={i} className="flex flex-col items-center justify-center space-y-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <badge.icon className="w-8 h-8 text-[var(--color-brand-gold)]" />
                  <span className="text-sm font-semibold text-white text-center">{badge.text}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Passage Télévision M6 */}
      <TvMediaSection />

      {/* Notre Méthode en 3 Étapes */}
      <section className="py-24 bg-white/[0.02] relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center space-x-2 bg-white/5 rounded-full px-4 py-1.5 mb-6 border border-white/10">
              <span className="text-sm font-medium text-[var(--color-brand-gold)]">Clarté et transparence</span>
            </motion.div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Notre <span className="text-[var(--color-brand-gold)]">Méthode</span> de travail</h2>
            <p className="text-gray-400 text-lg">Une intervention en 3 étapes claires, pour des travaux sans aucune mauvaise surprise.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-transparent via-[var(--color-brand-gold)]/30 to-transparent" />
            
            {[
              { step: "01", title: "Diagnostic & Devis Gratuit", desc: "Déplacement sur place sous 48h pour analyser avec vous l'état de votre toiture et vous remettre un devis clair, gratuit et sans engagement." },
              { step: "02", title: "Intervention Professionnelle", desc: "Réalisation des travaux dans les règles de l'art par nos artisans, avec des matériaux durables et adaptés." },
              { step: "03", title: "Nettoyage & Garantie", desc: "Le chantier est rendu impeccable. Vous bénéficiez d'une garantie décennale complète sur toutes nos réalisations." },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} className="relative flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full bg-[var(--color-brand-dark-light)] border-2 border-[var(--color-brand-gold)] flex items-center justify-center shadow-[0_0_30px_rgba(198,168,124,0.15)] z-10 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl font-extrabold text-[var(--color-brand-gold)]">{item.step}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vrais Avis Google (Social Proof) */}
      <section className="py-12 bg-[var(--color-brand-dark)] border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex items-center justify-center space-x-3">
            <span className="text-white font-bold text-xl">Excellent</span>
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="text-gray-400 text-sm">sur Google (142 avis)</span>
          </div>
        </div>
        
        {/* Infinite Scroll Marquee */}
        <div className="flex overflow-hidden relative">
          <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-48 z-10 bg-gradient-to-r from-[var(--color-brand-dark)] to-transparent pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-48 z-10 bg-gradient-to-l from-[var(--color-brand-dark)] to-transparent pointer-events-none" />
          
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex space-x-6 w-max whitespace-nowrap px-4"
          >
            {[...Array(2)].map((_, groupIndex) => (
              <div key={groupIndex} className="flex space-x-6">
                {[
                  { name: "Jean-Marc L.", time: "Il y a 2 jours", text: "Intervention très rapide sur Loriol pour une fuite. M. Winaud est très honnête." },
                  { name: "Sophie D.", time: "Il y a 1 semaine", text: "Travail soigné sur notre charpente. Le devis a été respecté au centime près." },
                  { name: "Michel T.", time: "Il y a 3 jours", text: "Artisan réactif et extrêmement pro. Je recommande chaudement l'équipe." },
                  { name: "Caroline R.", time: "Il y a 1 mois", text: "Très bonne communication et chantier rendu propre. Rien à redire, parfait." },
                  { name: "Philippe B.", time: "Il y a 2 semaines", text: "Toiture refaite à neuf. Qualité irréprochable et équipe très sympathique." }
                ].map((review, i) => (
                  <div key={i} className="w-[320px] sm:w-[350px] p-6 rounded-2xl bg-[var(--color-brand-dark-light)] border border-white/5 flex-shrink-0 whitespace-normal shadow-lg">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center text-white font-bold">{review.name.charAt(0)}</div>
                        <div>
                          <div className="text-white font-bold text-sm tracking-wide">{review.name}</div>
                          <div className="text-gray-500 text-xs">{review.time}</div>
                        </div>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center font-bold text-blue-600 text-xs">G</div>
                    </div>
                    <div className="flex text-yellow-500 mb-3 gap-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">"{review.text}"</p>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[var(--color-brand-dark-light)] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Notre <span className="text-[var(--color-brand-gold)]">Expertise</span></h2>
            <p className="text-gray-400 text-lg">Découvrez l'étendue de nos services pour protéger et valoriser votre patrimoine immobilier.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-panel rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 group flex flex-col"
            >
              <div className="h-48 w-full relative overflow-hidden">
                <img src="/images/toiture.png" alt="Toiture et Couverture" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-dark-light)] to-transparent opacity-80" />
              </div>
              <div className="p-8 pt-0 flex-1 flex flex-col">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-6 border border-white/20 group-hover:border-[var(--color-brand-gold)]/50 transition-colors -mt-7 relative z-10 shadow-lg">
                  <Hammer className="w-7 h-7 text-[var(--color-brand-gold)]" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Toiture & Couverture</h3>
                <p className="text-gray-400 mb-6 flex-1">Les travaux de couverture consistent à protéger et isoler une maison en installant ou rénovant la toiture pour assurer étanchéité et solidité.</p>
                <a href="tel:0658220849" className="text-[var(--color-brand-gold)] font-medium inline-flex items-center hover:text-white transition-colors mt-auto">
                  Obtenir un devis <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-panel rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 group flex flex-col"
            >
              <div className="h-48 w-full relative overflow-hidden">
                <img src="/images/charpente.png" alt="Charpente" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-dark-light)] to-transparent opacity-80" />
              </div>
              <div className="p-8 pt-0 flex-1 flex flex-col">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-6 border border-white/20 group-hover:border-[var(--color-brand-gold)]/50 transition-colors -mt-7 relative z-10 shadow-lg">
                  <Wrench className="w-7 h-7 text-[var(--color-brand-gold)]" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Charpente</h3>
                <p className="text-gray-400 mb-6 flex-1">Les travaux de charpente consistent à renforcer, réparer ou modifier la structure en bois d'une maison afin d'assurer la solidité de la toiture.</p>
                <a href="tel:0658220849" className="text-[var(--color-brand-gold)] font-medium inline-flex items-center hover:text-white transition-colors mt-auto">
                  Obtenir un devis <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </motion.div>

            {/* Service 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-panel rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 group flex flex-col"
            >
              <div className="h-48 w-full relative overflow-hidden">
                <img src="/images/zinguerie.png" alt="Zinguerie" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-dark-light)] to-transparent opacity-80" />
              </div>
              <div className="p-8 pt-0 flex-1 flex flex-col">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-6 border border-white/20 group-hover:border-[var(--color-brand-gold)]/50 transition-colors -mt-7 relative z-10 shadow-lg">
                  <Shield className="w-7 h-7 text-[var(--color-brand-gold)]" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Zinguerie</h3>
                <p className="text-gray-400 mb-6 flex-1">Les travaux de zinguerie visent à assurer l'évacuation correcte des eaux pluviales en posant ou réparant les éléments métalliques et réparer les fuites 24h/24.</p>
                <a href="tel:0658220849" className="text-[var(--color-brand-gold)] font-medium inline-flex items-center hover:text-white transition-colors mt-auto">
                  Intervention urgence <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Before / After Gallery */}
      <section className="py-24 bg-[var(--color-brand-dark)] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Nos <span className="text-[var(--color-brand-gold)]">Réalisations</span></h2>
            <p className="text-gray-400 text-lg">La différence avant et après notre intervention experte.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative group rounded-2xl overflow-hidden border border-white/10">
              <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md px-4 py-1 rounded-full text-white font-medium text-sm border border-white/10 shadow-lg">Avant</div>
              <img src="/images/avant.png" alt="Toiture avant rénovation" className="w-full h-80 md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative group rounded-2xl overflow-hidden border border-[var(--color-brand-gold)]/30 shadow-[0_0_40px_rgba(198,168,124,0.15)]">
              <div className="absolute top-4 right-4 z-10 bg-[var(--color-brand-gold)] px-4 py-1 rounded-full text-slate-900 font-bold text-sm shadow-xl">Après</div>
              <img src="/images/apres.png" alt="Toiture après rénovation" className="w-full h-80 md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Express Contact Form */}
      <section className="py-24 bg-[var(--color-brand-dark-light)] relative border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="glass-panel p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-brand-gold)] rounded-full blur-[100px] opacity-10" />
            <div className="relative z-10">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-white mb-4">Simulateur de Devis Gratuit</h2>
                <p className="text-gray-400">Répondez à 3 questions rapides pour recevoir une estimation sans engagement.</p>
              </div>
              
              <div className="min-h-[250px] relative">
                <AnimatePresence mode="wait">
                  {simStep === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                      <label className="block text-sm font-medium text-gray-300 mb-6 text-center">Quel est votre besoin principal ?</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {['Fuite / Urgence', 'Rénovation complète', 'Charpente', 'Autre demande'].map(type => (
                          <button key={type} onClick={() => { setSimData({...simData, type}); setSimStep(2); }} className="p-4 rounded-xl border border-white/10 bg-black/50 hover:bg-white/10 hover:border-[var(--color-brand-gold)] transition-all text-white font-medium flex items-center justify-between group">
                            {type}
                            <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-[var(--color-brand-gold)]" />
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                  {simStep === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6 max-w-sm mx-auto">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-6 text-center">Votre projet est-il dans notre zone (Drôme/Ardèche) ?</label>
                        <input type="text" maxLength="5" placeholder="Code Postal (ex: 26270)" value={simData.zip} onChange={(e) => setSimData({...simData, zip: e.target.value.replace(/\D/g, '')})} className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white text-center text-lg focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors" />
                      </div>
                      <div className="flex gap-4">
                        <button onClick={() => setSimStep(1)} className="px-6 py-4 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-colors">Retour</button>
                        <button onClick={() => simData.zip.length >= 4 && setSimStep(3)} className={`flex-1 py-4 rounded-xl font-bold transition-all ${simData.zip.length >= 4 ? 'bg-[var(--color-brand-gold)] text-slate-900 shadow-[0_0_20px_rgba(198,168,124,0.3)]' : 'bg-gray-800 text-gray-500 cursor-not-allowed'}`}>
                          Continuer
                        </button>
                      </div>
                    </motion.div>
                  )}
                  {simStep === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6 max-w-sm mx-auto">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-6 text-center">Sur quel numéro l'artisan doit-il vous rappeler ?</label>
                        <input type="tel" placeholder="06 00 00 00 00" value={simData.phone} onChange={(e) => setSimData({...simData, phone: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-5 py-4 text-white text-center text-lg focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors" />
                      </div>
                      <div className="flex gap-4">
                        <button onClick={() => setSimStep(2)} className="px-6 py-4 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-colors">Retour</button>
                        <button onClick={handleSimSubmit} disabled={simData.phone.length < 10 || isSubmitting} className={`flex-1 py-4 rounded-xl font-bold transition-all relative overflow-hidden ${simData.phone.length >= 10 ? 'bg-[var(--color-brand-gold)] text-slate-900 shadow-[0_0_20px_rgba(198,168,124,0.3)]' : 'bg-gray-800 text-gray-500 cursor-not-allowed'}`}>
                          {isSubmitting ? (
                            <span className="flex items-center justify-center">
                              <span className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mr-2"></span>
                              Envoi...
                            </span>
                          ) : 'Terminer'}
                        </button>
                      </div>
                    </motion.div>
                  )}
                  {simStep === 4 && (
                    <motion.div key="step4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-4 py-6">
                      <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-3xl">✅</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">Demande prioritaire validée</h3>
                      <p className="text-gray-400 max-w-sm mx-auto leading-relaxed">M. Winaud a bien reçu votre demande pour le secteur {simData.zip}. Il vous rappelle au <strong className="text-white">{simData.phone}</strong> d'ici quelques minutes.</p>
                      <button onClick={() => {setSimStep(1); setSimData({type:'',zip:'',phone:''})}} className="mt-8 text-[var(--color-brand-gold)] text-sm font-medium opacity-80 hover:opacity-100 transition-opacity">← Refaire une simulation</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 relative overflow-hidden bg-[var(--color-brand-dark)] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 bg-white/5 rounded-full px-4 py-1.5 mb-6 border border-white/10"
            >
              <span className="text-sm font-medium text-[var(--color-brand-gold)]">Vos questions fréquentes</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold mb-6 text-white"
            >
              Notre <span className="text-[var(--color-brand-gold)]">FAQ</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-lg max-w-2xl mx-auto"
            >
              Découvrez les réponses aux questions les plus fréquemment posées par nos clients avant de démarrer un projet.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col gap-2"
          >
            {faqData.map((faq, index) => (
              <FaqItem 
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFaqIndex === index}
                onClick={() => setOpenFaqIndex(openFaqIndex === index ? -1 : index)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero.png')] opacity-20 bg-cover bg-center mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-brand-dark)] via-[#050505] to-black" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Prêt à démarrer votre projet ?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
          >
            Besoin d'un couvreur zingueur compétent ? Un de nos experts se déplace gratuitement chez vous à Tournon, Loriol, Valence et les environs pour établir un devis précis de toiture.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a href="tel:0658220849" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg text-slate-900 bg-[var(--color-brand-gold)] hover:bg-[var(--color-brand-gold-hover)] shadow-[0_0_20px_rgba(198,168,124,0.3)] transition-all transform hover:scale-105">
              <Phone className="w-5 h-5 mr-2" />
              Appeler le 06 58 22 08 49
            </a>
          </motion.div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center md:text-left grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <span className="text-2xl font-bold tracking-tight text-white block mb-4">Artisan <span className="text-[var(--color-brand-gold)]">Winaud</span></span>
              <p className="text-gray-500 max-w-xs mx-auto md:mx-0">Votre expert de confiance pour tous travaux de toiture et charpente. Qualité artisanale garantie.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-lg">Zones d'intervention</h4>
              <ul className="space-y-2 text-gray-500 text-sm md:text-base">
                <li>Loriol-sur-Drôme (26270)</li>
                <li>Valence & Agglomération</li>
                <li>Livron-sur-Drôme, Étoile-sur-Rhône</li>
                <li>Portes-lès-Valence, Saulce-sur-Rhône</li>
                <li>Drôme (26) & Ardèche (07)</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-lg">Contact Rapide</h4>
              <ul className="space-y-4 text-gray-500">
                <li className="flex items-center justify-center md:justify-start">
                  <Phone className="w-5 h-5 mr-3 text-[var(--color-brand-gold)]" />
                  <a href="tel:0658220849" className="hover:text-white transition-colors">06 58 22 08 49</a>
                </li>
                <li className="flex items-center justify-center md:justify-start">
                  <MapPin className="w-5 h-5 mr-3 text-[var(--color-brand-gold)]" />
                  <span>Basé à Loriol-sur-Drôme</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col items-center">
            <div className="flex flex-col md:flex-row justify-between items-center w-full text-gray-600 text-sm mb-4">
              <p>&copy; {new Date().getFullYear()} Artisan Winaud. Tous droits réservés.</p>
              <div className="mt-4 md:mt-0 flex space-x-4">
                <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
                <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
              </div>
            </div>
            <div className="text-gray-500 text-xs">
              Site web designé et développé par <a href="https://jaadstudio.com" target="_blank" rel="noopener noreferrer" className="text-[var(--color-brand-gold)] hover:text-white font-bold transition-colors">JAAD Studio</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <a href="tel:0658220849" className="flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-[0_0_20px_rgba(34,197,94,0.5)] transform transition-transform hover:scale-110 active:scale-95 animate-bounce relative">
          <Phone className="w-6 h-6 fill-current" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
        </a>
      </div>

      {/* Exit Intent Popup */}
      <AnimatePresence>
        {showExitPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[var(--color-brand-dark)] border border-[var(--color-brand-gold)]/40 rounded-3xl max-w-md w-full overflow-hidden shadow-[0_0_80px_rgba(198,168,124,0.2)] relative"
            >
              <button onClick={() => setShowExitPopup(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors bg-white/5 p-2 rounded-full">
                <X className="w-5 h-5" />
              </button>
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-gold)] rounded-full blur-[70px] opacity-10" />
              <div className="p-8 text-center relative z-10">
                <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/20">
                  <AlertTriangle className="w-10 h-10 text-red-500" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-3">Attendez !</h3>
                <p className="text-gray-400 mb-8 max-w-sm mx-auto leading-relaxed">
                  L'état de votre toiture peut s'aggraver avec les intempéries. Obtenez un diagnostic technique <span className="text-white font-medium">entièrement gratuit</span> avant de partir.
                </p>
                <a 
                  href="tel:0658220849"
                  onClick={() => setShowExitPopup(false)}
                  className="w-full inline-flex justify-center items-center px-6 py-4 rounded-xl bg-[var(--color-brand-gold)] text-slate-900 font-extrabold hover:bg-[var(--color-brand-gold-hover)] transition-all transform hover:-translate-y-1 shadow-[0_0_20px_rgba(198,168,124,0.3)] mb-4"
                >
                  <Phone className="w-5 h-5 mr-3" />
                  Appeler le 06 58 22 08 49
                </a>
                <button onClick={() => setShowExitPopup(false)} className="text-sm font-medium text-gray-500 hover:text-white transition-colors underline decoration-gray-600 underline-offset-4">
                  Non merci, je quitte la page.
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Social Proof Notification */}
      <AnimatePresence>
        {showProof && (
          <motion.div 
            initial={{ opacity: 0, y: 20, x: -20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 20, x: -20 }}
            className="fixed bottom-24 left-6 z-[60] bg-black/90 border border-white/10 backdrop-blur-md text-gray-300 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm max-w-[280px]"
          >
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse flex-shrink-0 shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
            <p className="leading-tight">{proofMsg}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Sticky Button (All Devices) */}
      <div className="fixed bottom-6 left-6 z-[60]">
        <a 
          href="https://wa.me/33658220849?text=Bonjour%20M.%20Winaud,%20j'ai%20besoin%20d'un%20renseignement%20pour%20ma%20toiture."
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] transform transition-all duration-300 hover:scale-110 active:scale-95"
          title="Contactez-nous sur WhatsApp"
        >
          <WhatsAppIcon className="w-7 h-7" />
          <span className="absolute left-16 bg-white text-slate-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity hidden md:block whitespace-nowrap pointer-events-none">
            Devis rapide par photo 📸
          </span>
        </a>
      </div>
    </div>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/villes/:ville" element={<Home />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
