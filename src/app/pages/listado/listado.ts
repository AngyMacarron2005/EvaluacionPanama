import { Component } from '@angular/core';
import { GestionApi } from '../../services/gestion-api';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listado.html',
  styleUrl: './listado.scss',
})
export class Listado {

  
  programas: any[] = [];
  pag=1;

    constructor(private gs: GestionApi) {}


    ngOnInit(): void {
      this.gs.getprogramas().subscribe({
        next: (resp: any) => {
          this.programas = resp.results;      
        },
        error: (err) => console.log("Error en consulta: ", err),
      });
    }
    verDescripcion(programas: any) {
    const url = 'https://api.tvmaze.com/search/shows?q=a' + programas.portrait_path;
    window.open(url, '_blank');
  }
  siguientePagina() {
      this.pag++;
      this.gs.getprogramas(this.pag).subscribe({
        next: (resp: any) => {
          this.programas = resp.results;
        },
        error: (err) => console.log('Error en consulta: ', err),
      });
    }
    anteriorPagina() {
      this.pag--;
      this.gs.getprogramas(this.pag).subscribe({
        next: (resp: any) => {
          this.programas = resp.results;
        },
        error: (err) => console.log('Error en consulta: ', err),
      });
    }

  

}
