import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Abistudio } from './components/abistudio/abistudio';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule,Abistudio, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  titulo = 'Beauty studio';
textoBusqueda: string= '';

productos = [
    { nombre: 'Polvos Compactos', precio: 10, imagen: 'polvos.avif' },
    { nombre: 'Delineador Negro', precio: 15, imagen: '15.avif' },
    { nombre: "Desmaquillante Pond's", precio: 12, imagen: 'desmaquillante.webp' },
    { nombre: 'Set de Brochas Rosas', precio: 20, imagen: 'brochas.jpeg' },
    { nombre: 'Base Natural Matte Esika', precio: 25, imagen: 'BaseEsika.webp' },
    { nombre: 'Base MAC Studio Fix', precio: 45, imagen: 'BaseMac.webp' },
    { nombre: "Base L'Oreal Infallible", precio: 30, imagen: 'BaseLoreal.jpeg' },
    { nombre: 'Labial Esika Hidratante', precio: 18, imagen: 'labialesika.webp' },
    { nombre: 'Labial Maybelline SuperStay', precio: 22, imagen: 'labialmaybelline.png' },
    { nombre: 'Labial Dior Addict', precio: 50, imagen: 'labialdior.webp' }
  ];

  get productosFiltrados() {
  const busqueda = this.textoBusqueda.toLowerCase().trim();

  // 1. Si el buscador está VACÍO:
  if (busqueda === '') {
    // Retornamos solo los productos que NO sean bases ni labiales
    return this.productos.filter(p => 
      !p.nombre.toLowerCase().includes('base') && 
      !p.nombre.toLowerCase().includes('labial')
    );
  }

  // 2. Si el usuario está BUSCANDO algo:
  // Retornamos cualquier producto que coincida con lo que escribió
  return this.productos.filter(p =>
    p.nombre.toLowerCase().includes(busqueda)
  );
}
}