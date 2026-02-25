/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Smartphone, 
  ShieldCheck, 
  Check, 
  ArrowRight,
  Download,
  PiggyBank,
  CheckCircle
} from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/50">
      <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <Smartphone className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 uppercase">Celular Programado</span>
        </div>
        
        <div className="flex items-center gap-8">
          <button className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Entrar</button>
          <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:shadow-lg hover:shadow-blue-200 transition-all">
            Criar conta
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-48 pb-32 overflow-hidden bg-mesh">
      {/* Subtle radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-100/30 rounded-full blur-[120px] -z-10"></div>
      
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 border border-blue-100 text-blue-600 text-xs font-bold mb-10 backdrop-blur-sm">
              <Check className="w-3.5 h-3.5" /> Sem juros, sem burocracia
            </div>
            <h1 className="text-6xl md:text-7xl font-extrabold text-slate-900 leading-[1.05] mb-8 tracking-tight">
              Conquiste seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-600">iPhone dos sonhos</span>
            </h1>
            <p className="text-xl text-slate-500 mb-12 max-w-lg leading-relaxed font-medium">
              Escolha o modelo, deposite quanto puder via Pix, e quando atingir o valor, o iPhone é seu. Simples assim.
            </p>
            <div className="flex flex-wrap gap-5 mb-12">
              <button className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:shadow-2xl hover:shadow-blue-200 transition-all flex items-center gap-3 group">
                Começar agora <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white text-blue-600 border border-blue-100 px-10 py-5 rounded-2xl text-lg font-bold hover:bg-slate-50 hover:shadow-xl hover:shadow-slate-200/50 transition-all">
                Já tenho conta
              </button>
            </div>
            <div className="flex flex-wrap gap-8 text-sm font-bold text-slate-400">
              <div className="flex items-center gap-2.5"><CheckCircle className="w-5 h-5 text-blue-500" /> 100% seguro</div>
              <div className="flex items-center gap-2.5"><CheckCircle className="w-5 h-5 text-blue-500" /> Sem rendimento</div>
              <div className="flex items-center gap-2.5"><CheckCircle className="w-5 h-5 text-blue-500" /> Preço travado</div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px]">
              {/* Phone Mockup */}
              <div className="bg-white rounded-[3.5rem] border-[10px] border-slate-900 p-4 aspect-[9/19] relative shadow-premium overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-8 text-center">
                  <motion.div 
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-5 rounded-[1.5rem] text-sm font-bold mb-5 shadow-xl shadow-blue-200"
                  >
                    não é se, é quando
                  </motion.div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">seu próximo iPhone</p>
                </div>
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-slate-900 rounded-b-2xl"></div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-white rounded-2xl shadow-premium flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-emerald-500" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  return (
    <section className="py-40 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Como funciona?</h2>
          <p className="text-xl text-slate-500 max-w-xl mx-auto font-medium">Um jeito simples e transparente de realizar o sonho do seu iPhone novo</p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              icon: Smartphone,
              title: "1. Escolha seu iPhone",
              desc: "Selecione o modelo desejado e trave o preço atual. Sem surpresas no valor final."
            },
            {
              icon: PiggyBank,
              title: "2. Deposite via Pix",
              desc: "Faça depósitos no valor que puder, quando puder. Sem prazo fixo ou obrigatoriedade."
            },
            {
              icon: CheckCircle,
              title: "3. Receba seu iPhone",
              desc: "Quando atingir a meta, escolha retirar na loja ou receber em casa com frete grátis."
            }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-[2.5rem] border border-slate-100 shadow-card hover:shadow-premium transition-all text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-10 shadow-lg shadow-blue-100">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-5">{item.title}</h3>
              <p className="text-slate-500 text-base leading-relaxed font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TrustSection = () => {
  return (
    <section className="py-40 bg-mesh">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-white rounded-[4rem] border border-slate-100 p-16 md:p-24 shadow-premium grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold mb-10">
              <ShieldCheck className="w-4 h-4" /> Seguro e transparente
            </div>
            <h2 className="text-5xl font-extrabold text-slate-900 mb-8 tracking-tight">Não é banco. <br />Não é investimento.</h2>
            <p className="text-lg text-slate-500 mb-12 leading-relaxed font-medium">
              A <span className="text-blue-600 font-bold">CELULAR PROGRAMADO</span> é uma plataforma de pagamento antecipado para compra futura. Seu dinheiro não rende, mas também não tem juros ou taxas escondidas.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Preço travado na escolha",
                "Sem taxas de manutenção",
                "Cancelamento flexível",
                "Termos 100% claros"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3.5 text-base font-bold text-slate-700">
                  <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  {text}
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-full max-w-[360px] aspect-square bg-gradient-to-br from-blue-500 to-blue-700 rounded-[3rem] flex items-center justify-center shadow-2xl shadow-blue-200 relative">
              <ShieldCheck className="w-40 h-40 text-white opacity-90" />
              <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl shadow-premium">
                <p className="text-blue-600 font-black text-2xl">100%</p>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Garantido</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[4rem] p-20 md:p-32 text-center text-white relative overflow-hidden shadow-premium">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]"></div>
          <div className="relative z-10">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-8 tracking-tight">Pronto para começar?</h2>
            <p className="text-blue-100/80 text-xl mb-14 max-w-lg mx-auto font-medium">
              Crie sua conta gratuitamente e comece a juntar para o seu iPhone hoje mesmo.
            </p>
            <button className="bg-white text-blue-700 px-12 py-6 rounded-[2rem] text-xl font-bold hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-3 mx-auto group">
              Criar minha conta grátis <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900 uppercase">Celular Programado</span>
          </div>
          
          <p className="text-slate-400 text-sm font-medium">© 2026 CELULAR PROGRAMADO. Todos os direitos reservados.</p>
          
          <div className="flex items-center gap-10 text-sm font-bold text-slate-500">
            <button className="flex items-center gap-2.5 hover:text-blue-600 transition-colors">
              <Download className="w-4 h-4" /> Instalar app
            </button>
            <button className="hover:text-blue-600 transition-colors">Termos</button>
            <button className="hover:text-blue-600 transition-colors">Privacidade</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-600">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <TrustSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
