import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Cidade } from '../Cidade';
@Component({
  selector: 'app-cidade-component',
  standalone: false,
  templateUrl: './cidade-component.html',
  styleUrl: './cidade-component.css',
})
export class CidadeComponent {

  formGroupCidade: FormGroup;
  cidade: Cidade[] = [];

  constructor(private formbuilder:FormBuilder){

      this.formGroupCidade = formbuilder.group({
    name: [''],
    Uf: [''],
    population: [''],
    area: [''],
    region: ['']
    });


  }

  save(){
    this.cidade.push(this.formGroupCidade.value);
    this.formGroupCidade.reset();
  }
}
