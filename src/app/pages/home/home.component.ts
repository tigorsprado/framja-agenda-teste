import { Component, OnInit } from '@angular/core';
import { ServicosComponent } from '../../components/servicos/servicos.component';
import { DetalhesComponent } from '../../components/detalhes/detalhes.component';
import { ProfissionaisComponent } from '../../components/profissionais/profissionais.component';
import { FidelidadeComponent } from '../../components/fidelidade/fidelidade.component';
import { MeusAgendamentosComponent } from '../../components/meus-agendamentos/meus-agendamentos.component';
import { EmpresaService } from '../../services/empresa.service';
import { Empresa } from '../../interfaces/empresa.interface';
import { CommonModule } from '@angular/common';
import { UtilService } from '../../services/util.service';

@Component({
  selector: 'app-home',
  imports: [
    ServicosComponent,
    DetalhesComponent,
    ProfissionaisComponent,
    FidelidadeComponent,
    MeusAgendamentosComponent,
    CommonModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  
})
export class HomeComponent implements OnInit{

  empresa!: Empresa;

  constructor (
    public empresaService: EmpresaService,
    public utilService: UtilService
  ) {

  }
  ngOnInit(): void {
    this.empresa = this.empresaService.buscarEmpresaBruHair();
  }
  
}
