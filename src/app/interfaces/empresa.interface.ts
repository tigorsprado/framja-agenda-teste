import { Endereco } from "./endereco.interface";
import { LayoutSite } from "./layout-site.interface";
import { AcessoProfissional, AcessoRecepcionista } from "./menu.interface";

export interface Empresa {
  acessoProfissional?: AcessoProfissional;
  acessoRecepcionista?: AcessoRecepcionista;
  ativo?: boolean;
  codigo?: number;
  corBotao?: string;
  cpfCnpj?: string;
  dataAtualizacao?: Date;
  dataCriacao?: Date;
  dataInicioPlano?: Date;
  descricaoPlano?: string;
  diaVencimento?: string;
  email?: string;
  endereco?: Endereco;
  exportado?: boolean;
  facebook?: string;
  historicoPlanos?: any; //histórico de planos da empresa
  id?: string;
  instagram?: string;
  layoutSite?: LayoutSite;
  lembreteAutomaticoAtivo?: boolean;
  lembreteAutomaticoLimiteMensal?: number;
  link?: string;
  logotipo?: string;
  nomeEmpresa?: string;
  nomeResponsavel?: string;
  observacoes?: string;
  plano?: any; //plano atual
  quantidadeProfissionais?: number;
  segmento?: string;
  telefone?: string;
  tipoPessoa?: string;
}