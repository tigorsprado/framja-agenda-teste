import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Profissional } from '../interfaces/profissional.interface';

@Injectable({
  providedIn: 'root'
})
export class ProfissionalService {

  constructor(
    private http: HttpClient
  ) { }

  buscarProfissionaisBruHair(): Observable<Profissional[]> {
    const url = "../../assets/profissionais.json";
    return this.http.get<Profissional[]>(url);
  }
}
