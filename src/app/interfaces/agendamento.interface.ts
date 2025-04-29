export interface Agendamento {
    id?: string;
    empresa?: string;
    data?: string; //yyyy-MM-dd
    referencia?: string; //empresa concatenada com a data para poder filtrar no firebase
    idProfissional?: string;
    nomeProfissional?: string;
    idServico?: string;
    nomeServico?: string;
    idCliente?: string;
    nomeCliente?: string;
    celularCliente?: string;
    horario?: string;
    valor?: number;
    duracao?: string;
    status?: string;
    observacoes?: string;
    largura?: number;
    fatorDivisaoLargura?: number;
    preferencia?: boolean;
    encaixe?: boolean;
    idComanda?: string; //comanda associada ao agendamento
    exportado?: boolean;
    dataRegistro?: string;
}

export interface AgendamentoCard {
    idAgendamento: string;
    data: string;
    horario: string;
    duracao: string;
    nomeServico: string;
    nomeProfissional: string;
    status: string;
    observacoes: string;
}

export interface ServicoAgendamento {
    valor?: number;
    duracao?: number;
    idProfissional?: string;
    horario?: string;
    preferencia?: boolean;
}