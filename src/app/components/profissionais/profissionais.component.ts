import { Component, OnInit } from '@angular/core';
import { Profissional } from '../../interfaces/profissional.interface';
import { ProfissionalService } from '../../services/profissional.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profissionais',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './profissionais.component.html',
  styleUrl: './profissionais.component.css'
})
export class ProfissionaisComponent implements OnInit {

  profissionais!: Profissional[];
  profissionaisFiltro!: Profissional[];
  termoBusca!: string;
  constructor(private profissionalService: ProfissionalService) {
 
  }
  
  ngOnInit(): void {
    this.profissionalService.buscarProfissionaisBruHair()
    .subscribe(
      (response: Profissional[]) => {
        this.profissionais = response;
        this.profissionaisFiltro = response;
        console.log(this.profissionais);
      }
    )
  }

  filtrarServicos(): void {

    if(this.termoBusca) {
      this.profissionaisFiltro = this.profissionais.filter(x =>
        x.nome.toLowerCase().includes(this.termoBusca.toLowerCase())
      );      
    console.log(this.termoBusca);
    } else {
      this.profissionaisFiltro = this.profissionais;
    }
  }
  

  
}
