import { Injectable } from '@angular/core';
import { FormGroup, ValidationErrors } from '@angular/forms';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ValidacaoFormularioService {

  constructor() { }

  invalidaFormControl(formulario: FormGroup, formControlName: string, subFormControlName: string = null!) {

    var formControl = formulario.get(formControlName);

    if (subFormControlName)
      formControl = formControl!.get(subFormControlName);

    return formControl!.touched && formControl!.invalid || formControl!.value == "<p></p>";

  }

  invalidaSubFormControl(formulario: FormGroup, formGroup: string, formControlName: any) {

    var formControl = formulario.get(formGroup)!.get(formControlName);

    return formControl!.touched && formControl!.invalid;

  }


  obterErroFormControl(formulario: FormGroup, formControlName: string, subFormControlName: string = null!) {

    var formControl = formulario.get(formControlName);

    if (subFormControlName)
      formControl = formulario.get(subFormControlName);


    if (formControl!.hasError('required')) {
      return 'Preenchimento obrigatório.';
    }

    if (formControl!.hasError('min')) {
      return `O valor está abaixo do valor mínimo.`;
    }

    if (formControl!.hasError('max')) {
      return `O valor está acima do valor máximo.`;
    }

    if (formControl!.hasError('minlength')) {
      return `Digite pelo menos ${formControl!.errors!['minlength'].requiredLength} caracteres.`;
    }

    if (formControl!.hasError('minlength')) {
      return 'Digite pelo 2 caracteres.';
    }

    if (formControl!.hasError('email')) {
      return 'Digite um email válido.';
    }

    if (formControl!.hasError('mask') && 
        (formControl!.errors!["mask"].requiredMask == "(00) 0000-0000" || formControl!.errors!["mask"].requiredMask == "(00) 00000-0000")) {
      return 'Digite um número de celular válido.';
    }

    if (formControl!.hasError('pattern')) {

      if (formControl!.errors!['pattern'].requiredPattern.indexOf(environment.emailPattern) > -1)
        return 'Digite um email válido.';
    }

    if (formControl!.hasError('dataNascimentoMaiorIdade')) {
      return formControl!.getError('dataNascimentoMaiorIdade').mensagem;
    }
    
    if (formControl!.hasError('senhasNaoIguais')) {
      return 'As senhas precisam ser iguais';
    }

    return '';
  }
  
  public marcarFormComoTouched(formGroup: FormGroup) {
    (<any>Object).values(formGroup.controls).forEach((control: FormGroup) => {
      
      control.markAsTouched();

      if (control.controls) {
        this.marcarFormComoTouched(control);
      }
    });
  }

  public checarDoisValoresIguais(senha1: string, senha2: string) {

    return (formGroup: FormGroup): ValidationErrors | null => {

      const value1 = formGroup.controls[senha1]?.value;
      const value2 = formGroup.controls[senha2]?.value;

      if (value1 !== value2) {

        const error = { senhasNaoIguais: true };

        formGroup.controls[senha2].setErrors(error)
        return error;

      }

      formGroup.controls[senha2].setErrors(null)
      return null;

    }

  }



}


