import { useState } from 'react';
import { MessageSquare } from 'lucide-react';

export default function Guestbook() {
    const [messages, setMessages] = useState([
        { id: 1, name: 'Tia Maria', message: 'Que vocês sejam muito felizes! Deus abençoe essa união.', date: '10/01/2025' },
        { id: 2, name: 'João e Ana', message: 'Ansiosos para o grande dia! Vai ser lindo.', date: '12/01/2025' },
    ]);
    const [newMessage, setNewMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const msg = {
            id: Date.now(),
            name: 'Você',
            message: newMessage,
            date: new Date().toLocaleDateString('pt-BR'),
        };

        setMessages([msg, ...messages]);
        setNewMessage('');
    };

    return (
        <div className="max-w-3xl mx-auto space-y-10">
            <div className="text-center">
                <h1 className="font-serif text-3xl md:text-4xl text-wedding-charcoal mb-4">Mural de Recados</h1>
                <p className="text-gray-600">Deixe uma mensagem de carinho para nós.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
                <form onSubmit={handleSubmit}>
                    <textarea
                        className="w-full p-4 border border-gray-200 rounded-lg focus:ring-wedding-gold focus:border-wedding-gold resize-none"
                        rows="4"
                        placeholder="Escreva sua mensagem aqui..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <div className="mt-4 flex justify-end">
                        <button
                            type="submit"
                            className="bg-wedding-sage text-white px-6 py-2 rounded-lg hover:bg-wedding-gold transition-colors flex items-center gap-2"
                        >
                            <MessageSquare size={18} />
                            Enviar Mensagem
                        </button>
                    </div>
                </form>
            </div>

            <div className="space-y-6">
                {messages.map((msg) => (
                    <div key={msg.id} className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-wedding-gold">
                        <p className="text-gray-700 mb-4 italic">"{msg.message}"</p>
                        <div className="flex justify-between items-center text-sm text-gray-500">
                            <span className="font-bold text-wedding-charcoal">{msg.name}</span>
                            <span>{msg.date}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
