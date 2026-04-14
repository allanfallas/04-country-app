import { Component, inject, resource, signal } from '@angular/core';
import { CountrySearchInputComponent } from "../../components/country-search-input/country-search-input.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../../service/country.service';
import { asyncScheduler, scheduled } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-bycountry-page',
  imports: [CountrySearchInputComponent, CountryListComponent],
  templateUrl: './bycountry-page.component.html',
  standalone: true,
})
export class BycountryPageComponent {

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
      if (!params.query) return scheduled([[]], asyncScheduler);

      this.router.navigate(['/country/by-country'], {
        queryParams: {
          query: this.query()
        }
      })

      return this.countryService.searchByCountry(params.query)
    }
  });

}
