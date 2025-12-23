import { Link } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';

export default function Landing() {
    return (
        <div className="relative min-h-screen flex flex-col">
            {/* Hero Section */}
            <div className="relative flex-grow flex items-center justify-center bg-wedding-sage/20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    {/* Placeholder for Hero Image */}
                    <div className="w-full h-full bg-gradient-to-b from-wedding-sage/10 to-wedding-off-white" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
                    <p className="text-wedding-gold tracking-[0.2em] uppercase text-sm md:text-base mb-4">
                        Vamos nos casar
                    </p>
                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-wedding-charcoal mb-6">
                        Isaac & Sthe
                    </h1>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-wedding-charcoal/80 mb-12 font-light">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-wedding-gold" />
                            <span>25 de Outubro de 2025</span>
                        </div>
                        <div className="hidden md:block w-1 h-1 bg-wedding-gold rounded-full" />
                        <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-wedding-gold" />
                            <span>Recife, PE</span>
                        </div>
                    </div>

                    <Link
                        to="/login"
                        className="inline-block bg-wedding-sage text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-wedding-gold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                        Acessar Convite
                    </Link>
                </div>
            </div>
        </div>
    );
}
