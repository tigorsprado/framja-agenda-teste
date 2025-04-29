import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-fidelidade',
  imports: [
    CommonModule
  ],
  templateUrl: './fidelidade.component.html',
  styleUrl: './fidelidade.component.css'
})
export class FidelidadeComponent {
  itens: any = [
    {
      data: "2025-03-01",
      utilizado: true
    },
    {
      data: "2025-03-01",
      utilizado: true
    },
    {
      data: "2025-03-01",
      utilizado: true
    },
    {
      data: "2025-03-01",
      utilizado: true
    },
    {
      data: "2025-03-01",
      utilizado: true
    },
    {
      data: "2025-03-01",
      utilizado: true
    },
    {
      data: "2025-03-01",
      utilizado: false
    },
    {
      data: "2025-03-01",
      utilizado: false
    },
    {
      data: "2025-03-01",
      utilizado: false
    }

  ];

}
