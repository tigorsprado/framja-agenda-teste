import { Component, Input, OnInit, TemplateRef } from '@angular/core';
import { HomeComponent } from '../../pages/home/home.component';
import { CommonModule } from '@angular/common';
import { Servico } from '../../interfaces/servico.interface';
import { ServicoService } from '../../services/servico.service';
import { ModalService } from '../../services/modal.service';
import { ServicoProfissional } from '../../interfaces/profissional.interface';
import { Cliente } from '../../interfaces/cliente.interface';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { AgendarServicoComponent } from "../agendar-servico/agendar-servico.component";
import { AcessarContaComponent } from '../acessar-conta/acessar-conta.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-servicos',
  imports: [
    CommonModule,
    AgendarServicoComponent,
    AcessarContaComponent,
    FormsModule
],
  templateUrl: './servicos.component.html',
  styleUrl: './servicos.component.css'
})
export class ServicosComponent implements OnInit {

  modalRef?: BsModalRef;
  
  servicos!: Servico[];
  servicosFiltro!: Servico[];
  servicoSelecionado!: Servico;
  clienteLogado: any;
  servico!: ServicoProfissional;
  termoBusca!: string;
  

  constructor(
    private servicoService: ServicoService,
    private modalService: ModalService,
  ) {}

  ngOnInit(): void {
    this.servicoService.buscarServicosBruHair()
    .subscribe(
      (response: Servico[]) => {
        this.servicos = response;
        this.servicosFiltro = response;
        console.log(this.servicos);
      }
    )
  }

  abrirModalAgendar(modalAgendar: TemplateRef<any>, servico: Servico, modalAcessarConta: TemplateRef<any>) {

    this.servicoSelecionado = servico;
    
    
    if (this.clienteLogado) {
      this.modalRef = this.modalService.openModal(modalAgendar);
    
    } else {
      this.modalRef = this.modalService.openModal(modalAcessarConta);
    }

  }

  filtrarServicos(): void {

    if(this.termoBusca) {
      this.servicosFiltro = this.servicos.filter(x =>
        x.nomeServico.toLowerCase().includes(this.termoBusca.toLowerCase())
      );      
    console.log(this.termoBusca);
    } else {
      this.servicosFiltro = this.servicos;
    }
  }
}
