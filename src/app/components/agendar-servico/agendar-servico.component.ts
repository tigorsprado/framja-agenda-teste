import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Empresa } from '../../interfaces/empresa.interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Profissional, ServicoProfissional } from '../../interfaces/profissional.interface';
import { Servico } from '../../interfaces/servico.interface';
import { CommonModule } from '@angular/common';
import { ProfissionalService } from '../../services/profissional.service';
import { ValidacaoFormularioService } from '../../services/validacao-formulario.service';
import { NomeDiaPipe } from '../../pipes/nome-dia.pipe';
import { CapitalizePipe } from '../../pipes/capitalize.pipe';
import { Horario } from '../../interfaces/horario.interface';


@Component({
  selector: 'app-agendar-servico',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    NomeDiaPipe,
    CapitalizePipe,
    
  ],
  templateUrl: './agendar-servico.component.html',
  styleUrl: './agendar-servico.component.css'
})
export class AgendarServicoComponent implements OnInit{

  @Input() servico!: Servico;
  @Input() horarios: Horario[] = [];
  empresa!: Empresa;
  form!: FormGroup;
  profissionais!: Profissional[];
  horas: string[] = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00"
  ];
  diasDaSemana: Date[] = [];
  dataSelecionada!: Date;
  

  constructor (
    private fb: FormBuilder,
    private profissionalService: ProfissionalService,
    public validacaoFormularioService: ValidacaoFormularioService
  ) {

  }

  ngOnInit(): void {

    this.gerarProximosDias();

    this.dataSelecionada = new Date();
    
    this.form = this.fb.group({
      data: ["", Validators.required],
      profissional: ["", Validators.required],
      horario: [null, Validators.required],
    });

    

    this.profissionalService.buscarProfissionaisBruHair()
    .subscribe(
      (response: Profissional[]) => {
        this.profissionais = response;
        console.log(this.profissionais);
      }
    )

    

    setTimeout(() => {
      this.gerarProximosDias();
    }, 0);

  }

  ngOnChanges(): void {
    if (this.servico) {
      this.gerarProximosDias(); // ou carregarDiasDisponiveis();
    }
  }


  gerarProximosDias(): void {
    const hoje = new Date();
    this.diasDaSemana = [];

    for (let i = 0; i <= 6; i++) {
      const data = new Date(hoje);
      data.setDate(hoje.getDate() + i);
      this.diasDaSemana.push(data);
    }

    console.log("diasDaSemana gerados:", this.diasDaSemana);
  }

  selecionarData(dia: Date): void {
    this.dataSelecionada = dia;
    // aqui você pode fazer qualquer ação após a seleção
    console.log("Data selecionada:", this.dataSelecionada);
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
  
    // enviar agendamento...
  }
  

}

