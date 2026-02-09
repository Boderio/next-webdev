

export default function Home() {
  return (
      <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500/30">



          {/* Hero Section */}
          <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
              {/* Effet de lumière en arrière-plan */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-600/20 blur-[120px] rounded-full -z-10" />

              <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase border border-indigo-500/30 rounded-full bg-indigo-500/10 text-indigo-300">
            EPSE
          </span>
                  <h1 className="text-5xl lg:text-7xl font-extrabold mb-8 tracking-tight">
                      Gérez vos projets <br />
                      <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              comme des pros
            </span>
                  </h1>
                  <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-10">
                      Apprends à coder, crée ton avenir grâce à notre formation unique
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                      <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/25">
                          Inscription
                      </button>
                      <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl font-bold transition-all">
                          Voir nos projets
                      </button>
                  </div>
              </div>
          </section>
          {/* Features Grid */}
          <section className="py-24 bg-slate-900/50">
              <div className="max-w-7xl mx-auto px-6">
                  <div className="grid md:grid-cols-3 gap-8">
                      {[
                          { title: "Vitesse Éclair", desc: "Apprends à coder rapidement des sites optimisés pour des performances maximales sur tous les navigateurs.", icon: "⚡" },
                          { title: "Sécurité Totale", desc: "Crypte des données de bout en bout avec les derniers standards.", icon: "🛡️" },
                          { title: "Collaboration", desc: "Travaillez en temps réel avec vos collaborateurs sur des projets.", icon: "🤝" }
                      ].map((feature, i) => (
                          <div key={i} className="p-8 rounded-2xl bg-slate-800/40 border border-white/5 hover:border-indigo-500/50 transition-colors group">
                              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">
                                  {feature.icon}
                              </div>
                              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                              <p className="text-slate-400 leading-relaxed">
                                  {feature.desc}
                              </p>
                          </div>
                      ))}
                  </div>
              </div>
          </section>
      </div>
  );
}
