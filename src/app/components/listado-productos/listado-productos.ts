import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Buscador } from '../buscador/buscador';

@Component({
  selector: 'app-listado-productos',
  standalone: true,
  imports: [CommonModule,Buscador],
  templateUrl: './listado-productos.html',
  styleUrls: ['./listado-productos.css']
})
export class ListadoProductosComponent implements OnInit {
  productos: any[] = [];
  categorias: any[] = [];

  // Filtros activos
  textoBusqueda: string = '';
  categoriaSeleccionada: number = 0; // 0 significa "Todas"

  private apiUrl = 'https://localhost:7094/api/products';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.obtenerProductos();
  }

  obtenerProductos() {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.productos = data;
        this.extraerCategorias();
      },
      error: (err) => console.error('Error al obtener productos', err)
    });
  }

  // Extrae las categorías existentes directamente del JSON de productos
  extraerCategorias() {
    const deProductos = this.productos.map(p => p.category).filter(c => c != null);
    this.categorias = Array.from(new Map(deProductos.map(c => [c.categoryId, c])).values());
  }

  // Filtrado reactivo combinado para el HTML
  get productosFiltrados() {
    return this.productos.filter(p => {
      const cumpleNombre = p.name.toLowerCase().includes(this.textoBusqueda.toLowerCase());
      const cumpleCategoria = this.categoriaSeleccionada === 0 || p.categoryId === this.categoriaSeleccionada;
      return cumpleNombre && cumpleCategoria;
    });
  }

  seleccionarCategoria(id: number) {
    this.categoriaSeleccionada = id;
  }

  actualizarBusqueda(texto: string) {
    this.textoBusqueda = texto;
  }
}
