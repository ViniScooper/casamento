
export const FEATURES = {
    // FASE 1: SAVE THE DATE (Ativa)
    // Contém: Tela inicial e Nossa História
    SAVE_THE_DATE: {
        id: 'save_the_date',
        active: true, // MANTENHA TRUE PARA O SITE FUNCIONAR
        routes: ['/dashboard', '/story']
    },

    // FASE 2: ÁREA DOS PADRINHOS (Para ativar, mude active para true)
    GROOMSMEN: {
        id: 'groomsmen',
        active: false, // <-- MUDE AQUI PARA 'true' QUANDO QUISER LANÇAR
        routes: ['/groomsmen']
    },

    // FASE 3: DETALHES FINAIS (RSVP, Presentes, Local, Etc)
    WEDDING_DETAILS: {
        id: 'details',
        active: false, // <-- MUDE AQUI PARA 'true' 1 MÊS ANTES DO CASAMENTO
        routes: ['/details', '/rsvp', '/gifts', '/guestbook', '/gallery']
    }
};

// Função auxiliar para verificar se uma rota está ativa
export const isRouteActive = (path) => {
    // Admin sempre tem acesso a tudo (pode ser implementado depois)

    // Procura em qual feature a rota está
    for (const feature of Object.values(FEATURES)) {
        if (feature.routes.includes(path)) {
            return feature.active;
        }
    }
    return true; // Rotas não listadas (como login) são consideradas ativas por padrão ou tratadas separadamente
};
