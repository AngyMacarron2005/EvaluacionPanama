import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class GestionApi {
  
  private urlBase = 'https://api.tvmaze.com/';

  constructor(private http: HttpClient) {}

  getprogramas(pag:Number=1) {
    return this.http.get<any>(this.urlBase + `/characters?page=${pag}`).pipe(
      map((resp: any) => {
        return {
          ...resp,
          results: resp.results.map((p: any) => ({
            ...p,
            image: 'https://cdn.thesimpsonsapi.com/api/' + p.portrait_path
          }))
        };
      })
    );
  }
}
