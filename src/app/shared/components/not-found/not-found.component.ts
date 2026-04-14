import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

@Component({
  selector: 'app-not-found',
  imports: [],
  templateUrl: './not-found.component.html',
  standalone: true
})
export class NotFoundComponent {

  location = inject(Location);

  getBack(){
    this.location.back();
  }

 }
