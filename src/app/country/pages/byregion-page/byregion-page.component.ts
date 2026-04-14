import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CountrySearchInputComponent } from "../../components/country-search-input/country-search-input.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../../service/country.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { asyncScheduler, scheduled } from 'rxjs';

@Component({
  selector: 'app-byregion-page',
  imports: [CountrySearchInputComponent, CountryListComponent],
  templateUrl: './byregion-page.component.html',
  standalone: true,
})
export class ByregionPageComponent {

  countryService = inject(CountryService);
  serviceRegions = signal(this.countryService.regions);
  selectedRegion = signal<string>('');

  selectRegion(region: string) {
    this.selectedRegion.set(region);
  };

  countrySource = rxResource({
    params: () => ({
      query: this.selectedRegion()
    }),
    stream: ({ params }) => {
      if(params.query == '') return scheduled([[]], asyncScheduler)
      return this.countryService.searchByRegion(params.query)
    },
  })

}
