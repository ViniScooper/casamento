import { useState } from 'react';

export default function RSVP() {
    const [formData, setFormData] = useState({
        name: '',
        attending: 'yes',
        guests: 0,
        dietary: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Obrigado por confirmar! (Simulação)');
    };

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="text-center mb-10">
                <h1 className="font-serif text-3xl md:text-4xl text-wedding-charcoal mb-4">Confirmação de Presença</h1>
                <p className="text-gray-600">Por favor, confirme sua presença até o dia 10 de Outubro.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nome Completo</label>
                    <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-wedding-gold focus:border-wedding-gold"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Você irá comparecer?</label>
                    <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                name="attending"
                                value="yes"
                                checked={formData.attending === 'yes'}
                                onChange={(e) => setFormData({ ...formData, attending: e.target.value })}
                                className="text-wedding-gold focus:ring-wedding-gold"
                            />
                            <span>Sim, com certeza!</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                name="attending"
                                value="no"
                                checked={formData.attending === 'no'}
                                onChange={(e) => setFormData({ ...formData, attending: e.target.value })}
                                className="text-wedding-gold focus:ring-wedding-gold"
                            />
                            <span>Infelizmente não poderei ir.</span>
                        </label>
                    </div>
                </div>

                {formData.attending === 'yes' && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Número de Acompanhantes (Adultos)</label>
                        <select
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-wedding-gold focus:border-wedding-gold"
                            value={formData.guests}
                            onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                        >
                            {[0, 1, 2, 3, 4, 5].map(n => (
                                <option key={n} value={n}>{n}</option>
                            ))}
                        </select>
                    </div>
                )}

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Restrições Alimentares</label>
                    <textarea
                        rows="3"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-wedding-gold focus:border-wedding-gold"
                        placeholder="Ex: Vegetariano, alergia a glúten..."
                        value={formData.dietary}
                        onChange={(e) => setFormData({ ...formData, dietary: e.target.value })}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-wedding-gold text-white py-4 rounded-lg font-medium hover:bg-opacity-90 transition-colors shadow-md text-lg"
                >
                    Enviar Confirmação
                </button>
            </form>
        </div>
    );
}
