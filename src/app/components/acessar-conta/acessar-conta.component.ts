import { Component } from '@angular/core';
import { ValidacaoFormularioService } from '../../services/validacao-formulario.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { environment } from '../../environments/environment';
import { UtilService } from '../../services/util.service';
import { AlertService } from '../../services/alert.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-acessar-conta',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './acessar-conta.component.html',
  styleUrl: './acessar-conta.component.css'
})
export class AcessarContaComponent {
  loginForm!: FormGroup;
  fb: any;

  constructor (
    private alertService: AlertService,
    private utilService: UtilService,
    public validacaoService: ValidacaoFormularioService,
  ) {}

  ngOnInit(): void {

    this.loginForm = this.fb.group({
      celular: new FormControl("", Validators.required),
      email: new FormControl("", [Validators.required, Validators.email, Validators.pattern(environment.emailPattern)]),
    });
    

  }

  login(): void {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const celular = this.utilService.extrairNumeros(this.loginForm.controls["celular"].value);
    const email = this.loginForm.controls["email"].value;
    this.alertService.exibirLoading();

    
  }
}
