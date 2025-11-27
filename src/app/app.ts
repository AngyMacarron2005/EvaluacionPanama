import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { GestionApi } from '../app/services/gestion-api';
import { CommonModule, NgForOf } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, NgForOf],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('EvaluacionPanama');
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
