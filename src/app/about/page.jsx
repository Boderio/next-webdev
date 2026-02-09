export default function AboutPage()
{
    return (
        <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500/30">
            <section className="py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* Côté Gauche : Texte & Story */}
                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-4xl font-bold">
                                L'enseignement pour adultes, <br />
                                <span className="text-indigo-400">réinventé à Enghien.</span>
                            </h2>
                            <p className="text-slate-400 text-lg leading-relaxed">
                                L'EPSE n'est pas qu'une école : c'est un accélérateur de carrière. Situés au cœur de Marcq, nous formons les talents de demain aux technologies d'aujourd'hui.
                            </p>
                            <p className="text-slate-400 text-lg leading-relaxed">
                                Que vous soyez en reconversion ou en quête de spécialisation, notre pédagogie repose sur le concret : <strong>moins de théorie, plus de code.</strong>
                            </p>

                            {/* Liste de points forts */}
                            <ul className="space-y-4 pt-4">
                                {[
                                    "Formateurs issus du monde professionnel",
                                    "Horaire classique",
                                    "Diplômes reconnus officiellement",
                                    "Écosystème axé sur l'innovation"
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-center space-x-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center">
                        <span className="text-indigo-400 text-xs">✓</span>
                      </span>
                                        <span className="text-slate-200">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Côté Droit : Visual Stats & Pub */}
                        <div className="relative">
                            {/* Décoration de fond */}
                            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/10 to-cyan-500/10 blur-2xl rounded-3xl" />

                            <div className="relative grid grid-cols-2 gap-4">
                                <div className="space-y-4">
                                    <div className="bg-slate-800/60 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
                                        <div className="text-3xl font-bold text-white mb-1">95%</div>
                                        <div className="text-sm text-slate-400">Taux de réussite</div>
                                    </div>
                                    <div className="bg-indigo-600 p-6 rounded-2xl shadow-xl shadow-indigo-500/20">
                                        <div className="text-3xl font-bold text-white mb-1">2026</div>
                                        <div className="text-sm text-indigo-100">Technologies de pointe</div>
                                    </div>
                                </div>
                                <div className="space-y-4 pt-8">
                                    <div className="bg-slate-800/60 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
                                        <div className="text-3xl font-bold text-white mb-1">100%</div>
                                        <div className="text-sm text-slate-400">Projets concrets</div>
                                    </div>
                                    <div className="bg-slate-800/60 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
                                        <div className="text-3xl font-bold text-white mb-1">Flexible</div>
                                        <div className="text-sm text-slate-400">Pour les actifs</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-12 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-gradient-to-r from-indigo-900/40 to-slate-900 border border-indigo-500/30 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div>
                            <h3 className="text-2xl font-bold mb-2">Prêt à changer de dimension ?</h3>
                            <p className="text-indigo-200/70">Les inscriptions pour la session 2026 sont ouvertes à l'EPSE Enghien.</p>
                        </div>
                        <button className="whitespace-nowrap px-8 py-4 bg-white text-indigo-950 rounded-xl font-bold hover:scale-105 transition-transform">
                            Rejoindre l'aventure
                        </button>
                    </div>
                </div>
            </section>
        </div>
    )
}