import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-abistudio',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './abistudio.html',
  styleUrl: './abistudio.css',
})
export class Abistudio {
productosnuevos: string[]=[
'base de maquillaje Maybelline',
    'Base de maquillaje Loreal',
    'Base de maquillaje Mac',
    'Corrector Pro Conceal',
    'Corrector Maybelline',
    'Corrector Essence',
    'bloqueador solar la Roche-Posay',
    'bloqueador solar Eucerin',
    'bloqueador solar Bioderma',
    'labial mate Dior',
    'labial Revlon',
    'labial Maybelline'
];
productosnuevo: string = "";

productosElegidos: string[] = [];

agregarProducto() {
if (this.productosnuevo.trim() !== '') {
  this.productosElegidos.push(this.productosnuevo);
    this.productosnuevo = ''; 

  }
}
}