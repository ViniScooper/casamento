import { Heart } from 'lucide-react';

const milestones = [
    { year: '2018', title: 'O Primeiro Encontro', description: 'Nos conhecemos em uma cafeteria no centro da cidade. Um café que durou horas.' },
    { year: '2019', title: 'O Pedido de Namoro', description: 'Em uma viagem inesquecível para a praia, decidimos caminhar juntos.' },
    { year: '2021', title: 'Nossa Primeira Casa', description: 'Juntamos as escovas de dentes e começamos a construir nosso lar.' },
    { year: '2024', title: 'O Pedido de Casamento', description: 'Sob a luz do luar, a pergunta mais importante foi feita. E a resposta foi SIM!' },
    { year: '2025', title: 'O Grande Dia', description: 'O início do nosso "felizes para sempre".' },
];

export default function Story() {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="font-serif text-3xl md:text-4xl text-wedding-charcoal mb-4">Nossa História</h1>
                <p className="text-gray-600">Um pouco sobre como chegamos até aqui.</p>
            </div>

            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-wedding-gold/30" />

                <div className="space-y-12">
                    {milestones.map((item, index) => (
                        <div key={index} className={`relative flex items-center justify-between ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                            <div className="w-5/12" />

                            <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-white border-4 border-wedding-gold rounded-full flex items-center justify-center z-10">
                                <Heart size={16} className="text-wedding-gold fill-current" />
                            </div>

                            <div className="w-5/12 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                                <span className="text-wedding-pink font-bold text-lg block mb-1">{item.year}</span>
                                <h3 className="font-serif text-xl text-wedding-charcoal mb-2">{item.title}</h3>
                                <p className="text-gray-600 text-sm">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
