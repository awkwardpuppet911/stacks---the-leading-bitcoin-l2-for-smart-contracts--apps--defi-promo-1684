import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  Layers, 
  Zap, 
  ShieldCheck, 
  Cpu, 
  ChevronRight, 
  Menu, 
  X, 
  ExternalLink, 
  Github, 
  Twitter, 
  Globe,
  ArrowUpRight,
  Code2,
  Database,
  Lock
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ecosystem', href: '#' },
    { name: 'Developers', href: '#' },
    { name: 'sBTC', href: '#' },
    { name: 'Governance', href: '#' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.4)]">
            <Layers className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">STACKS</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
          <button className="px-5 py-2 bg-white text-black font-bold rounded-full hover:bg-indigo-500 hover:text-white transition-all duration-300 transform hover:scale-105">
            Launch App
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-xl font-bold text-gray-300 hover:text-indigo-400">
                  {link.name}
                </a>
              ))}
              <button className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl mt-4">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none" />
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase bg-white/5 border border-white/10 rounded-full text-indigo-400 backdrop-blur-md">
            The Bitcoin Layer for Smart Contracts
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-[0.9] mb-8">
            ACTIVATE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500">
              BITCOIN
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
            Build apps and smart contracts that use Bitcoin as a secure base layer. Stacks extends Bitcoin with programmable power.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group relative px-8 py-4 bg-white text-black font-black rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-2">
                Start Building <ChevronRight size={18} />
              </span>
            </button>
            <button className="px-8 py-4 bg-transparent text-white font-bold border border-white/20 rounded-full hover:bg-white/5 transition-all">
              Explore Ecosystem
            </button>
          </div>
        </motion.div>

        <motion.div 
          style={{ y: y1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 opacity-50"
        >
          {[
            { label: 'Total Value Locked', val: '$1.2B+' },
            { label: 'Wallets Created', val: '850K+' },
            { label: 'Smart Contracts', val: '12K+' },
            { label: 'Bitcoin Secured', val: '21M' },
          ].map((stat, i) => (
            <div key={i} className="text-center p-4 rounded-2xl border border-white/5 bg-white/5">
              <div className="text-2xl font-black text-white">{stat.val}</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="p-8 rounded-3xl bg-neutral-900/50 border border-white/5 hover:border-indigo-500/50 transition-all group relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
      <ArrowUpRight className="text-indigo-400" />
    </div>
    <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="text-indigo-400 w-7 h-7" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{desc}</p>
  </motion.div>
);

const Features = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">WHY BUILD ON STACKS?</h2>
            <p className="text-gray-400 text-lg">Unleash the $1 Trillion Bitcoin economy with the security of the world's most robust blockchain.</p>
          </div>
          <button className="text-indigo-400 font-bold flex items-center gap-2 hover:gap-4 transition-all">
            Read Whitepaper <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={ShieldCheck}
            title="Bitcoin Security"
            desc="Stacks settlements are visible on the Bitcoin blockchain, providing the ultimate layer of finality and security."
          />
          <FeatureCard 
            icon={Code2}
            title="Clarity Smart Contracts"
            desc="A decidable language that allows you to know exactly what a contract will do before it's even executed."
          />
          <FeatureCard 
            icon={Zap}
            title="Fast Transactions"
            desc="Get the best of both worlds: Bitcoin security with 5-second transaction speeds through Nakamoto release."
          />
          <FeatureCard 
            icon={Database}
            title="sBTC Implementation"
            desc="A decentralized 1:1 Bitcoin-backed asset that enables trustless BTC movement into the Stacks L2."
          />
          <FeatureCard 
            icon={Lock}
            title="PoX Consensus"
            desc="Proof-of-Transfer connects two blockchains, using Bitcoin as a resource to secure the Stacks network."
          />
          <FeatureCard 
            icon={Cpu}
            title="Scalable Apps"
            desc="Built for DeFi, NFTs, and DAOs. Scale your vision without compromising on Bitcoin's core principles."
          />
        </div>
      </div>
    </section>
  );
};

const CodeSection = () => {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">
            DEVELOPER <br />FIRST NATIVE
          </h2>
          <div className="space-y-6">
            {[
              "Directly read Bitcoin state in your contracts",
              "Subnet scaling for high-throughput apps",
              "Microblocks for low-latency performance",
              "Industry-leading developer tooling & SDKs"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 text-gray-300">
                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                <span className="text-lg font-medium">{item}</span>
              </div>
            ))}
          </div>
          <button className="mt-10 px-8 py-4 bg-indigo-600 rounded-2xl font-bold text-white hover:bg-indigo-500 transition-all flex items-center gap-3">
            <Github size={20} /> View on GitHub
          </button>
        </div>
        
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-[#0d1117] rounded-3xl border border-white/10 p-1 overflow-hidden">
            <div className="bg-[#161b22] px-6 py-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <span className="text-xs font-mono text-gray-500">contract.clar</span>
            </div>
            <pre className="p-8 text-sm md:text-base font-mono leading-relaxed overflow-x-auto">
              <code className="text-gray-300">
                <span className="text-purple-400">;; Simple Clarity Contract</span><br />
                <span className="text-indigo-400">(define-public</span> (mint-tokens (amount uint))<br />
                &nbsp;&nbsp;<span className="text-indigo-400">(begin</span><br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-gray-500">;; Security check</span><br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-indigo-400">(asserts!</span> (is-eq tx-sender contract-owner) (err u403))<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-indigo-400">(ft-mint?</span> stx-token amount tx-sender)<br />
                &nbsp;&nbsp;<span className="text-indigo-400">)</span><br />
                <span className="text-indigo-400">)</span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="pt-24 pb-12 border-t border-white/10 bg-black">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-16">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
              <Layers className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-black text-white">STACKS</span>
          </div>
          <p className="text-gray-500 max-w-xs mb-8">
            The leading Bitcoin L2 for smart contracts, apps, and DeFi. Activating the Bitcoin economy.
          </p>
          <div className="flex gap-4">
            <Twitter className="text-gray-400 hover:text-white cursor-pointer" />
            <Github className="text-gray-400 hover:text-white cursor-pointer" />
            <Globe className="text-gray-400 hover:text-white cursor-pointer" />
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Protocol</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li className="hover:text-indigo-400 cursor-pointer">Whitepaper</li>
            <li className="hover:text-indigo-400 cursor-pointer">Roadmap</li>
            <li className="hover:text-indigo-400 cursor-pointer">sBTC</li>
            <li className="hover:text-indigo-400 cursor-pointer">Clarity</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Ecosystem</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li className="hover:text-indigo-400 cursor-pointer">Explore Apps</li>
            <li className="hover:text-indigo-400 cursor-pointer">Stacks Wallet</li>
            <li className="hover:text-indigo-400 cursor-pointer">Bitcoin L2s</li>
            <li className="hover:text-indigo-400 cursor-pointer">Grants</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Developers</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li className="hover:text-indigo-400 cursor-pointer">Documentation</li>
            <li className="hover:text-indigo-400 cursor-pointer">Stacking</li>
            <li className="hover:text-indigo-400 cursor-pointer">Explorer</li>
            <li className="hover:text-indigo-400 cursor-pointer">API</li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-600 text-xs">© 2024 Stacks Open Internet Foundation. All rights reserved.</p>
        <div className="flex gap-8 text-xs text-gray-600 font-medium">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
          <span className="hover:text-white cursor-pointer">Cookie Policy</span>
        </div>
      </div>
    </div>
  </footer>
);

export default function StacksPromoPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  if (!mounted) return null;

  return (
    <main className="bg-black text-white selection:bg-indigo-500 selection:text-white antialiased font-sans">
      <Navbar />
      <Hero />
      
      <section className="py-20 bg-gradient-to-b from-black to-neutral-900/20">
        <div className="max-w-7xl mx-auto px-6 overflow-hidden">
          <div className="flex whitespace-nowrap gap-12 opacity-20 hover:opacity-100 transition-opacity">
            {[1, 2, 3].map((set) => (
              <div key={set} className="flex gap-12 animate-scroll items-center">
                <span className="text-5xl font-black">BITCOIN NATIVE</span>
                <span className="text-5xl font-outline-2 text-transparent">L2 SOLUTION</span>
                <span className="text-5xl font-black">SMART CONTRACTS</span>
                <span className="text-5xl font-outline-2 text-transparent">DEFI ON BTC</span>
                <span className="text-5xl font-black">sBTC RELEASE</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Features />
      <CodeSection />

      <section className="py-32 relative">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 md:p-20 rounded-[4rem] bg-gradient-to-br from-indigo-900/40 via-purple-900/20 to-transparent border border-white/10"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8">Ready to evolve Bitcoin?</h2>
            <p className="text-xl text-gray-400 mb-12">Join thousands of developers building the future of finance on the most secure foundation.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="px-10 py-5 bg-white text-black font-black rounded-2xl text-lg hover:scale-105 transition-transform">
                Get API Keys
              </button>
              <button className="px-10 py-5 bg-white/5 border border-white/20 text-white font-black rounded-2xl text-lg hover:bg-white/10 transition-colors">
                Join Discord
              </button>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 blur-[150px] rounded-full pointer-events-none" />
      </section>

      <Footer />

      <style jsx global>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .font-outline-2 {
          -webkit-text-stroke: 1px rgba(255,255,255,0.3);
        }
      `}</style>
    </main>
  );
}