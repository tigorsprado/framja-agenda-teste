import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'nomeDia'
})
export class NomeDiaPipe implements PipeTransform {

  transform(diaDaSemana: number): string {

    let nomeDia!: string;

    if (diaDaSemana === 0 || diaDaSemana === 7)
      nomeDia = "Domingo";
    if (diaDaSemana === 1)
      nomeDia = "Segunda-Feira";
    if (diaDaSemana === 2)
      nomeDia = "Terça-Feira"
    if (diaDaSemana === 3)
      nomeDia = "Quarta-Feira"
    if (diaDaSemana === 4)
      nomeDia = "Quinta-Feira"
    if (diaDaSemana === 5)
      nomeDia = "Sexta-Feira";
    if (diaDaSemana === 6)
      nomeDia = "Sábado";


    return nomeDia;
  }

}
