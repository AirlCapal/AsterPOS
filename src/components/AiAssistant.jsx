import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, ArrowRight, RotateCcw } from 'lucide-react';

const QUICK_PROMPTS = [
  'Zero monthly fees?',
  'Works without internet?',
  'Supported printers?',
  'Book a free demo',
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm **Aster AI**. Ask me anything about Aster POS—pricing, offline mode, thermal printers, or booking a free demo.",
  action: null,
};

function isTagalog(q) {
  return /\b(magkano|presyo|bayad|ano|yon|yun|ito|to|wala|hindi|di|pwede|gumagana|paano|saan|sino|salamat|oo|opo|sige|ge|tingin|walang|resibo|tulong|simula|legit ba|meron|may)\b/.test(
    q
  );
}

function getAssistantReply(query) {
  const q = query.toLowerCase().trim();
  const tl = isTagalog(q);

  if (/^(hi+|hello+|hey+|yo+|sup|kamusta|kumusta|good\s*(morning|afternoon|evening)|hola)\b/.test(q)) {
    return {
      text: tl
        ? "Kamusta! 👋 Ako si **Aster AI**. Nagbabalak ka bang magbukas ng store, cafe, o naghahanap ng bagong POS system?"
        : "Hey there! 👋 I'm **Aster AI**. How's it going? Are you opening a new store, cafe, or looking to switch POS systems?",
      action: null,
    };
  }

  if (/^(thanks|thank you|ty|salamat|maraming salamat|appreciate it)\b/.test(q)) {
    return {
      text: tl
        ? "Walang anuman! 😊 Sabihin mo lang kung may iba ka pang tanong tungkol sa Aster POS, o kung gusto mong mag-book ng free demo."
        : "You're very welcome! 😊 Let me know if you have any other questions about Aster POS, or if you'd like to book a free demo.",
      action: { label: tl ? 'Mag-book ng free demo' : 'Schedule a free demo', href: '#connect' },
    };
  }

  if (/^(neither|none|no|nope|nah|nothing|wala|hindi|di|just browsing|just looking|browsing|tingin lang)\b/.test(q)) {
    return {
      text: tl
        ? "Sige, walang problema! Feel free to look around. Kung may tanong ka tungkol sa presyo, offline mode, o printers, tanong ka lang anytime."
        : "Gotcha, no worries at all! Feel free to look around. If you get curious about pricing, offline mode, or hardware compatibility, just ask anytime.",
      action: null,
    };
  }

  if (/^(ok|okay|k|cool|nice|alright|got it|sounds good|oo|sige|ge|opo|noted)\b/.test(q)) {
    return {
      text: tl
        ? "Ayos! Sabihin mo lang kung may gusto ka pang i-check."
        : "Awesome! Let me know if there's anything else you'd like to check out.",
      action: null,
    };
  }

  if (q.includes('ano yon') || q.includes('ano yun') || q.includes('ano ito') || q.includes('ano to') || q.includes('what is') || q.includes('about aster')) {
    return {
      text: tl
        ? 'Ang **Aster POS** ay isang mabilis at maaasahang Point of Sale system para sa mga cafe, restaurant, at retail stores. **One-time setup** lang siya (walang monthly fees!) at gumagana **100% offline**.'
        : 'Aster POS is a fast, reliable Point of Sale system built for startups, cafes, restaurants, and retail stores—with **zero monthly fees** and **100% offline reliability**.',
      action: { label: tl ? 'Tingnan ang features' : 'Explore features', href: '#features' },
    };
  }

  if (q.includes('magkano') || q.includes('presyo') || q.includes('bayad') || q.includes('fee') || q.includes('price') || q.includes('cost') || q.includes('monthly') || q.includes('subscription') || q.includes('peso')) {
    return {
      text: tl
        ? 'Ang Aster POS ay **one-time setup** lang na may **zero monthly software fees**—sa iyo na mismo ang software. Walang buwanang bayad na nakakabawas sa puhunan ng store mo.'
        : 'Aster POS is a **one-time setup** with **zero monthly software fees**—you own the software outright. No per-terminal subscriptions eating into your startup capital.',
      action: { label: tl ? 'Humingi ng quote' : 'Get a custom quote', href: '#connect' },
    };
  }

  if (q.includes('offline') || q.includes('internet') || q.includes('wifi') || q.includes('walang net') || q.includes('connect')) {
    return {
      text: tl
        ? 'Oo! Gumagana ang Aster POS **100% offline**. Kahit mawalan ng Wi-Fi o internet sa gitna ng rush hour, tuloy-tuloy pa rin ang pag-take ng orders, pag-print ng resibo, at pag-send sa kitchen.'
        : 'Yes! Aster POS runs **100% offline-first**. Even if your store Wi-Fi drops during rush hour, you can keep taking orders, printing receipts, and routing to the kitchen without interruption.',
      action: { label: tl ? 'Tingnan ang offline features' : 'See offline features', href: '#features' },
    };
  }

  if (q.includes('printer') || q.includes('58mm') || q.includes('80mm') || q.includes('hardware') || q.includes('tablet') || q.includes('android') || q.includes('resibo')) {
    return {
      text: tl
        ? 'Gumagana ang Aster POS sa **Android tablets at phones**, at compatible sa **58mm at 80mm thermal printers** (Bluetooth, USB, o LAN), pati barcode scanners at Kitchen Display Systems (KDS).'
        : 'Aster POS works on **Android tablets & phones** and supports both **58mm and 80mm thermal printers** (Bluetooth, USB, or LAN), plus barcode scanners and Kitchen Display Systems (KDS).',
      action: { label: tl ? 'I-preview ang receipt sizes' : 'Preview receipt sizes', href: '#interactive-suite' },
    };
  }

  if (q.includes('kds') || q.includes('kitchen') || q.includes('display') || q.includes('order')) {
    return {
      text: tl
        ? 'Ang built-in **Kitchen Display System (KDS)** namin ay nagse-send ng orders diretso mula sa cashier papunta sa kitchen o barista screen in real time—walang nawawalang paper tickets.'
        : 'Our built-in **Kitchen Display System (KDS)** sends orders straight from the cashier to your kitchen or barista screen in real time—no lost paper tickets.',
      action: { label: tl ? 'Subukan ang interactive KDS' : 'Try interactive KDS', href: '#interactive-suite' },
    };
  }

  if (q.includes('bir') || q.includes('tax') || q.includes('vat') || q.includes('official receipt')) {
    return {
      text: tl
        ? 'Sinusuportahan ng Aster POS ang customizable receipt formatting (58mm/80mm) at sales reporting. Mag-book ng free demo para ma-discuss namin ang exact setup na kailangan ng store mo.'
        : 'Aster POS supports customizable 58mm/80mm receipt formatting and detailed sales reporting. Book a free demo so we can walk through the exact setup your store needs.',
      action: { label: tl ? 'Mag-book ng free demo' : 'Schedule a free demo', href: '#connect' },
    };
  }

  if (q.includes('inventory') || q.includes('stock') || q.includes('report') || q.includes('sales') || q.includes('branch')) {
    return {
      text: tl
        ? 'May built-in **inventory tracking**, **real-time sales reports**, at support para sa single o multiple branches—lahat nasa isang malinis na dashboard.'
        : 'Aster POS includes built-in **inventory tracking**, **real-time sales reports**, and support for single or multiple branches—all in one clean dashboard.',
      action: { label: tl ? 'Tingnan ang features' : 'Explore features', href: '#features' },
    };
  }

  if (q.includes('how') || q.includes('paano') || q.includes('setup') || q.includes('install') || q.includes('start') || q.includes('simula')) {
    return {
      text: tl
        ? 'Madali lang magsimula! Mag-fill out lang ng quick form sa ibaba, tapos tutulungan ka namin sa **free hardware consultation** at mabilis na setup para sa store mo.'
        : "Getting started is super easy! Just fill out the quick form below and we'll help you with a **free hardware consultation** and fast setup for your store.",
      action: { label: tl ? 'Pumunta sa form' : 'Jump to setup form', href: '#connect' },
    };
  }

  if (q.includes('support') || q.includes('help') || q.includes('tulong') || q.includes('warranty') || q.includes('update')) {
    return {
      text: tl
        ? 'May kasamang dedicated onboarding at support ang Aster POS para sigurado kang smooth ang operations ng store mo mula day one.'
        : 'Aster POS comes with dedicated onboarding and support so your store operations run smoothly from day one.',
      action: { label: tl ? 'Makipag-usap sa amin' : 'Talk to our team', href: '#connect' },
    };
  }

  if (q.includes('demo') || q.includes('book') || q.includes('schedule') || q.includes('contact') || q.includes('talk')) {
    return {
      text: tl
        ? 'Tara! I-fill out lang ang quick form sa ibaba at kokontakin ka namin para sa isang free, no-pressure live demo.'
        : "We'd love to show you Aster POS live! Fill out the quick form below and we'll reach out to schedule a free, no-pressure demo.",
      action: { label: tl ? 'Pumunta sa demo form' : 'Jump to demo form', href: '#connect' },
    };
  }

  return {
    text: tl
      ? 'Pwede kitang tulungan diyan! Tanungin mo lang ako tungkol sa **presyo (zero monthly fees)**, **offline mode**, **thermal printers**, **inventory**, o **pag-book ng free demo**.'
      : "I'd be happy to help with that! You can ask me about **zero monthly fees**, **100% offline mode**, **thermal printers**, **inventory**, or **booking a free demo**.",
    action: { label: tl ? 'Mag-book ng free demo' : 'Schedule a free demo', href: '#connect' },
  };
}

function renderFormattedText(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function AiAssistant({ isOpen, onToggle }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = getAssistantReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          text: reply.text,
          action: reply.action,
        },
      ]);
      setIsTyping(false);
    }, 450);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput('');
    setIsTyping(false);
  };

  return (
    <>
      {/* Desktop Floating Launcher (hidden on mobile where sticky bar has Ask AI) */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => onToggle(true)}
          aria-label="Open Aster AI Assistant"
          className="hidden md:flex fixed bottom-6 right-6 z-50 items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 font-bold text-sm shadow-xl shadow-amber-400/25 hover:scale-105 active:scale-95 transition-all cursor-pointer animate-float-slow group"
        >
          <Sparkles className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
          <span>Ask Aster AI</span>
        </button>
      )}

      {/* Mobile Backdrop (tap outside to close) */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px]"
          onClick={() => onToggle(false)}
          aria-hidden="true"
        />
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed inset-x-2.5 bottom-20 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[390px] z-50 flex flex-col max-h-[calc(100dvh-6.5rem)] sm:max-h-[540px] rounded-2xl bg-[#0c1322]/95 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/60 overflow-hidden animate-pop-in">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#10192d] border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-white leading-tight flex items-center gap-1.5">
                  Aster AI
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <div className="text-[11px] text-slate-400">Instant POS &amp; setup assistant</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset chat"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close Aster AI Assistant"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col animate-pop-in ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-amber-400 text-slate-950 font-medium rounded-br-sm'
                      : 'bg-[#152038] text-slate-200 border border-white/10 rounded-bl-sm'
                  }`}
                >
                  {renderFormattedText(msg.text)}
                </div>
                {msg.action && (
                  <a
                    href={msg.action.href}
                    onClick={() => onToggle(false)}
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <span>{msg.action.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <div className="bg-[#152038] border border-white/10 rounded-2xl rounded-bl-sm px-3.5 py-2.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 border-t border-white/5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-white/5 hover:bg-amber-400/15 border border-white/10 hover:border-amber-400/30 text-[11px] text-slate-300 hover:text-amber-300 transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 bg-[#0e1628] border-t border-white/10 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about pricing, offline mode, printers..."
              autoComplete="off"
              enterKeyHint="send"
              className="flex-1 bg-[#152038] text-white placeholder-slate-400 text-base sm:text-sm rounded-xl px-3.5 py-2.5 border border-white/10 focus:outline-none focus:border-amber-400/50"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
