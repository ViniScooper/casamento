import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, Gift, MapPin, MessageSquare, Star } from 'lucide-react';
import { FEATURES } from '../config/features';

export default function Dashboard() {
    const { guestData } = useAuth();

    const cards = [
        {
            title: 'Confirmar Presença',
            description: 'Sua presença é muito importante para nós. Confirme aqui.',
            icon: Calendar,
            link: '/rsvp',
            color: 'bg-wedding-sage',
            feature: 'details'
        },
        {
            title: 'Lista de Presentes',
            description: 'Escolha um presente especial para o casal.',
            icon: Gift,
            link: '/gifts',
            color: 'bg-wedding-pink',
            feature: 'details'
        },
        {
            title: 'Detalhes do Evento',
            description: 'Local, horário, dress code e dicas.',
            icon: MapPin,
            link: '/details',
            color: 'bg-wedding-gold',
            feature: 'details'
        },
        {
            title: 'Mural de Recados',
            description: 'Deixe uma mensagem de carinho para os noivos.',
            icon: MessageSquare,
            link: '/guestbook',
            color: 'bg-wedding-charcoal',
            feature: 'details'
        },
        {
            title: 'Área dos Padrinhos',
            description: 'Informações exclusivas para nossos padrinhos.',
            icon: Star, // Precisa importar Star
            link: '/groomsmen',
            color: 'bg-wedding-gold',
            feature: 'groomsmen'
        },
    ];

    return (
        <div className="space-y-12">
            <div className="text-center space-y-4">
                <h1 className="font-serif text-4xl md:text-5xl text-wedding-charcoal">
                    Bem-vindo, {guestData?.name}!
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Estamos muito felizes em compartilhar este momento com você.
                    Aqui você encontra todas as informações sobre o nosso grande dia.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards
                    .filter(card => {
                        const featureKey = card.feature ? Object.keys(FEATURES).find(key => FEATURES[key].id === card.feature) : null;
                        return !featureKey || FEATURES[featureKey].active;
                    })
                    .map((card) => (
                        <Link
                            key={card.title}
                            to={card.link}
                            className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className={`absolute top-0 left-0 w-full h-2 ${card.color}`} />
                            <div className="p-8">
                                <div className={`w-12 h-12 ${card.color} bg-opacity-10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    <card.icon className={`w-6 h-6 ${card.color.replace('bg-', 'text-')}`} />
                                </div>
                                <h3 className="font-serif text-xl text-wedding-charcoal mb-3 group-hover:text-wedding-gold transition-colors">
                                    {card.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    {card.description}
                                </p>
                            </div>
                        </Link>
                    ))}
            </div>

            {/* Countdown or Highlight Section could go here */}
        </div>
    );
}
