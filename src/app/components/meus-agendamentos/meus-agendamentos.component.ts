import { Component, OnInit } from '@angular/core';
import { Agendamento } from '../../interfaces/agendamento.interface';
import { AgendamentoService } from '../../services/agendamento.service';
import { CommonModule } from '@angular/common';
import { UtilService } from '../../services/util.service';

@Component({
  selector: 'app-meus-agendamentos',
  imports: [
    CommonModule
  ],
  templateUrl: './meus-agendamentos.component.html',
  styleUrl: './meus-agendamentos.component.css'
})
export class MeusAgendamentosComponent implements OnInit {

  agendamentos!: Agendamento[];
  constructor(
    private AgendamentoService: AgendamentoService,
    public utilService: UtilService
  ) {
    
  }

  ngOnInit(): void {
      this.AgendamentoService.buscarAgendamentos()
      .subscribe(
        (response: Agendamento[]) => {
          this.agendamentos = response;
          console.log(this.agendamentos);
        }
      )
  }

  obterNomeDoDia(data: string): string {

    const diaDaSemana = this.utilService.obterDiaDaSemana(data);

    switch (diaDaSemana) {
      case 0:
        return "Domingo";
      case 1:
        return "Segunda-Feira";
      case 2:
        return "Terça-Feita";
      case 3:
        return "Quarta-Feira";
      case 4:
        return "Quinta-Feira";
      case 5:
        return "Sexta-Feira";
      case 6:
        return "Sábado";
      default:
        return "";
    }

  }

}
