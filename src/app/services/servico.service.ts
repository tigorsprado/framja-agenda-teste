import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Servico } from '../interfaces/servico.interface';

@Injectable({
  providedIn: 'root'
})
export class ServicoService {

  constructor(
    private http: HttpClient
  ) { }

  buscarServicosBruHair(): Observable<Servico[]> {
    const url = "../../assets/servicos.json";
    return this.http.get<Servico[]>(url);
  }
}
