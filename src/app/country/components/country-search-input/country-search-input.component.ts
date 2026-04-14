import { ChangeDetectionStrategy, Component, effect, input, linkedSignal, output, signal } from '@angular/core';
import { timeout } from 'rxjs';

@Component({
  selector: 'app-country-search-input',
  imports: [],
  templateUrl: './country-search-input.component.html',
  standalone: true,
})
export class CountrySearchInputComponent {

  placeholder = input();

  value = output<string>();

  initialValue = input<string>();

  inputValue = linkedSignal<string>(() => this.initialValue() ?? '');


  debounceEffect = effect((onCleanup) => {
    const value = this.inputValue();

    const timeout = setTimeout(() => {
      this.value.emit(value);
    }, 500);

    onCleanup(() => {
      clearTimeout(timeout);
    });

  })

}