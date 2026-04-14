import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Country } from '../../../../interfaces/country.interface';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-country-information',
  imports: [DecimalPipe],
  templateUrl: './country-information.component.html',
  standalone: true,
})
export class CountryInformationComponent { 

  country = input.required<Country>();

}
