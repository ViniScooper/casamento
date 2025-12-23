import { Star, Music, Camera, Phone } from 'lucide-react';

export default function Groomsmen() {
    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
                <h1 className="font-serif text-4xl text-wedding-charcoal">Área dos Padrinhos</h1>
                <p className="text-gray-600">
                    Vocês são muito especiais para nós! Aqui estão algumas informações exclusivas para ajudar no grande dia.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Manual dos Padrinhos */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-wedding-sage/20">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-wedding-sage/10 rounded-full">
                            <Star className="w-6 h-6 text-wedding-sage" />
                        </div>
                        <h2 className="font-serif text-2xl text-wedding-charcoal">O Manual</h2>
                    </div>
                    <div className="space-y-4 text-gray-600">
                        <p>
                            Preparamos um guia com muito carinho sobre o traje, cores e o papel fundamental de vocês na cerimônia.
                        </p>
                        <button className="text-wedding-gold font-medium hover:underline">
                            Baixar Manual em PDF
                        </button>
                    </div>
                </div>

                {/* Playlist */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-wedding-sage/20">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-wedding-pink/10 rounded-full">
                            <Music className="w-6 h-6 text-wedding-pink" />
                        </div>
                        <h2 className="font-serif text-2xl text-wedding-charcoal">Playlist da Festa</h2>
                    </div>
                    <p className="text-gray-600 mb-4">
                        Ajude-nos a fazer a festa perfeita! Sugira as músicas que não podem faltar na pista de dança.
                    </p>
                    <button className="w-full bg-wedding-off-white text-wedding-charcoal py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                        Sugerir Músicas
                    </button>
                </div>
            </div>

            {/* Informações Extras */}
            <div className="bg-wedding-sage/10 p-8 rounded-2xl">
                <h3 className="font-serif text-xl text-wedding-charcoal mb-4">Dicas Importantes</h3>
                <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                        <Camera className="w-5 h-5 text-wedding-gold mt-1" />
                        <span>Cheguem 30 minutos antes para as fotos oficiais com os noivos.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-wedding-gold mt-1" />
                        <span>Em caso de dúvidas no dia, procurem nossa cerimonialista (Ana: 9999-9999).</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
