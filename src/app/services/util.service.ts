import { Injectable } from '@angular/core';
import { AlertService } from './alert.service';
import { StatusAgendamento } from '../enums/statusAgendamento.enum';

@Injectable({
  providedIn: 'root'
})
export class UtilService {

  constructor(
    private alertService: AlertService,
  ) { }

  tratarLinkUrl(url: any): string {

    // indexOf é para verificar se uma palavra ou termo existe dentro de uma string, quando não existe o resultado é -1
    if (url.indexOf("http://") > -1){
      return url.replace("http://", "https://")
    }
    
    if(url.indexOf("https://") === -1) {
      return `https://${url}`;
    }
    
    return url;
  }

  public criarArray<T>(itens: object): T[] {

    const listaRetorno: T[] = [];

    if (itens === null) {
      return [];
    }

    //JAVASCRIPT PURO! Converte objeto itens em array de keys
    //Para converter em array de values: utilizar Object.values(itens)
    //Para converter em array com keys e values: utilizar Object.entries(itens)
    // Object.keys(itens).forEach(id => {

    //   const item: T = itens[id];
    //   item['id'] = id;
    //   listaRetorno.push(item);

    // });

    return listaRetorno;

  }

  converterMinutosParaHoras(minutos: any): string {

    if (!minutos)
      return "";

    if (minutos < 0) {
      return "";
    }

    const horas = Math.floor(minutos / 60);
    const minutosRestantes = minutos % 60;

    const horasFormatadas = String(horas).padStart(2, '0');
    const minutosFormatados = String(minutosRestantes).padStart(2, '0');

    return `${horasFormatadas}:${minutosFormatados}`;

  }

  //Obter dia da semana de uma data no formato yyyy-MM-dd
  obterDiaDaSemana(dataFormatada: string): number {

    let data = new Date(dataFormatada); 
    let diaDaSemana = data.getDay();

    // Ajuste manual para garantir que domingo seja 0 e sábado seja 6
    if (diaDaSemana === 6) {
      diaDaSemana = 0;
    } else {
      diaDaSemana++;
    }

    return diaDaSemana;

  }

  obterHoraAtual(): string {
    const agora = new Date();
    const horaAtual = agora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return horaAtual;
  }

  formatarCEP(cep: string): string {
    // Remove todos os caracteres não numéricos
    cep = cep.replace(/\D/g, "");
  
    // Verifica se o CEP tem 8 dígitos
    if (cep.length === 8) {
      // Formata o CEP no padrão 00000-000
      return cep.replace(/(\d{5})(\d{3})/, "$1-$2");
    }
  
    // Retorna o CEP original se não tiver 8 dígitos
    return cep;
  }

    //Referencia utilizada para indicar o agrupamento os registros de uma mesma empresa num mesmo dia nas coleções do firebase
  //Passar a data no formato yyyy-MM-dd
  public retornarReferencia(data: string, empresa: string): string {

    return empresa + data;

  }

  getClassCard(status: string): string {

    let classe: string = 'bg-base ';

    switch (status) {
      case StatusAgendamento.agendado:
        return classe + 'bg-agendado'
      case StatusAgendamento.confirmado:
        return classe + 'bg-confirmado'
      case StatusAgendamento.aguardando:
        return classe + 'bg-aguardando'
      case StatusAgendamento.emAtendimento:
        return classe + 'bg-emAtendimento'
      case StatusAgendamento.finalizado:
        return classe + 'bg-finalizado'
      case StatusAgendamento.faltou:
        return classe + 'bg-faltou'
      default:
        return classe + 'bg-agendado'
    }
  }

  removerAcentos(texto: string): string {
    return texto.normalize('NFD').replace(/[\u0300-\u036f|\u00b4|\u0060|\u005e|\u007e]/g, '');
  }

  extrairNumeros(texto: string): string {
    return texto.replace(/\D/g, ''); // \D corresponde a qualquer caractere que não seja dígito
  }

  get getDataDeHojeYYYYMMDD(): string {
    var hoje: Date | string = new Date();
    var dd: number | string = hoje.getDate();

    var mm: number | string = hoje.getMonth() + 1;
    var yyyy = hoje.getFullYear();

    if (dd < 10) {
      dd = '0' + dd;
    }

    if (mm < 10) {
      mm = '0' + mm;
    }

    hoje = yyyy + '-' + mm + '-' + dd;

    return hoje;
  }
  
  get getDataDeHojeDDMMYYYY(): string {
    var hoje: Date | string = new Date();
    var dd: number | string = hoje.getDate();

    var mm: number | string = hoje.getMonth() + 1;
    var yyyy = hoje.getFullYear();

    if (dd < 10) {
      dd = '0' + dd;
    }

    if (mm < 10) {
      mm = '0' + mm;
    }

    hoje = dd + '/' + mm + '/' + yyyy;

    return hoje;
  }

  converterDataYYYYMMDD(inputDate: string): string {
    // Verifica se a data está no formato correto
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = inputDate.match(regex);

    if (!match) {
        throw new Error("Data inválida. O formato deve ser dd/MM/yyyy.");
    }

    const day = match[1];
    const month = match[2];
    const year = match[3];

    // Retorna a data no formato yyyy-MM-dd
    return `${year}-${month}-${day}`; 

;
}
}
