import { useAuth } from '../../context/AuthContext';
import { Users, Gift, MessageSquare, Calendar } from 'lucide-react';

export default function AdminDashboard() {
    const { logout } = useAuth();

    const stats = [
        { title: 'Confirmados', value: '120', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
        { title: 'Presentes', value: 'R$ 5.400', icon: Gift, color: 'text-green-600', bg: 'bg-green-100' },
        { title: 'Mensagens', value: '45', icon: MessageSquare, color: 'text-purple-600', bg: 'bg-purple-100' },
        { title: 'Dias Restantes', value: '312', icon: Calendar, color: 'text-orange-600', bg: 'bg-orange-100' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">Painel Administrativo</h1>
                    <button onClick={logout} className="text-red-600 hover:text-red-800 font-medium">Sair</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat) => (
                        <div key={stat.title} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-lg ${stat.bg}`}>
                                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                                <span className="text-2xl font-bold text-gray-800">{stat.value}</span>
                            </div>
                            <p className="text-gray-500 text-sm">{stat.title}</p>
                        </div>
                    ))}
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Últimas Confirmações</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="pb-3 text-sm font-medium text-gray-500">Nome</th>
                                    <th className="pb-3 text-sm font-medium text-gray-500">Acompanhantes</th>
                                    <th className="pb-3 text-sm font-medium text-gray-500">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {[1, 2, 3].map((i) => (
                                    <tr key={i}>
                                        <td className="py-3 text-gray-800">Convidado Exemplo {i}</td>
                                        <td className="py-3 text-gray-600">2</td>
                                        <td className="py-3"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">Confirmado</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
