import { Component, inject, signal } from '@angular/core';
import { CountrySearchInputComponent } from "../../components/country-search-input/country-search-input.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../../service/country.service';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-bycapital-page',
  imports: [CountrySearchInputComponent, CountryListComponent],
  templateUrl: './bycapital-page.component.html',
  standalone: true
})
export class BycapitalPageComponent {

  countryService = inject(CountryService);

  activatedRoute = inject(ActivatedRoute);

  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';

  query = signal(this.queryParam);

  countryResource = rxResource({
    params: () => ({
      query: this.query()
    }),
    stream: ({ params }) => { 
      if(!params.query) return of([]);

      this.router.navigate(['/country/by-capital'], {
        queryParams: {
          query: params.query
        }
      })

      return this.countryService.searchByCapital(params.query) }
  });
  // countryResourse = resource({
  //   params: () => ({
  //     query: this.query()
  //   }),
  //   loader: async( {params} ) => {
  //     if(this.query().trim() === '') return [];

  //     return await firstValueFrom( this.countryService.searchByCapital(params.query));

  //   }
  // })

  // isLoading = signal(false);
  // isError = signal<string | null>(null);
  // countries = signal<Country[]>([]);


  // onSearch(query: string) {
  //   if (this.isLoading()) return
  //   this.isLoading.set(true);
  //   this.isError.set(null);
  //   this.countryService.searchByCapital(query).subscribe({

  //     next: (value) => {

  //       this.isLoading.set(false);
  //       this.countries.set(value);
  //       console.log(value);
  //     },

  //     error: (err) => {

  //       this.isLoading.set(false);
  //       this.countries.set([]);
  //       this.isError.set(err);
  //     },


  //   })
  // }


}
