export interface Endereco {
    cep?: string;
    logradouro?: string;
    numero?: string | null;
    complemento?: string | null;
    bairro?: string;
    cidade?: string;
    estado?: string;
    linkGoogleMaps?: string;
}