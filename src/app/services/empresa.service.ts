import { Injectable } from '@angular/core';
import { Empresa } from '../interfaces/empresa.interface';

@Injectable({
  providedIn: 'root'
})
export class EmpresaService {

  constructor() { }

  buscarEmpresaBruHair(): Empresa {
    return {
      acessoProfissional: {
        podeAbrirComanda: true,
        podeAgendar: true,
        podeEnviarWhatsapp: true
      },
      acessoRecepcionista: {
        fechamentoCaixa: true,
        menuAgenda: true,
        menuCaixa: true,
        menuClientes: true,
        menuComissoes: false,
        menuProdutos: false,
        menuProfissionais: true,
        menuServicos: false
      },
      ativo: true,
      codigo: 1309,
      corBotao: "framja",
      cpfCnpj: "",
      dataCriacao: new Date(),
      dataInicioPlano: new Date(),
      diaVencimento: "Dia 10",
      email: "iago050505@gmail.com",
      endereco: {
        bairro: "Jardim Alfredo",
        cep: "04909060",
        cidade: "São Paulo",
        complemento: "",
        estado: "SP",
        logradouro: "Rua Irutim",
        numero: "48"
      },
      exportado: true,
      id: "-O6WAMTWE_neUoU3UISL",
      layoutSite: {
        ativo: true,
        comodidades: {
          acessibilidade: true,
          atendeCriancas: true,
          estacionamento: false,
          wifi: true
        },
        coresDoSite: {
          arredondarLogotipo: false,
          fundoPrincipal: "#fff",
          textoPrincipal: "#000"
        },
        endereco: {
          bairro: "Jardim Alfredo",
          cep: "04909060",
          cidade: "São Paulo",
          complemento: "Sala",
          estado: "SP",
          linkGoogleMaps: "https://www.google.com/maps/place/Bru+Hair/@-23.6762151,-46.7347957,15z/data=!4m2!3m1!1s0x0:0x4194e6cd1954ef3c?sa=X&ved=1t:2428&ictx=111",
          logradouro: "Rua Irutim",
          numero: "48"
        },
        facebook: "",
        formasDePagamento: {
          boleto: false,
          cheque: false,
          credito: true,
          debito: true,
          dinheiro: true,
          linkPagamento: true,
          pix: true,
          transferencia: true
        },
        fotos: [
          {
            url: "https://firebasestorage.googleapis.com/v0/b/framja-prod.appspot.com/o/empresas%2F-O6WAMTWE_neUoU3UISL%2Ffotos%2F20240912202623797-foto?alt=media&token=d63bf320-cec8-4428-90da-390522a7e357"
          },
          {
            url: "https://firebasestorage.googleapis.com/v0/b/framja-prod.appspot.com/o/empresas%2F-O6WAMTWE_neUoU3UISL%2Ffotos%2F20240912202653629-foto?alt=media&token=a831c015-720a-4a57-9072-79505338e5b6"
          },
          {
            url: "https://firebasestorage.googleapis.com/v0/b/framja-prod.appspot.com/o/empresas%2F-O6WAMTWE_neUoU3UISL%2Ffotos%2F20240912202807985-foto?alt=media&token=e6e2522a-0f19-4a85-b760-1c98f6ced833"
          },
          {
            url: "https://firebasestorage.googleapis.com/v0/b/framja-prod.appspot.com/o/empresas%2F-O6WAMTWE_neUoU3UISL%2Ffotos%2F20240912202830995-foto?alt=media&token=8b8e5b7e-0aee-448c-9286-f4fdf641b9be"
          },
          {
            url: "https://firebasestorage.googleapis.com/v0/b/framja-prod.appspot.com/o/empresas%2F-O6WAMTWE_neUoU3UISL%2Ffotos%2F20240912202858231-foto?alt=media&token=fa30ec86-f993-4674-86e4-e41de4df8afa"
          },
          {
            url: "https://firebasestorage.googleapis.com/v0/b/framja-prod.appspot.com/o/empresas%2F-O6WAMTWE_neUoU3UISL%2Ffotos%2F20240912202922597-foto?alt=media&token=b2282d4a-1ef4-45c0-bdce-19ec46dd65b4"
          },
          {
            url: "https://firebasestorage.googleapis.com/v0/b/framja-prod.appspot.com/o/empresas%2F-O6WAMTWE_neUoU3UISL%2Ffotos%2F20240912203016333-foto?alt=media&token=2b1425a2-ab59-4d8d-a872-349f3aacff37"
          },
          {
            url: "https://firebasestorage.googleapis.com/v0/b/framja-prod.appspot.com/o/empresas%2F-O6WAMTWE_neUoU3UISL%2Ffotos%2F20240912203041229-foto?alt=media&token=0876000c-b1e1-4a73-8b1b-1420cc1080a3"
          }
        ],
        instagram: "http://instagram.com/bru_haiir",
        logotipo: "",
        nome: "Bru Hair | Salão de Beleza",
        slogan: "Tudo em um só lugar!",
        sobre: "",
        telefoneFixo1: "(11) 4508-5101",
        telefoneFixo2: "",
        tiktok: "",
        whatsapp1: "(11) 93943-8099",
        whatsapp2: ""
      },
      link: "bru-hair",
      logotipo: "https://firebasestorage.googleapis.com/v0/b/framja-prod.appspot.com/o/empresas%2F-O6WAMTWE_neUoU3UISL%2Flogotipo%2F-O6WAMTWE_neUoU3UISL-logotipo?alt=media&token=056b7a0a-48d3-4020-89b9-26f42ad45fa6",
      nomeEmpresa: "Bru Hair",
      nomeResponsavel: "Bruna Mireli Jesus dos Santos",
      plano: {
        ativo: true,
        descricao: "03 a 05 Profissionais - Mensal",
        id: "-NpKcUTGFoQXU_in9vEf",
        observacoes: "50% de desconto no primeiro ano.",
        precoAnterior: 104,
        precoAtual: 52,
        quantidadeProfissionais: "5",
        tipoPagamento: "30"
      },
      quantidadeProfissionais: 5,
      segmento: "Salão de Beleza",
      telefone: "(11) 99154-4602"
    }
  }

  getEndereco (): string {
    const empresa = this.buscarEmpresaBruHair();
    const endereco = empresa.layoutSite?.endereco;
    let enderecoFormatado = "";

    if (endereco?.logradouro) {
      enderecoFormatado += endereco?.logradouro;    
    }

    if (endereco?.numero) {
      enderecoFormatado += ", " + endereco?.numero;
    }

    if (endereco?.complemento) {
      enderecoFormatado += " - " + endereco?.complemento;
    }

    if (endereco?.bairro) {
      enderecoFormatado += " - " + endereco?.bairro;
    }

    if (endereco?.cidade) {
      enderecoFormatado += " - " + endereco?.cidade;
    }

    if (endereco?.estado) {
      enderecoFormatado += "/" + endereco?.estado;
    }

    return enderecoFormatado;
  }
}
