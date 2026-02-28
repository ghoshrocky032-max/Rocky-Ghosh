/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Users, 
  Map as MapIcon, 
  MessageSquare, 
  History, 
  Play, 
  Volume2, 
  VolumeX,
  ChevronRight,
  Send,
  Gamepad2
} from 'lucide-react';
import { cn } from './lib/utils';
import { CHARACTERS, MAPS, type Character, type GameMap } from './constants';
import { getFFNostalgiaResponse } from './services/gemini';
import Markdown from 'react-markdown';

type Tab = 'home' | 'characters' | 'maps' | 'chat';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isMuted, setIsMuted] = useState(true);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([
    { role: 'ai', content: "Welcome back, survivor! Remember the sound of the plane in 2017? Ask me anything about the old days of Free Fire." }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    
    const userMsg = chatInput;
    setChatInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    const aiResponse = await getFFNostalgiaResponse(userMsg);
    setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
    setIsTyping(false);
  };

  return (
    <div className="flex h-screen bg-ff-dark overflow-hidden">
      {/* Sidebar */}
      <nav className="w-20 md:w-64 border-r border-white/10 flex flex-col items-center md:items-start p-4 gap-8 bg-black/40">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-ff-yellow rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(255,184,0,0.3)]">
            <Gamepad2 className="text-black w-6 h-6" />
          </div>
          <h1 className="hidden md:block font-bold text-xl tracking-tighter ff-gradient-text">FF NOSTALGIA</h1>
        </div>

        <div className="flex flex-col w-full gap-2">
          <NavItem 
            icon={<Home size={20} />} 
            label="Lobby" 
            active={activeTab === 'home'} 
            onClick={() => setActiveTab('home')} 
          />
          <NavItem 
            icon={<Users size={20} />} 
            label="Characters" 
            active={activeTab === 'characters'} 
            onClick={() => setActiveTab('characters')} 
          />
          <NavItem 
            icon={<MapIcon size={20} />} 
            label="Maps" 
            active={activeTab === 'maps'} 
            onClick={() => setActiveTab('maps')} 
          />
          <NavItem 
            icon={<MessageSquare size={20} />} 
            label="Memory Lane" 
            active={activeTab === 'chat'} 
            onClick={() => setActiveTab('chat')} 
          />
        </div>

        <div className="mt-auto w-full">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="flex items-center gap-3 p-3 w-full rounded-lg hover:bg-white/5 transition-colors text-white/60 hover:text-ff-yellow"
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            <span className="hidden md:block text-sm font-medium">{isMuted ? 'Unmute Lobby' : 'Muted'}</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-8 max-w-6xl mx-auto"
            >
              <header className="mb-12 relative h-[400px] rounded-2xl overflow-hidden group">
                <img 
                  src="https://picsum.photos/seed/ff-lobby-old/1200/600" 
                  alt="Old Lobby" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ff-dark via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <span className="bg-ff-yellow text-black px-3 py-1 text-xs font-bold rounded-sm mb-4 inline-block">EST. 2017</span>
                  <h2 className="text-5xl font-black mb-4 tracking-tight">THE GOLDEN ERA</h2>
                  <p className="text-white/70 max-w-lg mb-6 leading-relaxed">
                    Before the collaborations and the complex abilities, there was just a plane, a parachute, and 50 survivors on a tropical island.
                  </p>
                  <button className="ff-button flex items-center gap-2" onClick={() => setActiveTab('chat')}>
                    <Play size={18} fill="currentColor" />
                    Relive Memories
                  </button>
                </div>
              </header>

              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FeatureCard 
                  icon={<History className="text-ff-yellow" />}
                  title="First Elite Pass"
                  description="The Sakura Festival started it all. The most iconic set in FF history."
                />
                <FeatureCard 
                  icon={<Users className="text-ff-yellow" />}
                  title="Original Squad"
                  description="Adam and Eve were the only choices. Skill was the only advantage."
                />
                <FeatureCard 
                  icon={<MapIcon className="text-ff-yellow" />}
                  title="Classic Bermuda"
                  description="The old textures and the simple layout of Peak. Pure nostalgia."
                />
              </section>
            </motion.div>
          )}

          {activeTab === 'characters' && (
            <motion.div 
              key="characters"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8 max-w-6xl mx-auto"
            >
              <h2 className="text-3xl font-bold mb-8 ff-gradient-text">ORIGINAL SURVIVORS</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {CHARACTERS.map((char) => (
                  <CharacterCard key={char.id} character={char} />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'maps' && (
            <motion.div 
              key="maps"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8 max-w-6xl mx-auto"
            >
              <h2 className="text-3xl font-bold mb-8 ff-gradient-text">BATTLEGROUNDS</h2>
              <div className="flex flex-col gap-12">
                {MAPS.map((map) => (
                  <MapSection key={map.id} map={map} />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'chat' && (
            <motion.div 
              key="chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-ff-yellow/20 flex items-center justify-center">
                    <History className="text-ff-yellow" size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold">Memory Lane AI</h3>
                    <p className="text-xs text-white/40">Ask about old updates, events, or skins</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((msg, i) => (
                  <div key={i} className={cn(
                    "flex flex-col max-w-[80%] gap-2",
                    msg.role === 'user' ? "ml-auto items-end" : "items-start"
                  )}>
                    <div className={cn(
                      "p-4 rounded-2xl text-sm leading-relaxed",
                      msg.role === 'user' 
                        ? "bg-ff-yellow text-black font-medium rounded-tr-none" 
                        : "bg-white/5 border border-white/10 rounded-tl-none"
                    )}>
                      {msg.role === 'ai' ? (
                        <div className="markdown-body">
                          <Markdown>{msg.content}</Markdown>
                        </div>
                      ) : msg.content}
                    </div>
                    <span className="text-[10px] text-white/20 uppercase font-bold tracking-widest">
                      {msg.role === 'user' ? 'Survivor' : 'Historian'}
                    </span>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-center gap-2 text-white/40 text-xs italic">
                    <div className="flex gap-1">
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 bg-ff-yellow rounded-full" />
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 bg-ff-yellow rounded-full" />
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 bg-ff-yellow rounded-full" />
                    </div>
                    Recalling the past...
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="p-6 bg-black/40 border-t border-white/10">
                <div className="max-w-4xl mx-auto relative">
                  <input 
                    type="text" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask about the Sakura Elite Pass or old Peak..."
                    className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-14 focus:outline-hidden focus:border-ff-yellow/50 transition-colors"
                  />
                  <button 
                    onClick={handleSendMessage}
                    disabled={!chatInput.trim() || isTyping}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-ff-yellow rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform disabled:opacity-50"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-4 p-3 rounded-lg transition-all group relative",
        active ? "bg-ff-yellow text-black" : "text-white/60 hover:bg-white/5 hover:text-white"
      )}
    >
      {icon}
      <span className="hidden md:block font-bold text-sm uppercase tracking-wide">{label}</span>
      {active && (
        <motion.div 
          layoutId="active-nav"
          className="absolute -left-4 w-1 h-8 bg-ff-yellow rounded-r-full hidden md:block"
        />
      )}
    </button>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="ff-card p-6 flex flex-col gap-4">
      <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-sm text-white/50 leading-relaxed">{description}</p>
    </div>
  );
}

function CharacterCard({ character }: { character: Character }) {
  return (
    <div className="ff-card group cursor-pointer">
      <div className="aspect-[3/4] relative overflow-hidden">
        <img 
          src={character.image} 
          alt={character.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ff-dark via-transparent to-transparent opacity-80" />
        <div className="absolute bottom-4 left-4 right-4">
          <span className="text-[10px] font-bold text-ff-yellow uppercase tracking-widest">{character.role}</span>
          <h4 className="text-xl font-black">{character.name}</h4>
        </div>
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold border border-white/10">
          {character.year}
        </div>
      </div>
      <div className="p-4">
        <p className="text-xs text-white/60 line-clamp-2">{character.description}</p>
      </div>
    </div>
  );
}

function MapSection({ map }: { map: GameMap }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <div className="rounded-2xl overflow-hidden border border-white/10 aspect-video relative group">
        <img 
          src={map.image} 
          alt={map.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
      </div>
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="text-4xl font-black mb-2">{map.name}</h3>
          <p className="text-white/60 leading-relaxed">{map.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {map.keyLocations.map(loc => (
            <span key={loc} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-white/80">
              {loc}
            </span>
          ))}
        </div>
        <button className="flex items-center gap-2 text-ff-yellow font-bold text-sm hover:gap-3 transition-all">
          EXPLORE MAP DETAILS <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
