import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  constructor() { }

  exibirLoading(mensagem?: string) {
    Swal.fire({
      title: "Espere",
      text: mensagem ?? "Por favor, aguarde",
      icon: "info",
      allowOutsideClick: false
    });
    Swal.showLoading();
  }
  
  exibirLoadingSemTexto() {
    Swal.fire({
      icon: "info",
      allowOutsideClick: false
    });
    Swal.showLoading();
  }

  fecharLoading() {
    Swal.close();
  }

  exibirSucesso(mensagem: string, titulo: string = 'Sucesso!', timer: number = 800) {
    Swal.fire({
      icon: 'success',
      timer,
      title: titulo,
      text: mensagem,
      confirmButtonColor: '#5cb85c',
    });
  }

  exibirInfo(mensagem: string, titulo: string = "") {
    Swal.fire({
      icon: 'info',
      title: titulo,
      text: mensagem,
      confirmButtonColor: '#5cb85c',
    });
  }

  exibirErro(mensagem: string) {
    if (
      mensagem === 'EMAIL_NOT_FOUND' ||
      mensagem === 'INVALID_PASSWORD' ||
      mensagem === 'INVALID_EMAIL'
    ) {
      mensagem = 'E-mail ou senha inválidos.';
    }

    Swal.fire({
      icon: 'error',
      title: 'Ooops.',
      confirmButtonColor: '#5cb85c',
      html: mensagem,
    });
  }

  exibirErroEmail(mensagem: string) {
    if (mensagem === 'EMAIL_NOT_FOUND') {
      mensagem = 'E-mail não localizado.';
    }

    if (mensagem === 'INVALID_EMAIL') {
      mensagem = 'E-mail inválido.';
    }

    Swal.fire({
      icon: 'error',
      title: 'Ooops.',
      confirmButtonColor: '#5cb85c',
      text: mensagem,
    });
  }

  confirmar(texto: string, textoBotaoConfirm: string, textoBotaoCancel: string, titulo = 'Tem certeza?'): Promise<any> {
    return new Promise((result) => {
      Swal.fire({
        title: titulo,
        text: texto,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#5cb85c',
        cancelButtonColor: '#d9534f',
        confirmButtonText: textoBotaoConfirm,
        cancelButtonText: textoBotaoCancel,
      }).then((res) => {
        result(res.isConfirmed);
      });
    });
  }
 
}

