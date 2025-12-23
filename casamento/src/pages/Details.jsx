import { MapPin, Clock, Info } from 'lucide-react';

export default function Details() {
    return (
        <div className="space-y-12 max-w-5xl mx-auto">
            <div className="text-center">
                <h1 className="font-serif text-3xl md:text-4xl text-wedding-charcoal mb-4">O Casamento</h1>
                <p className="text-gray-600">Todos os detalhes para você se preparar para o nosso dia.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Ceremony */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-wedding-sage">
                    <h2 className="font-serif text-2xl text-wedding-charcoal mb-6 flex items-center gap-2">
                        <Clock className="text-wedding-sage" /> Cerimônia
                    </h2>
                    <div className="space-y-4 text-gray-600">
                        <p><strong className="text-wedding-charcoal">Data:</strong> 25 de Outubro de 2025</p>
                        <p><strong className="text-wedding-charcoal">Horário:</strong> 16:30</p>
                        <p><strong className="text-wedding-charcoal">Local:</strong> Capela dos Sonhos</p>
                        <p className="flex items-start gap-2">
                            <MapPin className="w-5 h-5 text-wedding-sage flex-shrink-0 mt-1" />
                            <span>Rua das Flores, 123 - Jardins, São Paulo - SP</span>
                        </p>
                    </div>
                </div>

                {/* Reception */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-wedding-pink">
                    <h2 className="font-serif text-2xl text-wedding-charcoal mb-6 flex items-center gap-2">
                        <Info className="text-wedding-pink" /> Recepção
                    </h2>
                    <div className="space-y-4 text-gray-600">
                        <p><strong className="text-wedding-charcoal">Horário:</strong> Logo após a cerimônia</p>
                        <p><strong className="text-wedding-charcoal">Local:</strong> Espaço Viver</p>
                        <p className="flex items-start gap-2">
                            <MapPin className="w-5 h-5 text-wedding-pink flex-shrink-0 mt-1" />
                            <span>Av. da Felicidade, 456 - Jardins, São Paulo - SP</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Dress Code */}
            <div className="bg-wedding-off-white border border-wedding-gold/20 p-8 rounded-2xl text-center">
                <h3 className="font-serif text-2xl text-wedding-charcoal mb-4">Dress Code: Passeio Completo</h3>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Pedimos que os convidados usem trajes formais. Para as mulheres, vestidos longos ou midi.
                    Para os homens, terno e gravata. Evitem a cor branca, reservada para a noiva.
                </p>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 md:h-96 bg-gray-200 rounded-2xl flex items-center justify-center">
                <p className="text-gray-500 flex items-center gap-2">
                    <MapPin /> Mapa do Google Maps aqui
                </p>
            </div>
        </div>
    );
}
