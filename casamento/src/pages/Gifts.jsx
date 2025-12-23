import { ShoppingBag } from 'lucide-react';

const gifts = [
    { id: 1, name: 'Jantar Romântico em Paris', price: 500, image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800' },
    { id: 2, name: 'Passeio de Gôndola em Veneza', price: 350, image: 'https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?auto=format&fit=crop&q=80&w=800' },
    { id: 3, name: 'Café da Manhã na Cama', price: 150, image: 'https://images.unsplash.com/photo-1533089862017-5614ecb352ae?auto=format&fit=crop&q=80&w=800' },
    { id: 4, name: 'Diária em Hotel 5 Estrelas', price: 1200, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800' },
    { id: 5, name: 'Conjunto de Malas', price: 800, image: 'https://images.unsplash.com/photo-1565514020176-87d298727a05?auto=format&fit=crop&q=80&w=800' },
    { id: 6, name: 'Spa Day para o Casal', price: 600, image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800' },
];

export default function Gifts() {
    return (
        <div className="space-y-8">
            <div className="text-center max-w-3xl mx-auto">
                <h1 className="font-serif text-3xl md:text-4xl text-wedding-charcoal mb-4">Lista de Presentes</h1>
                <p className="text-gray-600">
                    Caso queira nos presentear, ficaremos muito felizes com sua contribuição para nossa lua de mel!
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {gifts.map((gift) => (
                    <div key={gift.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
                        <div className="h-48 overflow-hidden">
                            <img src={gift.image} alt={gift.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="p-6 flex-grow flex flex-col">
                            <h3 className="font-serif text-xl text-wedding-charcoal mb-2">{gift.name}</h3>
                            <p className="text-wedding-gold font-bold text-lg mb-4">R$ {gift.price.toFixed(2)}</p>
                            <button className="mt-auto w-full bg-wedding-sage text-white py-2 rounded-lg hover:bg-wedding-gold transition-colors flex items-center justify-center gap-2">
                                <ShoppingBag size={18} />
                                Presentear
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
