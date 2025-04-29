import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Agendamento } from '../interfaces/agendamento.interface';

@Injectable({
  providedIn: 'root'
})
export class AgendamentoService {

  constructor(private http: HttpClient) {}

  buscarAgendamentos(): Observable<Agendamento[]> {
    const url = "../../assets/agendamentos.json";
    return this.http.get<Agendamento[]>(url);
  }


}
