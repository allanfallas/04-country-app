import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map, of } from 'rxjs';
import { CountryService } from '../../../service/country.service';
import { NotFoundComponent } from '../../../shared/components/not-found/not-found.component';
import { CountryInformationComponent } from './country-information/country-information/country-information.component';

@Component({
  selector: 'app-country-page',
  imports: [NotFoundComponent, CountryInformationComponent],
  templateUrl: './country-page.component.html',
  standalone: true,
})
export class CountryPageComponent { 

  countryService = inject(CountryService);
  
  queryParam = toSignal(

    inject(ActivatedRoute).params.pipe(map((params) => params['query']))

  )

  contryCode = inject(ActivatedRoute).snapshot.params['query'];

  countryResource = rxResource({
    params: () => ({ 
      query: this.contryCode
    }),
    stream: ({params}) => {
      if(!params.query) return of([])
      return this.countryService.searchCountryByAlphaCode(params.query);
    }

  })

  

}
