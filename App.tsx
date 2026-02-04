import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, 
  Tent, 
  Map as MapIcon, 
  ShieldCheck, 
  Lock, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft,
  Award,
  Calendar,
  Filter,
  Info,
  Search,
  Package,
  AlertCircle,
  CreditCard,
  Clock,
  CheckCircle,
  Upload,
  FileText,
  Shield,
  Star,
  ArrowRight,
  Mountain
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BADGES, GEAR_INVENTORY, INITIAL_USER, LEADER_TREE_DATA, TRIPS } from './services/mockData';
import { Badge, BadgeStatus, BadgeCategory, GearItem, Trip, User, UserBadge } from './types';
import ProgressionChart from './components/ProgressionChart';
import LeaderLadderD3 from './components/LeaderLadderD3';

// --- Types & Interfaces ---
enum Tab {
  HOME = 'HOME',
  BASECAMP = 'BASECAMP',
  GEAR = 'GEAR',
  COMMUNITY = 'COMMUNITY',
  ADMIN = 'ADMIN'
}

// --- Animation Variants ---
const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

// --- Reusable Components ---

const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' }> = ({ 
  className = '', 
  variant = 'primary', 
  children, 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-[#2D3B2D] text-white hover:bg-[#1a231a] focus:ring-[#2D3B2D]",
    secondary: "bg-[#A65236] text-white hover:bg-[#8a422b] focus:ring-[#A65236]",
    outline: "border-2 border-[#2D3B2D] text-[#2D3B2D] hover:bg-[#2D3B2D] hover:text-white",
    ghost: "bg-transparent text-[#2D3B2D] hover:bg-[#2D3B2D]/10"
  };

  return (
    <motion.button 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

const SectionHeader: React.FC<{ title: string; subtitle?: string; dark?: boolean }> = ({ title, subtitle, dark = false }) => (
  <div className={`mb-8 ${dark ? 'text-[#F5F2EB]' : 'text-[#2D3B2D]'}`}>
    <motion.h2 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="text-3xl md:text-4xl font-bold font-['Oswald'] uppercase mb-2"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className={`text-lg font-light ${dark ? 'opacity-80' : 'text-[#2B2B2B]/70'}`}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

// --- Feature Components ---

const BadgeCard: React.FC<{ 
    badge: Badge; 
    userBadge?: UserBadge; 
    onUpload: (badgeId: string) => void; 
}> = ({ badge, userBadge, onUpload }) => {
  const isVerified = userBadge?.status === BadgeStatus.VERIFIED;
  const isPending = userBadge?.status === BadgeStatus.PENDING;
  
  return (
    <motion.div 
      variants={staggerItem}
      className={`relative p-4 rounded-xl border-2 transition-all ${
        isVerified 
          ? 'bg-white border-[#2D3B2D]/10 shadow-sm' 
          : isPending
            ? 'bg-blue-50/50 border-blue-200'
            : 'bg-[#F5F2EB] border-transparent opacity-80 hover:opacity-100'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${
          isVerified ? 'bg-[#2D3B2D] text-[#D6E03D]' : isPending ? 'bg-blue-100 text-blue-600' : 'bg-[#E5E0D6] text-gray-400'
        }`}>
          {isPending ? <Clock size={24} /> : <Award size={28} />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <h4 className="font-bold font-['Oswald'] text-[#2D3B2D] uppercase truncate pr-2">{badge.name}</h4>
            {isVerified && <ShieldCheck size={16} className="text-[#2D3B2D] flex-shrink-0" />}
          </div>
          <p className="text-xs text-[#2B2B2B]/70 line-clamp-2 mt-1 mb-3 h-8">{badge.description}</p>
          
          <div className="flex items-center justify-between mt-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#A65236] bg-[#A65236]/10 px-2 py-1 rounded">
              {badge.category}
            </span>
            {!isVerified && !isPending && (
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onUpload(badge.id)}
                className="text-[10px] border border-[#2D3B2D] text-[#2D3B2D] px-3 py-1 rounded-full uppercase font-bold hover:bg-[#2D3B2D] hover:text-white transition-colors"
              >
                Upload
              </motion.button>
            )}
            {isPending && (
              <span className="text-[10px] text-blue-600 font-bold uppercase flex items-center">
                Reviewing <Clock size={10} className="ml-1" />
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const GearCard: React.FC<{ 
    item: GearItem; 
    user: User; 
    onReserve: (item: GearItem) => void;
    onLocked: (item: GearItem) => void; 
}> = ({ item, user, onReserve, onLocked }) => {
  const userBadge = user.badges.find(b => b.badgeId === item.requiredBadgeId);
  const isVerified = userBadge?.status === BadgeStatus.VERIFIED;
  const isLocked = item.requiredBadgeId && !isVerified;
  const isOutOfStock = item.inStock === 0;

  return (
    <motion.div 
      variants={staggerItem}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-sm border border-[#2D3B2D]/5 overflow-hidden flex flex-col h-full group"
    >
      <div className="relative h-56 overflow-hidden bg-[#F5F2EB]">
        <img 
          src={item.imageUrl} 
          alt={item.name} 
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${isLocked ? 'grayscale opacity-80' : ''}`} 
        />
        
        {/* Status Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
           <span className="bg-[#2D3B2D] text-[#D6E03D] text-xs font-bold font-['Oswald'] px-3 py-1.5 uppercase tracking-wide rounded-md shadow-lg">
            ${item.dailyRate}/day
          </span>
          {isLocked && (
            <span className="bg-[#A65236] text-white text-[10px] font-bold uppercase px-2 py-1 rounded flex items-center shadow-md">
              <Lock size={10} className="mr-1" /> Restricted
            </span>
          )}
        </div>

        {isLocked && (
          <div className="absolute inset-0 bg-[#2D3B2D]/80 backdrop-blur-[2px] flex flex-col items-center justify-center text-[#F5F2EB] p-4 text-center">
            <ShieldCheck className="mb-2 text-[#A65236]" size={32} />
            <span className="font-bold font-['Oswald'] uppercase tracking-widest text-sm">Certification Required</span>
          </div>
        )}
        
        {isOutOfStock && !isLocked && (
             <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] flex items-center justify-center">
                <span className="bg-[#2B2B2B] text-white px-4 py-2 font-bold uppercase text-xs tracking-wider rounded-full shadow-lg">Out of Stock</span>
             </div>
        )}
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-2">
          <span className="text-[10px] text-[#A65236] font-bold uppercase tracking-widest">{item.brand}</span>
          <h3 className="font-bold text-[#2D3B2D] text-lg leading-tight uppercase font-['Oswald'] mt-1">{item.name}</h3>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
           <span className="text-[10px] bg-[#F5F2EB] text-[#2D3B2D] px-2 py-1 rounded font-bold uppercase">{item.category}</span>
           {item.size && (
             <span className="text-[10px] border border-[#2D3B2D]/20 text-[#2D3B2D] px-2 py-1 rounded font-bold uppercase">Size: {item.size}</span>
           )}
        </div>

        <p className="text-sm text-[#2B2B2B]/70 mb-6 line-clamp-2 font-['Inter'] flex-1">{item.description}</p>
        
        <div className="mt-auto">
          {isLocked ? (
             <Button variant="outline" className="w-full py-2 text-xs" onClick={() => onLocked(item)}>
               View Requirements
             </Button>
          ) : (
            <Button 
              variant={isOutOfStock ? "secondary" : "primary"} 
              className="w-full py-2 text-xs"
              onClick={() => onReserve(item)}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? 'Join Waitlist' : 'Reserve Gear'}
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const TripCard: React.FC<{ trip: Trip; user: User }> = ({ trip, user }) => {
  const userBadge = user.badges.find(b => b.badgeId === trip.requiredBadgeId);
  const isVerified = userBadge?.status === BadgeStatus.VERIFIED;
  const isLocked = trip.requiredBadgeId && !isVerified;

  return (
    <motion.div 
      variants={staggerItem}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-sm border border-[#2D3B2D]/5 overflow-hidden flex flex-col h-full group cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={trip.imageUrl} 
          alt={trip.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        <div className="absolute bottom-4 left-4 text-white">
          <div className="flex items-center text-xs font-bold uppercase tracking-wider mb-1 opacity-90">
             <Calendar size={12} className="mr-1.5" /> {trip.date}
          </div>
          <h3 className="text-xl font-bold font-['Oswald'] uppercase leading-none shadow-black drop-shadow-md">{trip.title}</h3>
        </div>

        <div className="absolute top-3 right-3 flex gap-2">
           <span className="bg-[#F5F2EB] text-[#2D3B2D] text-xs font-bold font-['Oswald'] px-2 py-1 rounded shadow-sm">
             ${trip.price}
           </span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-4">
           <div className="flex items-center text-xs text-[#2B2B2B]/60 font-medium">
              <MapIcon size={14} className="mr-1" /> {trip.location}
           </div>
           <span className={`text-[10px] tracking-widest font-bold uppercase px-2 py-1 rounded border ${
               trip.difficulty.includes('Extreme') ? 'border-[#A65236] text-[#A65236]' :
               trip.difficulty.includes('Hard') ? 'border-[#A65236] text-[#A65236]' :
               'border-[#2D3B2D] text-[#2D3B2D]'
           }`}>
             {trip.difficulty}
           </span>
        </div>

        <p className="text-sm text-[#2B2B2B]/70 mb-6 line-clamp-2">
            Join instructor {trip.instructor} for this event. 
            {isLocked ? " Prerequisites apply." : " Open for registration."}
        </p>
        
        <div className="mt-auto pt-4 border-t border-[#2D3B2D]/5 flex items-center justify-between">
           <div className="flex -space-x-2">
              {[...Array(Math.min(3, trip.spots))].map((_, i) => (
                <div key={i} className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white" />
              ))}
              <div className="w-6 h-6 rounded-full bg-[#2D3B2D] border-2 border-white flex items-center justify-center text-[8px] text-white font-bold">+{trip.spots}</div>
           </div>
           <Button 
              variant={isLocked ? 'outline' : 'primary'}
              className="px-4 py-2 text-xs h-8"
              disabled={isLocked}
           >
              {isLocked ? 'Locked' : 'Register'}
           </Button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Pages ---

const LandingPage: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => {
  return (
    <motion.div key="landing" initial="initial" animate="animate" exit="exit" variants={pageVariants} className="pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[#2D3B2D]">
           <img 
            src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-[#2D3B2D] via-transparent to-transparent opacity-90" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
             <span className="text-[#D6E03D] font-bold tracking-[0.2em] uppercase text-sm md:text-base mb-4 block">The NYC Outdoor Collective</span>
             <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#F5F2EB] font-['Oswald'] mb-6 leading-tight">
               Access Nature.<br/>Earn Skills.
             </h1>
             <p className="text-[#F5F2EB]/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
               A premium gear library and community platform for city dwellers who crave the wild. Rent pro gear, join expert-led clinics, and track your progression.
             </p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <Button onClick={onGetStarted} className="h-14 px-8 text-base">Join the Collective</Button>
               <Button variant="outline" className="h-14 px-8 text-base border-[#F5F2EB] text-[#F5F2EB] hover:bg-[#F5F2EB] hover:text-[#2D3B2D]">Explore Gear</Button>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 px-4 bg-white">
         <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
               <h2 className="text-3xl font-bold font-['Oswald'] text-[#2D3B2D] uppercase">Designed for the Modern Alpinist</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-12">
               {[
                 { icon: Package, title: "Premium Gear Library", desc: "Access $50k+ of Hilleberg, Hyperlite, and Petzl gear for a fraction of the cost." },
                 { icon: Shield, title: "Legal Armor Protocol", desc: "Automated certification tracking ensuring you are qualified for the gear you rent." },
                 { icon: Users, title: "Expert Instruction", desc: "Learn from AMGA-certified guides and mentors right here in the city." }
               ].map((feature, i) => (
                 <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="text-center px-4"
                 >
                    <div className="w-16 h-16 bg-[#F5F2EB] rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#A65236]">
                      <feature.icon size={32} />
                    </div>
                    <h3 className="text-xl font-bold font-['Oswald'] text-[#2D3B2D] uppercase mb-3">{feature.title}</h3>
                    <p className="text-[#2B2B2B]/70 leading-relaxed">{feature.desc}</p>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-[#2D3B2D] text-[#F5F2EB]">
         <div className="max-w-6xl mx-auto px-4">
             <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                   <h2 className="text-4xl font-bold font-['Oswald'] uppercase mb-6">Built by New Yorkers,<br/>For New Yorkers</h2>
                   <div className="space-y-8">
                      {[
                        { quote: "MetroTrail completely changed how I access the Catskills. The gear is pristine.", author: "Elena R., Brooklyn" },
                        { quote: "The badge system gives me confidence that my climbing partners actually know their stuff.", author: "Marcus T., Queens" }
                      ].map((testimonial, i) => (
                        <div key={i} className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
                           <div className="flex gap-1 text-[#D6E03D] mb-3">
                              {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="#D6E03D" />)}
                           </div>
                           <p className="text-lg italic font-light mb-4">"{testimonial.quote}"</p>
                           <p className="font-bold font-['Oswald'] uppercase text-sm tracking-widest text-[#A65236]">{testimonial.author}</p>
                        </div>
                      ))}
                   </div>
                </div>
                <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                   <img src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80" className="w-full h-full object-cover" />
                </div>
             </div>
         </div>
      </section>
    </motion.div>
  );
};

// --- App Orchestrator ---

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [user, setUser] = useState<User>(INITIAL_USER);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<Array<{id: number, msg: string, type: 'success' | 'error'}>>([]);

  // States for Gear & Modal
  const [selectedGearItem, setSelectedGearItem] = useState<GearItem | null>(null);
  const [gatekeeperItem, setGatekeeperItem] = useState<GearItem | null>(null);
  const [uploadBadgeId, setUploadBadgeId] = useState<string | null>(null);
  
  // States for filters
  const [gearSearchQuery, setGearSearchQuery] = useState('');
  const [gearCategoryFilter, setGearCategoryFilter] = useState('All');

  const addNotification = (msg: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  const handleBadgeUpload = (file: File) => {
    if (uploadBadgeId) {
        const newBadge: UserBadge = {
            badgeId: uploadBadgeId,
            status: BadgeStatus.PENDING,
            earnedDate: new Date().toISOString().split('T')[0]
        };
        
        setUser(prev => {
             const filtered = prev.badges.filter(b => b.badgeId !== uploadBadgeId);
             return { ...prev, badges: [...filtered, newBadge] };
        });
        
        addNotification("Certificate uploaded for review!", "success");
        setUploadBadgeId(null);
        setGatekeeperItem(null); 
    }
  };

  // Derived Data
  const gearCategories = useMemo(() => ['All', ...Array.from(new Set(GEAR_INVENTORY.map(i => i.category)))], []);
  
  const filteredGear = useMemo(() => {
    return GEAR_INVENTORY.filter(item => {
        if (gearCategoryFilter !== 'All' && item.category !== gearCategoryFilter) return false;
        if (gearSearchQuery) {
            const query = gearSearchQuery.toLowerCase();
            return item.name.toLowerCase().includes(query) || item.brand.toLowerCase().includes(query);
        }
        return true;
    });
  }, [gearSearchQuery, gearCategoryFilter]);

  // Main Content Router
  const renderContent = () => {
    switch (activeTab) {
      case Tab.HOME:
        return <LandingPage onGetStarted={() => setActiveTab(Tab.BASECAMP)} />;

      case Tab.BASECAMP:
        return (
          <motion.div key={Tab.BASECAMP} initial="initial" animate="animate" exit="exit" variants={pageVariants} className="max-w-6xl mx-auto px-4 py-8">
            <SectionHeader title={`Welcome Back, ${user.name.split(' ')[0]}`} subtitle="Your digital basecamp and outdoor resume." />
            
            <div className="grid md:grid-cols-3 gap-8">
               <div className="md:col-span-1 space-y-8">
                  <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#2D3B2D]/5 text-center">
                     <div className="relative w-32 h-32 mx-auto mb-4">
                        <img src={user.avatarUrl} className="w-full h-full rounded-full object-cover border-4 border-[#F5F2EB]" />
                        <div className="absolute bottom-1 right-1 bg-[#A65236] text-white p-2 rounded-full border-2 border-white">
                           <ShieldCheck size={16} />
                        </div>
                     </div>
                     <h2 className="text-2xl font-bold font-['Oswald'] uppercase">{user.name}</h2>
                     <p className="text-[#A65236] font-medium tracking-wide text-sm mb-4">{user.role}</p>
                     <div className="flex justify-center gap-2 flex-wrap">
                        {user.badges.filter(b => b.status === BadgeStatus.VERIFIED).map(b => (
                           <span key={b.badgeId} className="px-3 py-1 bg-[#2D3B2D] text-[#D6E03D] text-[10px] font-bold uppercase rounded-full">
                              {BADGES[b.badgeId].name}
                           </span>
                        ))}
                     </div>
                  </div>
                  
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#2D3B2D]/5">
                     <h3 className="text-lg font-bold font-['Oswald'] uppercase mb-4 text-[#2D3B2D]">Competency Matrix</h3>
                     <ProgressionChart data={[
                        { subject: 'Nav', A: 90, fullMark: 150 },
                        { subject: 'Winter', A: 110, fullMark: 150 },
                        { subject: 'Rock', A: 60, fullMark: 150 },
                        { subject: 'Lead', A: 40, fullMark: 150 },
                        { subject: 'Fitness', A: 120, fullMark: 150 },
                     ]} />
                  </div>
               </div>
               
               <div className="md:col-span-2">
                  <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#2D3B2D]/5 mb-8">
                     <h3 className="text-xl font-bold font-['Oswald'] uppercase mb-6 flex items-center">
                        <Award className="mr-2 text-[#A65236]" /> Certifications & Badges
                     </h3>
                     <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid sm:grid-cols-2 gap-4">
                        {Object.values(BADGES).map(badge => (
                           <BadgeCard 
                              key={badge.id} 
                              badge={badge} 
                              userBadge={user.badges.find(b => b.badgeId === badge.id)} 
                              onUpload={(id) => setUploadBadgeId(id)}
                           />
                        ))}
                     </motion.div>
                  </div>
                  
                  <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#2D3B2D]/5">
                     <h3 className="text-xl font-bold font-['Oswald'] uppercase mb-6 flex items-center">
                        <Users className="mr-2 text-[#A65236]" /> Community Ladder
                     </h3>
                     <LeaderLadderD3 data={LEADER_TREE_DATA} />
                  </div>
               </div>
            </div>
          </motion.div>
        );

      case Tab.GEAR:
        return (
          <motion.div key={Tab.GEAR} initial="initial" animate="animate" exit="exit" variants={pageVariants} className="max-w-7xl mx-auto px-4 py-8">
            <div className="bg-[#2D3B2D] rounded-3xl p-10 mb-8 text-[#F5F2EB] relative overflow-hidden">
               <div className="relative z-10">
                  <SectionHeader title="Gear Library" subtitle="Professional equipment for your next expedition." dark />
               </div>
               <Mountain className="absolute right-0 bottom-0 text-white/5 w-64 h-64 -mb-12 -mr-12" />
            </div>
            
            {/* Filter Bar */}
            <div className="sticky top-20 z-30 bg-[#F5F2EB]/90 backdrop-blur-md py-4 mb-6 border-b border-[#2D3B2D]/10">
               <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="relative w-full md:w-96">
                     <Search className="absolute left-3 top-3.5 text-[#2D3B2D]/40" size={18} />
                     <input 
                        type="text" 
                        placeholder="Search packs, tents, brands..." 
                        className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border-none shadow-sm focus:ring-2 focus:ring-[#A65236] outline-none"
                        value={gearSearchQuery}
                        onChange={(e) => setGearSearchQuery(e.target.value)}
                     />
                  </div>
                  <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                     {gearCategories.map(cat => (
                        <button
                           key={cat}
                           onClick={() => setGearCategoryFilter(cat)}
                           className={`px-4 py-2 rounded-full text-sm font-bold uppercase transition-all whitespace-nowrap ${
                              gearCategoryFilter === cat ? 'bg-[#2D3B2D] text-white' : 'bg-white text-[#2B2B2B] hover:bg-[#2D3B2D]/10'
                           }`}
                        >
                           {cat}
                        </button>
                     ))}
                  </div>
               </div>
            </div>

            <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {filteredGear.map(item => (
                  <GearCard 
                     key={item.id} 
                     item={item} 
                     user={user} 
                     onReserve={() => setSelectedGearItem(item)} 
                     onLocked={() => setGatekeeperItem(item)} 
                  />
               ))}
            </motion.div>
          </motion.div>
        );

      case Tab.COMMUNITY:
         return (
            <motion.div key={Tab.COMMUNITY} initial="initial" animate="animate" exit="exit" variants={pageVariants} className="max-w-6xl mx-auto px-4 py-8">
               <SectionHeader title="Instructional Community" subtitle="Workshops, social climbs, and skills clinics." />
               <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {TRIPS.map(trip => (
                     <TripCard key={trip.id} trip={trip} user={user} />
                  ))}
               </motion.div>
            </motion.div>
         );
         
      case Tab.ADMIN:
        return (
            <motion.div key={Tab.ADMIN} initial="initial" animate="animate" exit="exit" variants={pageVariants} className="max-w-6xl mx-auto px-4 py-8">
               <SectionHeader title="Admin Dashboard" subtitle="Manage content and verify user certifications." />
               <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#2D3B2D]/5">
                  <div className="text-center py-12 text-[#2B2B2B]/50">
                     <ShieldCheck size={48} className="mx-auto mb-4 text-[#2D3B2D]/20" />
                     <p>Admin panel is currently in read-only mode for this demo.</p>
                  </div>
               </div>
            </motion.div>
        );

      default:
         return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#2B2B2B]">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-[#F5F2EB]/95 backdrop-blur-md border-b border-[#2D3B2D]/5 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab(Tab.HOME)}>
              <div className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${activeTab === Tab.HOME ? 'bg-[#A65236] text-white' : 'bg-[#2D3B2D] text-[#D6E03D]'}`}>
                 <Mountain size={20} />
              </div>
              <span className={`text-2xl font-bold font-['Oswald'] uppercase tracking-tight ${activeTab === Tab.HOME ? 'text-[#A65236]' : 'text-[#2D3B2D]'}`}>MetroTrail</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
               {[
                 { id: Tab.BASECAMP, label: 'Basecamp' },
                 { id: Tab.GEAR, label: 'Gear Library' },
                 { id: Tab.COMMUNITY, label: 'Community' },
               ].map(item => (
                 <button
                   key={item.id}
                   onClick={() => setActiveTab(item.id)}
                   className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                     activeTab === Tab.HOME 
                        ? 'text-[#A65236] hover:text-[#2D3B2D]' 
                        : 'text-[#2D3B2D]/70 hover:text-[#A65236]'
                     } ${
                        activeTab === item.id 
                           ? (activeTab === Tab.HOME ? 'text-[#2D3B2D]' : 'text-[#A65236]') 
                           : ''
                     }`}
                 >
                   {item.label}
                 </button>
               ))}
               <Button variant={activeTab === Tab.HOME ? "secondary" : "secondary"} className="h-10 px-6" onClick={() => setActiveTab(Tab.ADMIN)}>
                  Admin
               </Button>
            </div>

            <button className={`md:hidden p-2 ${activeTab === Tab.HOME ? 'text-[#A65236]' : 'text-[#2D3B2D]'}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
               {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#2D3B2D] pt-24 px-6"
          >
             <div className="flex flex-col gap-6 text-white">
               {[
                 { id: Tab.BASECAMP, label: 'Basecamp' },
                 { id: Tab.GEAR, label: 'Gear Library' },
                 { id: Tab.COMMUNITY, label: 'Community' },
                 { id: Tab.ADMIN, label: 'Admin Dashboard' }
               ].map(item => (
                 <button
                   key={item.id}
                   onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                   className="text-2xl font-bold font-['Oswald'] uppercase text-left py-4 border-b border-white/10"
                 >
                   {item.label}
                 </button>
               ))}
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="pt-20">
         <AnimatePresence mode="wait">
            {renderContent()}
         </AnimatePresence>
      </div>

      {/* Notifications / Toasts */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
         <AnimatePresence>
            {notifications.map(n => (
               <motion.div 
                  key={n.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className={`px-6 py-4 rounded-xl shadow-xl flex items-center gap-3 text-white ${n.type === 'success' ? 'bg-[#2D3B2D]' : 'bg-red-600'}`}
               >
                  {n.type === 'success' ? <CheckCircle size={20} className="text-[#D6E03D]" /> : <AlertCircle size={20} />}
                  <span className="font-bold text-sm uppercase tracking-wide">{n.msg}</span>
               </motion.div>
            ))}
         </AnimatePresence>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {selectedGearItem && (
           <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
              <motion.div 
                 initial={{ scale: 0.9, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 exit={{ scale: 0.9, opacity: 0 }}
                 className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl"
              >
                 <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-xl font-bold font-['Oswald'] uppercase text-[#2D3B2D]">Reserve Gear</h3>
                    <button onClick={() => setSelectedGearItem(null)} className="text-gray-400 hover:text-gray-600"><X /></button>
                 </div>
                 <div className="p-8">
                    <div className="flex gap-4 mb-6">
                       <img src={selectedGearItem.imageUrl} className="w-24 h-24 object-cover rounded-lg" />
                       <div>
                          <h4 className="font-bold text-lg text-[#2D3B2D]">{selectedGearItem.name}</h4>
                          <p className="text-sm text-gray-500 mb-2">{selectedGearItem.brand}</p>
                          <span className="bg-[#D6E03D] text-[#2D3B2D] text-xs font-bold px-2 py-1 rounded">${selectedGearItem.dailyRate}/day</span>
                       </div>
                    </div>
                    <Button onClick={() => { addNotification("Reservation Confirmed!", "success"); setSelectedGearItem(null); }} className="w-full h-12">
                       Confirm Reservation
                    </Button>
                 </div>
              </motion.div>
           </div>
        )}

        {gatekeeperItem && (
           <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D3B2D]/90 backdrop-blur-sm">
              <motion.div 
                 initial={{ y: 50, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 exit={{ y: 50, opacity: 0 }}
                 className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border-t-4 border-[#A65236]"
              >
                 <div className="bg-[#F5F2EB] p-8 text-center">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-[#A65236] shadow-sm">
                       <Lock size={40} />
                    </div>
                    <h3 className="text-2xl font-bold font-['Oswald'] uppercase text-[#2D3B2D] mb-2">Restricted Access</h3>
                    <p className="text-sm text-[#2B2B2B]/70">This item requires the <span className="font-bold text-[#A65236]">{BADGES[gatekeeperItem.requiredBadgeId!].name}</span> badge.</p>
                 </div>
                 <div className="p-6 space-y-3">
                    <Button onClick={() => { setUploadBadgeId(gatekeeperItem.requiredBadgeId!); setGatekeeperItem(null); }} className="w-full">
                       Upload Certification
                    </Button>
                    <Button variant="ghost" onClick={() => setGatekeeperItem(null)} className="w-full">Cancel</Button>
                 </div>
              </motion.div>
           </div>
        )}

        {uploadBadgeId && (
           <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <motion.div 
                 initial={{ scale: 0.95, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 exit={{ scale: 0.95, opacity: 0 }}
                 className="bg-white rounded-2xl w-full max-w-md p-8 text-center"
              >
                 <Upload size={48} className="mx-auto text-[#2D3B2D]/20 mb-4" />
                 <h3 className="text-xl font-bold font-['Oswald'] uppercase mb-2">Upload Proof</h3>
                 <p className="text-sm text-gray-500 mb-6">Please upload a PDF or JPG of your certificate.</p>
                 <Button onClick={() => handleBadgeUpload({} as File)} className="w-full">Submit for Review</Button>
                 <button onClick={() => setUploadBadgeId(null)} className="mt-4 text-sm text-gray-400 hover:text-gray-600 font-bold uppercase">Cancel</button>
              </motion.div>
           </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      {activeTab !== Tab.HOME && (
         <footer className="bg-[#2D3B2D] text-[#F5F2EB] py-16 px-4 border-t border-[#A65236]">
            <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12">
               <div className="col-span-1 md:col-span-2">
                  <div className="flex items-center gap-2 mb-6">
                     <Mountain size={24} />
                     <span className="text-2xl font-bold font-['Oswald'] uppercase">MetroTrail</span>
                  </div>
                  <p className="text-white/60 max-w-sm">
                     A digital platform for the NYC outdoor community. Built to remove barriers to entry and promote safety through education.
                  </p>
               </div>
               <div>
                  <h4 className="font-bold uppercase tracking-widest mb-6">Explore</h4>
                  <ul className="space-y-4 text-white/60 text-sm">
                     <li>Gear Library</li>
                     <li>Workshops</li>
                     <li>Community</li>
                     <li>Membership</li>
                  </ul>
               </div>
               <div>
                  <h4 className="font-bold uppercase tracking-widest mb-6">Connect</h4>
                  <ul className="space-y-4 text-white/60 text-sm">
                     <li>Instagram</li>
                     <li>Discord</li>
                     <li>Contact Support</li>
                  </ul>
               </div>
            </div>
         </footer>
      )}
    </div>
  );
};

export default App;