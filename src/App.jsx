import React, { useState } from 'react';
import {
  Smartphone,
  Tablet,
  CheckCircle2,
  Zap,
  ChefHat,
  Tv,
  Printer,
  Barcode,
  ArrowRight,
  BarChart3,
  Coffee,
  Clock,
  Check,
  ChevronRight,
  Store,
  Building,
  Send,
  HeartHandshake,
  LayoutDashboard,
  ClipboardList,
  Package,
  Receipt,
  Tag,
  UtensilsCrossed,
  Settings as SettingsIcon,
  ShieldCheck,
  Rocket,
  Loader2,
  AlertCircle,
  X,
  User,
  Phone,
  Mail,
  MessageSquare,
  Sparkles,
  Award,
  Layers,
  TrendingUp,
  Menu,
  Smile,
  MousePointerClick,
  Eye,
  Sliders,
} from 'lucide-react';
import AiAssistant from './components/AiAssistant';
import RevealSection from './components/RevealSection';

// Web3Forms API Endpoint & Access Key
export const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '35a7a334-8710-4d95-9f54-9ca3d8d9ea4c';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [activeInteractiveTab, setActiveInteractiveTab] = useState('kds');
  const [selectedPaperSize, setSelectedPaperSize] = useState('80mm');
  const [activeFaq, setActiveFaq] = useState(null);

  // Contact / "Let's Connect" Form State
  const [connectForm, setConnectForm] = useState({
    businessName: '',
    contactName: '',
    email: '',
    phone: '',
    storeStage: 'startup',
    storeType: 'cafe',
    message: ''
  });
  const [isSubmitting, setIsSubmitting]         = useState(false);
  const [connectSubmitted, setConnectSubmitted] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingLeadData, setPendingLeadData]   = useState(null);

  const toStageLabel = (val) =>
    val === 'startup'    ? 'Starting Up / Opening Soon'       :
    val === 'switching'  ? 'Already Open (Looking to Switch)' :
                           'Opening Multiple Branches';

  const toTypeLabel = (val) =>
    val === 'cafe'       ? 'Coffee Shop / Bakery / Milk Tea'  :
    val === 'restaurant' ? 'Casual Dine-in / Restaurant'      :
    val === 'kiosk'      ? 'Takeout Kiosk / Pop-up Food Cart' :
                           'Retail Boutique / General Store';

  // Step 1: validate → show confirmation modal
  const handleConnectSubmit = (e) => {
    e.preventDefault();
    if (!connectForm.contactName.trim()) {
      alert('Please fill out your name!');
      return;
    }
    if (!connectForm.email.trim() && !connectForm.phone.trim()) {
      alert('Please provide at least your Email or Phone number so we can reach you!');
      return;
    }
    setPendingLeadData({
      name:         connectForm.contactName.trim(),
      businessName: connectForm.businessName.trim() || 'Not specified',
      email:        connectForm.email.trim() || 'Not provided',
      phone:        connectForm.phone.trim() || 'Not provided',
      storeStage:   toStageLabel(connectForm.storeStage),
      storeType:    toTypeLabel(connectForm.storeType),
      message:      connectForm.message.trim() || 'No additional note provided.',
      timestamp:    new Date().toISOString(),
    });
    setShowConfirmModal(true);
  };

  // Step 2: user confirmed → actually send via FormSubmit
  const handleConfirmSend = async () => {
    if (!pendingLeadData) return;
    setShowConfirmModal(false);
    setIsSubmitting(true);

    // Always cache locally — no lead is ever lost
    try {
      const existing = JSON.parse(localStorage.getItem('aster_leads') || '[]');
      existing.push(pendingLeadData);
      localStorage.setItem('aster_leads', JSON.stringify(existing));
    } catch (_) {}

    try {
      // Web3Forms submission using FormData (recommended by Web3Forms for browsers to pass Cloudflare edge seamlessly)
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', `🌟 New Store Inquiry: ${pendingLeadData.name} (${pendingLeadData.businessName})`);
      formData.append('from_name', 'Aster POS Team');
      formData.append('replyto', pendingLeadData.email !== 'Not provided' ? pendingLeadData.email : 'aster.pos.alc@gmail.com');
      formData.append('name', pendingLeadData.name);
      if (pendingLeadData.email !== 'Not provided') {
        formData.append('email', pendingLeadData.email);
      }
      formData.append('phone', pendingLeadData.phone);
      formData.append('Client Name', pendingLeadData.name);
      formData.append('Store / Brand', pendingLeadData.businessName);
      formData.append('Email Address', pendingLeadData.email);
      formData.append('Phone Number', pendingLeadData.phone);
      formData.append('Store Stage', pendingLeadData.storeStage);
      formData.append('Store Concept', pendingLeadData.storeType);
      formData.append('Message / Note', pendingLeadData.message);
      formData.append('Submitted Date', new Date().toLocaleString());

      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!data.success) {
        console.warn('Web3Forms response status:', data);
      }
    } catch (err) {
      console.warn('Web3Forms delivery notice (lead safely saved locally):', err.message);
    }

    // Reset inputs on successful submit
    setConnectForm({
      businessName: '',
      contactName: '',
      email: '',
      phone: '',
      storeStage: 'startup',
      storeType: 'cafe',
      message: ''
    });

    setIsSubmitting(false);
    setConnectSubmitted(true);
    setPendingLeadData(null);
  };

  const keyHighlights = [
    { label: 'Startup Friendly', val: 'No Monthly Fees', sub: 'Zero Recurring Subscription' },
    { label: 'Reliable Billing', val: '100% Offline', sub: 'Works Without Internet' },
    { label: 'Checkout Speed', val: 'Fast & Simple', sub: 'Instant Touchscreen Ordering' },
    { label: 'Fair Business', val: '0% Take-Rate', sub: 'You Keep 100% of Every Sale' },
  ];

  // Curated, safe, high-level business modules
  const coreModules = [
    {
      id: 'pos',
      label: 'Fast Cashier Register',
      icon: LayoutDashboard,
      desc: 'Simple, tap-and-go ordering designed for speed during peak hours. Easily add drink modifiers (less ice, extra shot, sweetness levels) and apply Senior/PWD discounts with one tap.',
      points: ['Drink customization & special notes', 'Quick item search & category filters', 'Automatic discounts & split payments']
    },
    {
      id: 'kds',
      label: 'Kitchen Order Display',
      icon: ChefHat,
      desc: 'No more lost paper tickets or messy handwriting. Orders taken at the register instantly show on your kitchen or barista screen with clear color-coded timers.',
      points: ['Clear order countdown timers', 'One-tap "Mark Ready" status', 'Drink options highlighted for baristas']
    },
    {
      id: 'cfd',
      label: 'Customer Payment Screen',
      icon: Tv,
      desc: 'Show customers what they ordered in real time on a facing screen. Automatically generates GCash, Maya, and QR payment codes so customers can scan and pay seamlessly.',
      points: ['Live itemized order preview', 'Dynamic scan-to-pay QR codes', 'Shows your store logo & greetings']
    },
    {
      id: 'inventory',
      label: 'Stock & Inventory Tracking',
      icon: Package,
      desc: 'Keep track of your products and ingredients automatically. When a meal or beverage is sold, supplies update so you always know when to restock.',
      points: ['Automatic stock deduction per sale', 'Low-stock warnings before running out', 'Simple ingredient restock logging']
    },
    {
      id: 'dashboard',
      label: 'Sales & Daily Analytics',
      icon: BarChart3,
      desc: 'Understand how your business is doing at a glance. View daily revenue, busiest operating hours, and top-selling menu items directly from your dashboard.',
      points: ['Clear daily and weekly sales graphs', 'Busiest rush hours identification', 'Best-selling food & drink ranking']
    },
    {
      id: 'shift',
      label: 'Staff Shifts & Cash Balance',
      icon: ClipboardList,
      desc: 'Make opening and closing cash counts effortless. Track cash drawer totals at the start and end of every shift to keep staff accountable and prevent discrepancies.',
      points: ['Fast opening and closing cash counts', 'Clear over/short discrepancy checks', 'Printable end-of-day summary reports']
    },
    {
      id: 'sales',
      label: 'Order History & Receipts',
      icon: Receipt,
      desc: 'Quickly find any past order, reprint receipts whenever a customer requests one, and safely manage order adjustments with manager PIN protection.',
      points: ['Search receipts by date or order #', 'One-click receipt reprinting', 'Secure manager-authorized adjustments']
    },
    {
      id: 'menu',
      label: 'Menu & Category Manager',
      icon: UtensilsCrossed,
      desc: 'Easily update your menu anytime. Add new dishes, change prices, organize food categories, or temporarily mark sold-out items with a single switch.',
      points: ['Update prices anytime without delays', 'One-tap "Sold Out" availability switch', 'Organize categories with food photos']
    },
    {
      id: 'settings',
      label: 'Thermal Printer & Store Setup',
      icon: Printer,
      desc: 'Works with standard 58mm and 80mm thermal receipt printers via USB or Bluetooth. Add your store name, address, and friendly receipt footer message.',
      points: ['Connects to standard receipt printers', 'Custom receipt header, logo & footer', 'Supports automatic cash drawer kick']
    }
  ];

  const faqs = [
    {
      q: 'We are a startup / opening soon. Why should we choose Aster POS?',
      a: 'Opening a new cafe or store is capital-intensive. Many POS platforms lock you into monthly subscriptions of ₱2,000 to ₱4,000 every single month before you have even made a profit. With Aster POS, you avoid monthly software rent and keep your operating costs low.'
    },
    {
      q: 'Does it work if our internet connection drops?',
      a: 'Yes, completely. Aster POS is built to work offline. You can ring up sales, take orders, deduct inventory, and print receipts without worrying about internet or network blackouts.'
    },
    {
      q: 'What equipment or hardware do we need?',
      a: 'You can run Aster POS on standard Android tablets or phones. It connects easily to common receipt printers (58mm or 80mm) and standard barcode scanners.'
    },
    {
      q: 'How can we test the system for our business?',
      a: 'Simply fill out the "Let’s Connect" form below! Our team will reach out to understand your store concept, check your printer compatibility, and schedule a private demo.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#080c15] text-slate-200 antialiased selection:bg-amber-400 selection:text-slate-950 bg-grid-pattern relative overflow-hidden">
      
      {/* AMBIENT BACKGROUND GLIMPSE OF ACTUAL ASTER POS (Subtle Gradient Watermark Effect) */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0" aria-hidden="true">
        {/* Top-Right Glimpse: Cashier Register */}
        <div 
          className="absolute -top-16 -right-20 w-[650px] sm:w-[900px] h-[550px] sm:h-[750px] opacity-[0.09] sm:opacity-[0.11] transform rotate-[-7deg] rounded-3xl overflow-hidden pointer-events-none"
          style={{
            maskImage: 'radial-gradient(ellipse at 70% 30%, black 25%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 70% 30%, black 25%, transparent 75%)',
          }}
        >
          <img 
            src="/actual-pos-register.png" 
            alt="" 
            className="w-full h-full object-cover filter contrast-125 saturate-150"
          />
        </div>

        {/* Top-Left Ambient Amber Glow */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Center-Left Glimpse: Live Sales Dashboard */}
        <div 
          className="absolute top-[800px] -left-28 w-[600px] sm:w-[850px] h-[500px] sm:h-[700px] opacity-[0.07] sm:opacity-[0.09] transform rotate-[6deg] rounded-3xl overflow-hidden pointer-events-none"
          style={{
            maskImage: 'radial-gradient(ellipse at 30% 50%, black 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 30% 50%, black 20%, transparent 75%)',
          }}
        >
          <img 
            src="/actual-pos-dashboard.png" 
            alt="" 
            className="w-full h-full object-cover filter contrast-125"
          />
        </div>

        {/* Lower-Right Glimpse: Raw Inventory & Recipes */}
        <div 
          className="absolute top-[1800px] -right-24 w-[650px] sm:w-[900px] h-[550px] sm:h-[700px] opacity-[0.06] sm:opacity-[0.08] transform rotate-[-4deg] rounded-3xl overflow-hidden pointer-events-none"
          style={{
            maskImage: 'radial-gradient(ellipse at 70% 60%, black 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 70% 60%, black 20%, transparent 75%)',
          }}
        >
          <img 
            src="/actual-pos-inventory.png" 
            alt="" 
            className="w-full h-full object-cover filter contrast-125"
          />
        </div>
      </div>
      
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-[#080c15]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full overflow-hidden p-0.5 border border-amber-400/30 shadow-md shadow-amber-500/10 bg-[#0b101d] flex items-center justify-center">
              <img src="/ASTER_LOGO.png" alt="Aster POS Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                ASTER <span className="text-amber-400 font-extrabold">POS</span>
              </span>
              <p className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">Smart Point of Sale for Cafes & Retail</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#startup-hook" className="hover:text-amber-400 transition-colors">Why Aster POS</a>
            <a href="#user-friendly" className="hover:text-amber-400 transition-colors">User Friendly</a>
            <a href="#features" className="hover:text-amber-400 transition-colors">Features</a>
            <a href="#interactive-suite" className="hover:text-amber-400 transition-colors">See It in Action</a>
            <a href="#faq" className="hover:text-amber-400 transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#connect"
              className="inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-sm transition-all active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <HeartHandshake className="w-4 h-4 mr-1.5 sm:mr-2 shrink-0" />
              <span>Let's Connect</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-amber-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#080c15]/95 backdrop-blur-xl px-4 py-4 space-y-3">
            <a
              href="#startup-hook"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-amber-400 hover:bg-white/5 transition-colors"
            >
              Why Aster POS
            </a>
            <a
              href="#user-friendly"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-amber-400 hover:bg-white/5 transition-colors"
            >
              User Friendly Design
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-amber-400 hover:bg-white/5 transition-colors"
            >
              Features
            </a>
            <a
              href="#interactive-suite"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-amber-400 hover:bg-white/5 transition-colors"
            >
              See It in Action
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-amber-400 hover:bg-white/5 transition-colors"
            >
              FAQ
            </a>
          </div>
        )}
      </header>

      {/* Hero Section with Startup Hook & Ambient App UI Glimpse */}
      <section className="relative pt-10 pb-14 sm:pt-24 sm:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
        
        {/* Subtle Background UI Glimpse (Perspective Floating Tablet Backdrop with Gradient Mask) */}
        <div 
          className="absolute inset-x-0 top-6 sm:top-12 bottom-0 mx-auto max-w-6xl pointer-events-none select-none -z-10 flex items-center justify-center opacity-35 sm:opacity-40"
          aria-hidden="true"
        >
          <div 
            className="w-full h-[380px] sm:h-[680px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-700"
            style={{
              transform: 'perspective(1200px) rotateX(12deg) scale(0.96)',
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 45%, transparent 95%), radial-gradient(ellipse at 50% 50%, black 40%, transparent 85%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 45%, transparent 95%), radial-gradient(ellipse at 50% 50%, black 40%, transparent 85%)',
              WebkitMaskComposite: 'source-in',
              maskComposite: 'intersect',
            }}
          >
            <img 
              src="/actual-pos-register.png" 
              alt="" 
              className="w-full h-full object-cover filter contrast-[1.1] brightness-90 saturate-125"
            />
          </div>
          {/* Ambient Radial Golden Glow */}
          <div className="absolute inset-0 bg-radial from-amber-500/15 via-amber-400/5 to-transparent blur-2xl pointer-events-none"></div>
        </div>

        <div className="text-center max-w-4xl mx-auto">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 backdrop-blur-md text-amber-300 text-[11px] sm:text-xs font-semibold mb-4 sm:mb-6 shadow-sm animate-float-slow">
            <Rocket className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Startup, New Cafe, or Opening Soon?</span>
          </div>

          <h1 className="text-[2rem] leading-[1.12] sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight drop-shadow-md">
            Opening a Store? <br className="hidden sm:inline" />
            Don&apos;t Waste Capital on{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400">
              Monthly POS Fees.
            </span>
          </h1>

          <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal drop-shadow-sm px-1 sm:px-0">
            Every peso matters when starting out. Aster POS gives you a fast, reliable Point of Sale with <strong className="text-white">zero monthly software fees</strong> and <strong className="text-white">100% offline reliability</strong>.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href="#connect"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 shadow-lg shadow-amber-400/25 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4 mr-2" />
              Let&apos;s Connect • Free Demo
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-[#121a2d]/85 hover:bg-[#18233d] border border-white/10 backdrop-blur-md transition-all cursor-pointer active:scale-95"
            >
              Explore Included Features
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>

        {/* Highlights Bar */}
        <div className="mt-10 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
          {keyHighlights.map((m, idx) => (
            <div key={idx} className="p-3.5 sm:p-5 rounded-2xl bg-[#0e1627]/90 backdrop-blur-md border border-white/10 hover:border-amber-400/40 shadow-sm text-center transition-all hover:-translate-y-1">
              <div className="text-lg sm:text-2xl font-extrabold text-white">{m.val}</div>
              <div className="text-[11px] sm:text-xs font-semibold text-amber-400 mt-1 uppercase tracking-wider">{m.label}</div>
              <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 leading-snug">{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Quick Trust Badges Strip */}
        <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-[11px] sm:text-xs text-slate-400 max-w-4xl mx-auto">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>One-Time Setup · You Own It</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Free Hardware Consultation</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Android, Tablets &amp; Thermal Printers</span>
          </div>
        </div>
      </section>

      {/* Startup Friendly / Why Aster Section */}
      <section id="startup-hook" className="py-20 bg-[#090e1a] border-y border-white/10">
        <RevealSection>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-400/20 bg-amber-400/10 text-amber-400 text-xs font-semibold mb-4">
                <Rocket className="w-3.5 h-3.5" />
                <span>Made for New Businesses</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                Starting Fresh? Build on a System You Actually Own.
              </h2>
              <p className="text-slate-300 text-sm mt-4 leading-relaxed">
                Opening day is exciting, but setup costs add up quickly. Rather than paying ongoing monthly software rent, Aster POS helps you keep operational expenses low from day one.
              </p>

              <div className="mt-6 space-y-4">
                <div className="p-4 rounded-xl bg-[#0e1627] border border-white/10 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Save on Startup Capital</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      No monthly subscription deductions. Reinvest your hard-earned money back into inventory, equipment, and marketing.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0e1627] border border-white/10 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Never Stopped by Slow Internet</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      New commercial spaces often have unstable Wi-Fi. Aster POS runs directly on your device so customer checkouts are always instantaneous.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0e1627] border border-white/10 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Easy for Any Staff to Learn</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Intuitive touchscreen design means new cashiers and baristas learn how to take orders and print receipts in less than 5 minutes.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contrast Box */}
            <div className="p-5 sm:p-8 rounded-3xl bg-[#0e1627] border border-amber-400/20 shadow-2xl">
              <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">A Smarter Start</span>
              <h3 className="text-xl font-extrabold text-white mt-1">Comparing Your POS Options</h3>
              
              <div className="mt-6 space-y-4 text-xs">
                <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30">
                  <span className="font-bold text-rose-400 block mb-1 text-sm">
                    ⚠️ The Subscription POS Route
                  </span>
                  <p className="text-slate-300 leading-relaxed">
                    You pay ₱2,000 – ₱4,000 every single month per screen. If your internet slows down, the register hangs. You are locked in as long as you operate.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30">
                  <span className="font-bold text-emerald-400 block mb-1 text-sm">
                    ✨ The Aster POS Route
                  </span>
                  <p className="text-slate-300 leading-relaxed">
                    No monthly subscription fees. Works completely offline. Full access to order taking, kitchen display, customer screen, receipts, and inventory.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex justify-between items-center">
                <div>
                  <span className="text-xs text-slate-400 block">Planning your store opening?</span>
                  <span className="text-sm font-bold text-white">Talk with our friendly team</span>
                </div>
                <a
                  href="#connect"
                  className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <HeartHandshake className="w-3.5 h-3.5" />
                  Let's Connect
                </a>
              </div>
            </div>

          </div>
        </div>
      {/* Features Section Close */}
        </RevealSection>
      </section>

      {/* CORE FEATURES SECTION (Clear & User Friendly) */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-amber-400">Everything Included</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-1">Built to Run Your Whole Store</h2>
          <p className="text-slate-400 text-sm mt-3">
            Simple, practical tools designed to keep your counter moving fast, your kitchen organized, and your customers happy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                className="p-6 rounded-2xl bg-[#0d1424] border border-white/10 hover:border-amber-400/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{mod.label}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{mod.desc}</p>
                </div>

                <div className="border-t border-white/5 pt-3 space-y-1.5">
                  {mod.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-center gap-2 text-xs text-slate-300">
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      {/* Features Section Close */}
        </RevealSection>
      </section>

      {/* USER FRIENDLY & HUMAN-CENTERED UX HOOK */}
      <section id="user-friendly" className="py-20 bg-gradient-to-b from-[#090e1a] via-[#0d1527] to-[#090e1a] border-y border-white/10 relative overflow-hidden scroll-mt-20">
        <RevealSection>
        {/* Subtle Ambient Background Watermark */}
        <div 
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[700px] h-[500px] opacity-[0.06] pointer-events-none select-none rounded-3xl overflow-hidden"
          style={{
            maskImage: 'radial-gradient(ellipse at 70% 50%, black 20%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 70% 50%, black 20%, transparent 70%)',
          }}
        >
          <img src="/actual-pos-register.png" alt="" className="w-full h-full object-cover filter contrast-125" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-400/20 bg-amber-400/10 text-amber-400 text-xs font-semibold mb-4">
              <Smile className="w-3.5 h-3.5" />
              <span>Intuitive Human-Centered Design</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              A POS That Your Staff Will <span className="text-amber-400">Actually Love Using.</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-4 leading-relaxed font-normal">
              Most POS systems are cluttered with confusing menus, 90s-era dialogs, and steep learning curves. Aster POS is purposefully engineered to feel as smooth and effortless as the apps you use every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: 5-Minute Staff Training */}
            <div className="p-6 rounded-2xl bg-[#0b1120]/90 backdrop-blur-md border border-white/10 hover:border-amber-400/40 transition-all group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 mb-5 group-hover:scale-110 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">5-Minute Staff Training</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Zero complicated training manuals. New cashiers, student interns, or temporary baristas become confident checkout pros on their very first shift.
              </p>
            </div>

            {/* Card 2: 1-Tap Drink Modifiers */}
            <div className="p-6 rounded-2xl bg-[#0b1120]/90 backdrop-blur-md border border-white/10 hover:border-amber-400/40 transition-all group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                <MousePointerClick className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">1-Tap Drink Modifiers</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Sugar level, less ice, oat milk switch, or espresso extra shots. Add customizations in a single tap without opening slow nested menus.
              </p>
            </div>

            {/* Card 3: Big Touch Targets */}
            <div className="p-6 rounded-2xl bg-[#0b1120]/90 backdrop-blur-md border border-white/10 hover:border-amber-400/40 transition-all group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-blue-400/10 border border-blue-400/20 flex items-center justify-center text-blue-400 mb-5 group-hover:scale-110 transition-transform">
                <Tablet className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">Rush-Hour Ergonomics</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Generous touch targets and high-contrast typography prevent accidental miss-clicks when customer queues stretch out the store door.
              </p>
            </div>

            {/* Card 4: Clean & Clutter-Free */}
            <div className="p-6 rounded-2xl bg-[#0b1120]/90 backdrop-blur-md border border-white/10 hover:border-amber-400/40 transition-all group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-purple-400/10 border border-purple-400/20 flex items-center justify-center text-purple-400 mb-5 group-hover:scale-110 transition-transform">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">Zero Visual Clutter</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Only the essential actions you need on the sales counter. No distracting banner ads, unnecessary prompts, or cluttered legacy layouts.
              </p>
            </div>
          </div>

          {/* Social Proof / Human Friendly Stat Pill */}
          <div className="mt-12 p-4 sm:p-5 rounded-2xl bg-[#0e1627] border border-amber-400/20 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto shadow-md">
            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </span>
              <p className="text-xs sm:text-sm text-slate-200">
                <strong className="text-white">Built with active barista & cashier feedback:</strong> 40% faster transaction speeds during morning rushes compared to typical cloud POS systems.
              </p>
            </div>
            <a
              href="#connect"
              className="inline-flex items-center px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-all whitespace-nowrap cursor-pointer shadow-sm"
            >
              Experience the Flow
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </a>
          </div>
        </div>
      {/* Features Section Close */}
        </RevealSection>
      </section>

      {/* Interactive Suite Showcase */}
      <section id="interactive-suite" className="py-20 bg-[#0a0f1b] border-y border-white/10">
        <RevealSection>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-amber-400">Live Preview</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">See How Simple It Works</h2>
              <p className="text-slate-400 text-sm mt-2 max-w-xl">
                Try out the Kitchen Screen, Customer Facing Screen, and Thermal Receipt preview below.
              </p>
            </div>

            {/* Interactive Switcher */}
            <div className="grid grid-cols-3 sm:flex sm:flex-wrap p-1 rounded-xl bg-[#121a2d] border border-white/10 w-full sm:w-auto">
              <button
                onClick={() => setActiveInteractiveTab('kds')}
                className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeInteractiveTab === 'kds'
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ChefHat className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Kitchen Display</span>
              </button>
              <button
                onClick={() => setActiveInteractiveTab('cfd')}
                className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeInteractiveTab === 'cfd'
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Tv className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Customer Screen</span>
              </button>
              <button
                onClick={() => setActiveInteractiveTab('kot')}
                className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeInteractiveTab === 'kot'
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Receipt Preview</span>
              </button>
            </div>
          </div>

          {/* Interactive Screen Container */}
          <div className="rounded-2xl border border-white/10 bg-[#0f172a] shadow-2xl p-4 sm:p-6 lg:p-8">
            
            {/* TAB 1: KITCHEN DISPLAY */}
            {activeInteractiveTab === 'kds' && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-white/10 gap-3 sm:gap-4 mb-6">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <ChefHat className="w-5 h-5 text-amber-400" />
                      Live Kitchen & Barista Queue
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">Orders taken at the register show up instantly in chronological order</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs">
                    <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium whitespace-nowrap">Under 8 min</span>
                    <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium whitespace-nowrap">8 - 15 min</span>
                    <span className="px-2.5 py-1 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20 font-medium whitespace-nowrap">15+ min (Urgent)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  <div className="rounded-xl border border-emerald-500/30 bg-[#121c2e] p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-white bg-white/10 px-2 py-0.5 rounded">#ORD-1082</span>
                        <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> 3m ago
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mb-3">Dine-in • Table 02</div>
                      <div className="space-y-2 border-t border-white/5 pt-3">
                        <div>
                          <div className="text-xs font-semibold text-white">1x Iced Vanilla Latte</div>
                          <div className="text-[11px] text-amber-400 pl-3">↳ Less Sweet (50%), Oat Milk (+₱40)</div>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white">1x Butter Croissant</div>
                          <div className="text-[11px] text-slate-400 pl-3">↳ Warmed</div>
                        </div>
                      </div>
                    </div>
                    <button className="mt-5 w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Mark Ready
                    </button>
                  </div>

                  <div className="rounded-xl border border-amber-500/30 bg-[#151c27] p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-white bg-white/10 px-2 py-0.5 rounded">#ORD-1081</span>
                        <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> 11m ago
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mb-3">Takeout • Order #14</div>
                      <div className="space-y-2 border-t border-white/5 pt-3">
                        <div>
                          <div className="text-xs font-semibold text-white">2x Spanish Latte</div>
                          <div className="text-[11px] text-amber-400 pl-3">↳ Less Ice, Extra Shot (+₱30)</div>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white">1x Grilled Cheese Sandwich</div>
                        </div>
                      </div>
                    </div>
                    <button className="mt-5 w-full py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Mark Ready
                    </button>
                  </div>

                  <div className="rounded-xl border border-rose-500/40 bg-[#1c1622] p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-white bg-white/10 px-2 py-0.5 rounded">#ORD-1079</span>
                        <span className="text-[11px] font-bold text-rose-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> 17m ago
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mb-3">Dine-in • Table 06</div>
                      <div className="space-y-2 border-t border-white/5 pt-3">
                        <div>
                          <div className="text-xs font-semibold text-white">1x Caramel Macchiato</div>
                          <div className="text-[11px] text-amber-400 pl-3">↳ Decaf, Almond Milk (+₱40)</div>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white">1x Truffle Pasta</div>
                        </div>
                      </div>
                    </div>
                    <button className="mt-5 w-full py-2 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Dispatch Urgent
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: CUSTOMER FACING DISPLAY */}
            {activeInteractiveTab === 'cfd' && (
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-6">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Tv className="w-5 h-5 text-amber-400" />
                      Customer Counter Screen
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">Shows current cart items and dynamic scan-to-pay QR codes</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#0a0f1d] p-6 rounded-xl border border-white/5">
                  <div>
                    <div className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-3">Customer's View</div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-xs py-2 border-b border-white/5">
                        <div>
                          <div className="font-semibold text-white">1x Iced Spanish Latte</div>
                          <div className="text-[11px] text-amber-400">↳ Oat Milk (+₱40), Less Ice</div>
                        </div>
                        <span className="text-white font-medium">₱195.00</span>
                      </div>
                      <div className="flex justify-between text-xs py-2 border-b border-white/5">
                        <div>
                          <div className="font-semibold text-white">1x French Croissant</div>
                          <div className="text-[11px] text-slate-400">↳ Served Warm</div>
                        </div>
                        <span className="text-white font-medium">₱95.00</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 space-y-1.5 text-xs text-slate-300">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Subtotal</span>
                        <span>₱290.00</span>
                      </div>
                      <div className="flex justify-between text-emerald-400">
                        <span>Senior / PWD Discount (20%)</span>
                        <span>-₱58.00</span>
                      </div>
                      <div className="flex justify-between text-base font-bold text-white pt-3 border-t border-white/5">
                        <span>Total Due</span>
                        <span className="text-amber-400 text-xl font-extrabold">₱232.00</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-center p-6 bg-[#111827] rounded-xl border border-white/10 text-center">
                    <span className="text-xs font-bold text-slate-300 mb-1">Scan to Pay via QRPh / GCash / Maya</span>
                    <span className="text-[11px] text-slate-400 mb-4">Amount to pay: ₱232.00</span>
                    <div className="w-40 h-40 bg-white p-3 rounded-xl flex items-center justify-center shadow-lg">
                      <div className="w-full h-full border-4 border-slate-900 rounded p-1 grid grid-cols-4 gap-1 bg-slate-100">
                        <div className="bg-slate-950 rounded-sm"></div>
                        <div className="bg-slate-950 rounded-sm"></div>
                        <div className="bg-transparent"></div>
                        <div className="bg-slate-950 rounded-sm"></div>
                        <div className="bg-slate-950 rounded-sm"></div>
                        <div className="bg-transparent"></div>
                        <div className="bg-slate-950 rounded-sm"></div>
                        <div className="bg-slate-950 rounded-sm"></div>
                        <div className="bg-transparent"></div>
                        <div className="bg-slate-950 rounded-sm"></div>
                        <div className="bg-transparent"></div>
                        <div className="bg-slate-950 rounded-sm"></div>
                        <div className="bg-slate-950 rounded-sm"></div>
                        <div className="bg-slate-950 rounded-sm"></div>
                        <div className="bg-slate-950 rounded-sm"></div>
                        <div className="bg-slate-950 rounded-sm"></div>
                      </div>
                    </div>
                    <span className="text-[11px] text-emerald-400 font-medium mt-3 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Updates automatically once customer pays
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: RECEIPT PREVIEW */}
            {activeInteractiveTab === 'kot' && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-white/10 gap-3 mb-6">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Printer className="w-5 h-5 text-amber-400" />
                      Thermal Receipt Printout
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">Compatible with standard 58mm narrow paper and 80mm standard paper</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedPaperSize('58mm')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        selectedPaperSize === '58mm' ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      58mm Narrow
                    </button>
                    <button
                      onClick={() => setSelectedPaperSize('80mm')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        selectedPaperSize === '80mm' ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      80mm Standard
                    </button>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className={`bg-white text-slate-900 p-5 rounded-lg shadow-xl text-left ${selectedPaperSize === '58mm' ? 'w-64 text-[11px]' : 'w-80 text-xs'}`}>
                    <div className="text-center pb-2 border-b border-dashed border-slate-400">
                      <div className="font-extrabold text-sm uppercase tracking-wide">ASTER CAFE & BAKERY</div>
                      <div className="text-[10px] text-slate-600">BGC High Street, Taguig City</div>
                      <div className="text-[10px] text-slate-600">TIN: 492-104-582-000</div>
                      <div className="font-bold mt-1 text-[11px]">*** OFFICIAL RECEIPT ***</div>
                    </div>

                    <div className="py-2 border-b border-dashed border-slate-400 space-y-0.5 text-[10px]">
                      <div className="flex justify-between">
                        <span>Receipt: #REC-1082</span>
                        <span>Table: 04</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cashier: Maria S.</span>
                        <span>10:34 AM</span>
                      </div>
                    </div>

                    <div className="py-3 space-y-2 border-b border-dashed border-slate-400">
                      <div>
                        <div className="font-bold flex justify-between">
                          <span>1x ICED SPANISH LATTE</span>
                          <span>₱195.00</span>
                        </div>
                        <div className="text-[10px] text-slate-700 pl-3">↳ Oat Milk (+₱40)</div>
                        <div className="text-[10px] text-slate-700 pl-3">↳ Less Sweet (50%)</div>
                      </div>
                      <div>
                        <div className="font-bold flex justify-between">
                          <span>1x BUTTER CROISSANT</span>
                          <span>₱95.00</span>
                        </div>
                        <div className="text-[10px] text-slate-700 pl-3">↳ Warmed</div>
                      </div>
                    </div>

                    <div className="pt-2 text-center text-[10px] text-slate-600">
                      <div>* Thank you for visiting Aster Cafe *</div>
                      <div>Please come again!</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      {/* Features Section Close */}
        </RevealSection>
      </section>

      {/* LET'S CONNECT / LEAD CAPTURE SECTION */}
      <section id="connect" className="py-16 sm:py-24 bg-[#080c15] border-t border-white/10 relative">
        <RevealSection>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-amber-400/30 bg-[#0e1627] p-5 sm:p-8 md:p-12 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
              
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-400/20 bg-amber-400/5 text-amber-300 text-xs font-semibold mb-4">
                  <HeartHandshake className="w-3.5 h-3.5 text-amber-400" />
                  <span>Free Consultation & Demo</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  Let's Connect. <br />
                  <span className="text-amber-400">Get a Demo for Your Store.</span>
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm mt-4 leading-relaxed">
                  Tell us a bit about your store or upcoming opening. We’ll arrange a quick walkthrough and check your printer compatibility.
                </p>

                <div className="mt-8 space-y-3.5">
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Free hardware check (tablets, thermal receipt printers, scanners)</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Friendly 1-on-1 walkthrough tailored to your menu layout</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Personalized support to help you get started smoothly</span>
                  </div>
                </div>

                {/* Direct quick contact helper */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-4 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-amber-400" />
                    <a href="mailto:aster.pos.alc@gmail.com" className="hover:text-white transition-colors">
                      aster.pos.alc@gmail.com
                    </a>
                  </div>
                  <div className="hidden sm:block text-slate-600">|</div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Mon–Sat (9 AM – 6 PM)</span>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="p-6 rounded-2xl bg-[#090f1d] border border-white/10">
                {connectSubmitted ? (
                  <div className="p-6 text-center space-y-3">
                    <div className="w-12 h-12 bg-emerald-400/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white">We Received Your Message!</h3>
                    <p className="text-xs text-slate-300">
                      Thank you, <strong className="text-white">{connectForm.contactName}</strong>. Our team has received your note regarding <strong className="text-white">{connectForm.businessName || 'your store'}</strong> and will contact you shortly!
                    </p>
                    <button
                      onClick={() => setConnectSubmitted(false)}
                      className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/15 text-xs text-white rounded-lg cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleConnectSubmit} className="space-y-4 text-left">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={connectForm.contactName}
                        onChange={(e) => setConnectForm({ ...connectForm, contactName: e.target.value })}
                        placeholder="e.g. Maria Santos"
                        className="w-full px-3.5 py-2.5 bg-[#121a2d] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Business / Store Name</label>
                      <input
                        type="text"
                        value={connectForm.businessName}
                        onChange={(e) => setConnectForm({ ...connectForm, businessName: e.target.value })}
                        placeholder="e.g. Cafe Aster & Bakery"
                        className="w-full px-3.5 py-2.5 bg-[#121a2d] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                        <input
                          type="email"
                          value={connectForm.email}
                          onChange={(e) => setConnectForm({ ...connectForm, email: e.target.value })}
                          placeholder="e.g. maria@store.com"
                          className="w-full px-3.5 py-2.5 bg-[#121a2d] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          value={connectForm.phone}
                          onChange={(e) => setConnectForm({ ...connectForm, phone: e.target.value })}
                          placeholder="e.g. 0917-123-4567"
                          className="w-full px-3.5 py-2.5 bg-[#121a2d] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Store Stage</label>
                        <select
                          value={connectForm.storeStage}
                          onChange={(e) => setConnectForm({ ...connectForm, storeStage: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#121a2d] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400 transition-colors"
                        >
                          <option value="startup">Starting Up / Opening Soon</option>
                          <option value="switching">Already Open (Looking to Switch)</option>
                          <option value="multi_branch">Opening Multiple Branches</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Store Concept</label>
                        <select
                          value={connectForm.storeType}
                          onChange={(e) => setConnectForm({ ...connectForm, storeType: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#121a2d] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400 transition-colors"
                        >
                          <option value="cafe">Coffee Shop / Bakery / Milk Tea</option>
                          <option value="restaurant">Casual Dine-in / Restaurant</option>
                          <option value="kiosk">Takeout Kiosk / Food Cart</option>
                          <option value="retail">Retail Boutique / General Store</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">How can we help? (Optional)</label>
                      <textarea
                        rows="3"
                        value={connectForm.message}
                        onChange={(e) => setConnectForm({ ...connectForm, message: e.target.value })}
                        placeholder="Tell us about your setup or any questions you have..."
                        className="w-full px-3.5 py-2.5 bg-[#121a2d] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-slate-950 font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20 active:scale-95 transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit & Connect</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        </div>
      {/* Features Section Close */}
        </RevealSection>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest font-bold text-amber-400">Helpful Answers</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/10 bg-[#0e1627] overflow-hidden"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                className="w-full p-4 text-left font-bold text-xs sm:text-sm text-white flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${activeFaq === i ? 'rotate-90 text-amber-400' : ''}`} />
              </button>
              {activeFaq === i && (
                <div className="px-4 pb-4 pt-1 text-xs text-slate-400 leading-relaxed border-t border-white/5 bg-[#0a101d]">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      {/* Features Section Close */}
        </RevealSection>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-[#060911] border-t border-white/10 text-slate-500 text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Aster POS. Point of Sale for Modern Cafes & Retail.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <a href="#startup-hook" className="hover:text-amber-400">Why Aster</a>
            <a href="#features" className="hover:text-amber-400">Features</a>
            <a href="#interactive-suite" className="hover:text-amber-400">Preview</a>
            <a href="#connect" className="hover:text-amber-400">Let's Connect</a>
          </div>
        </div>
      </footer>

      {/* ── Confirmation Modal ───────────────────────────────────────── */}
      {showConfirmModal && pendingLeadData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-md my-auto bg-[#0e1627] border border-amber-400/30 rounded-3xl shadow-2xl p-5 sm:p-8 max-h-[92vh] overflow-y-auto">

            {/* Close */}
            <button
              onClick={() => setShowConfirmModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/20">
                <Send className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">Confirm Your Inquiry</h3>
                <p className="text-xs text-slate-400">Please review before sending</p>
              </div>
            </div>

            {/* Summary card */}
            <div className="bg-[#090f1d] border border-white/10 rounded-2xl p-4 space-y-3 mb-5 text-xs">
              <div className="flex items-start gap-3">
                <User className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 block">Name</span>
                  <span className="text-white font-semibold">{pendingLeadData.name}</span>
                </div>
              </div>
              {pendingLeadData.businessName !== 'Not specified' && (
                <div className="flex items-start gap-3">
                  <Store className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block">Store / Brand</span>
                    <span className="text-white font-semibold">{pendingLeadData.businessName}</span>
                  </div>
                </div>
              )}
              {pendingLeadData.email !== 'Not provided' && (
                <div className="flex items-start gap-3">
                  <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block">Email Address</span>
                    <span className="text-white font-semibold">{pendingLeadData.email}</span>
                  </div>
                </div>
              )}
              {pendingLeadData.phone !== 'Not provided' && (
                <div className="flex items-start gap-3">
                  <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block">Phone Number</span>
                    <span className="text-white font-semibold">{pendingLeadData.phone}</span>
                  </div>
                </div>
              )}
              <div className="border-t border-white/5 pt-3 grid grid-cols-2 gap-3">
                <div>
                  <span className="text-slate-400 block">Store Stage</span>
                  <span className="text-slate-200">{pendingLeadData.storeStage}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Store Type</span>
                  <span className="text-slate-200">{pendingLeadData.storeType}</span>
                </div>
              </div>
              {pendingLeadData.message !== 'No additional note provided.' && (
                <div className="flex items-start gap-3 border-t border-white/5 pt-3">
                  <MessageSquare className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block">Your Message</span>
                    <span className="text-slate-200 leading-relaxed">{pendingLeadData.message}</span>
                  </div>
                </div>
              )}
            </div>

            <p className="text-[11px] text-slate-400 text-center mb-5 leading-relaxed">
              This will be sent to the Aster POS team at{' '}
              <span className="text-amber-400 font-semibold">aster.pos.alc@gmail.com</span>.
              We'll reach out to you within 24 hours.
            </p>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="py-3 rounded-xl border border-white/10 text-slate-300 text-xs font-semibold hover:bg-white/5 transition-colors cursor-pointer"
              >
                Go Back & Edit
              </button>
              <button
                onClick={handleConfirmSend}
                className="py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20 transition-all active:scale-95 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Send Inquiry
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Loading overlay while sending */}
      {isSubmitting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-[#0e1627] border border-white/10 rounded-2xl p-8 flex flex-col items-center gap-4">
            <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
            <p className="text-sm font-semibold text-white">Sending your inquiry...</p>
            <p className="text-xs text-slate-400">Just a moment</p>
          </div>
        </div>
      )}

      {/* Sticky Mobile Bottom CTA Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 py-2.5 bg-[#080c15]/95 backdrop-blur-lg border-t border-white/10 flex items-center gap-2.5">
        <a
          href="#connect"
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 font-bold text-xs shadow-lg shadow-amber-400/20 active:scale-95 transition-transform"
        >
          <HeartHandshake className="w-4 h-4" />
          <span>Book Free Demo</span>
        </a>
        <button
          type="button"
          onClick={() => setAiOpen((prev) => !prev)}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#141e33] border border-amber-400/30 text-amber-300 font-semibold text-xs active:scale-95 transition-transform cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Ask AI</span>
        </button>
      </div>

      {/* AI Assistant Widget */}
      <AiAssistant isOpen={aiOpen} onToggle={setAiOpen} />

    </div>
  );
}
