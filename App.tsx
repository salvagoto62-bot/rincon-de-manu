import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, Instagram, Facebook, Twitter, Star, 
  MessageSquare, Send, Loader2
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { SERVICES, MENU_ITEMS, TESTIMONIALS, getIconComponent } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('Tapas');
  const [scrolled, setScrolled] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isChatOpen]);

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userText = chatMessage;
    setChatHistory(prev => [...prev, { role: 'user', text: userText }]);
    setChatMessage('');
    setIsTyping(true);

    try {
      const apiKey = (window as any).process?.env?.API_KEY || "";
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userText,
        config: {
          systemInstruction: `Eres Manu, dueño de 'El Rincón de Manu' en Sevilla 41020. Responde con acento sevillano amable ('miarma', 'quillo'). Conoces tu carta (jamón, salmorejo, carrillada) y tus servicios digitales. Responde corto y simpático.`,
        }
      });
      setChatHistory(prev => [...prev, { role: 'ai', text: response.text || '¡Vente al bar y charlamos, miarma!' }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'ai', text: 'Perdona miarma, me falla el wifi del bar.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const categories = ['Tapas', 'Desayunos', 'Cervezas', 'Platos Caseros'];

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-xl py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-serif font-black">
            <span className={scrolled ? 'text-andaluz-olive' : 'text-white'}>EL RINCÓN DE <span className="text-andaluz-terracotta">MANU</span></span>
          </div>
          <div className="hidden md:flex space-x-8 text-[10px] font-bold tracking-widest uppercase">
            {['Inicio', 'Servicios', 'Carta', 'Contacto'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className={`hover:text-andaluz-terracotta transition-colors ${scrolled ? 'text-andaluz-dark' : 'text-white'}`}>{item}</a>
            ))}
          </div>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="text-andaluz-dark" /> : <Menu className={scrolled ? 'text-andaluz-dark' : 'text-white'} />}
          </button>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white p-6 absolute top-full left-0 w-full shadow-2xl flex flex-col space-y-4 animate-fade-in-up">
            {['Inicio', 'Servicios', 'Carta', 'Contacto'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-andaluz-dark font-bold text-xs uppercase tracking-widest">{item}</a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="inicio" className="relative h-screen flex items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center">
          <div className="hero-gradient absolute inset-0"></div>
        </div>
        <div className="relative z-10 animate-fade-in-up">
          <span className="text-andaluz-gold font-bold tracking-[0.4em] uppercase text-xs mb-6 block">Sevilla 41020</span>
          <h1 className="text-6xl md:text-9xl font-serif text-white mb-6 leading-tight">Tradición <br/>& <span className="text-andaluz-terracotta italic">Código</span></h1>
          <p className="text-lg text-andaluz-cream mb-12 max-w-xl mx-auto font-light leading-relaxed">"Sabor auténtico y soluciones digitales punteras servidas con arte."</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#carta" className="bg-andaluz-terracotta text-white px-10 py-4 rounded-full font-bold shadow-2xl hover:bg-andaluz-olive transition-all transform hover:scale-105">Ver Carta</a>
            <a href="#servicios" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold hover:bg-white hover:text-andaluz-dark transition-all">Servicios Web</a>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif text-andaluz-olive mb-6 tracking-tight">Especialistas en <span className="text-andaluz-terracotta italic">Éxito Digital</span></h2>
            <p className="text-gray-400 font-light text-sm tracking-wide">Transformamos negocios locales con 16 soluciones digitales a medida.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <div key={s.id} className="p-10 border border-gray-50 rounded-[2.5rem] bg-andaluz-cream/20 card-hover group">
                <div className="mb-6 transform group-hover:scale-110 transition-transform">
                  {getIconComponent(s.icon)}
                </div>
                <h3 className="text-lg font-bold mb-3 text-andaluz-dark">{s.title}</h3>
                <p className="text-xs text-gray-500 font-light leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Carta */}
      <section id="carta" className="py-24 bg-andaluz-olive text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
            <div className="text-center lg:text-left mx-auto lg:mx-0">
              <h2 className="text-5xl md:text-6xl font-serif mb-4 tracking-tighter">Nuestra <br/><span className="text-andaluz-terracotta italic">Carta</span></h2>
              <p className="text-white/40 font-light tracking-widest uppercase text-[10px]">Lo mejor de Sevilla en tu mesa</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-8 py-3 rounded-full border text-[10px] font-bold uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-andaluz-terracotta border-andaluz-terracotta shadow-xl' : 'border-white/20 hover:bg-white/10'}`}>{cat}</button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {MENU_ITEMS.filter(m => m.category === activeCategory).map((item) => (
              <div key={item.id} className="group bg-white rounded-[3rem] overflow-hidden text-andaluz-dark shadow-2xl transition-all hover:-translate-y-2">
                <div className="h-72 overflow-hidden relative">
                  <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={item.name} />
                  <div className="absolute top-6 right-6 bg-andaluz-terracotta text-white px-5 py-2 rounded-full font-black text-xs shadow-xl">{item.price}</div>
                </div>
                <div className="p-10 flex justify-between items-center border-t border-gray-50">
                  <h4 className="text-2xl font-serif font-bold text-andaluz-olive">{item.name}</h4>
                  <Star className="w-5 h-5 text-andaluz-gold fill-andaluz-gold" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-24 bg-andaluz-cream">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-6xl font-serif text-andaluz-olive mb-12 tracking-tighter">¿Hablamos, <br/><span className="text-andaluz-terracotta italic">miarma?</span></h2>
            <form className="space-y-6 bg-white p-12 rounded-[3.5rem] shadow-xl" onSubmit={e => e.preventDefault()}>
              <input type="text" placeholder="Nombre" className="w-full bg-andaluz-cream/50 px-8 py-5 rounded-2xl outline-none border-none focus:ring-2 focus:ring-andaluz-terracotta transition-all" />
              <input type="email" placeholder="Email" className="w-full bg-andaluz-cream/50 px-8 py-5 rounded-2xl outline-none border-none focus:ring-2 focus:ring-andaluz-terracotta transition-all" />
              <textarea placeholder="¿Qué proyecto o reserva tienes en mente?" rows={4} className="w-full bg-andaluz-cream/50 px-8 py-5 rounded-2xl outline-none border-none focus:ring-2 focus:ring-andaluz-terracotta transition-all"></textarea>
              <button className="w-full bg-andaluz-dark text-white py-6 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-andaluz-terracotta transition-all shadow-xl active:scale-95">Enviar Mensaje</button>
            </form>
          </div>
          <div className="space-y-8">
            <div className="h-80 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white grayscale">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3170.332306354605!2d-5.940954!3d37.38283!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd126ef04a25997d%3A0xc3f60899327690a2!2s41020%20Sevilla!5e0!3m2!1ses!2ses!4v1700000000000" className="w-full h-full border-0"></iframe>
            </div>
            <div className="flex justify-between items-center px-10">
              <div className="flex space-x-6 text-andaluz-olive">
                <Instagram className="hover:text-andaluz-terracotta cursor-pointer" />
                <Facebook className="hover:text-andaluz-terracotta cursor-pointer" />
                <Twitter className="hover:text-andaluz-terracotta cursor-pointer" />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Sevilla 41020 · España</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Chat */}
      <div className="fixed bottom-10 right-10 z-[100]">
        {!isChatOpen ? (
          <button onClick={() => setIsChatOpen(true)} className="bg-andaluz-terracotta text-white p-6 rounded-[2rem] shadow-2xl hover:scale-110 transition-all border-4 border-white animate-pulse">
            <MessageSquare size={28} />
          </button>
        ) : (
          <div className="bg-white w-80 md:w-[380px] h-[550px] rounded-[3rem] shadow-2xl flex flex-col border border-gray-100 overflow-hidden animate-fade-in-up">
            <div className="bg-andaluz-olive p-8 text-white flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-andaluz-terracotta rounded-full flex items-center justify-center font-bold">M</div>
                <div>
                  <h4 className="font-serif text-lg leading-none">Manu AI</h4>
                  <p className="text-[8px] uppercase tracking-widest text-white/40 font-bold">En línea ahora</p>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)}><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-andaluz-cream/20">
              {chatHistory.length === 0 && (
                <div className="bg-white p-6 rounded-[1.5rem] rounded-tl-none shadow-sm text-sm italic text-gray-500 border border-gray-50">
                  "¡Ole ahí! Qué pasa miarma. Soy Manu. ¿Quieres una tapa de jamón o que te monte una web de categoría? ¡Dime lo que quieras quillo!"
                </div>
              )}
              {chatHistory.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-5 rounded-[1.5rem] text-sm leading-relaxed ${m.role === 'user' ? 'bg-andaluz-terracotta text-white rounded-tr-none' : 'bg-white shadow-sm rounded-tl-none text-andaluz-dark'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && <Loader2 className="animate-spin text-andaluz-terracotta mx-auto" size={24} />}
              <div ref={chatEndRef} />
            </div>
            <form onSubmit={handleAskAI} className="p-6 border-t bg-white flex gap-4">
              <input value={chatMessage} onChange={e => setChatMessage(e.target.value)} className="flex-1 bg-andaluz-cream/50 px-6 py-4 rounded-xl text-xs outline-none focus:ring-2 focus:ring-andaluz-terracotta transition-all" placeholder="Escribe al jefe..." />
              <button type="submit" className="bg-andaluz-dark text-white p-4 rounded-xl shadow-lg hover:bg-andaluz-terracotta transition-all"><Send size={18} /></button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;