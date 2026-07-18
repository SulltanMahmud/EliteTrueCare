import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-elite-true-care-page',
  imports: [RouterLink],
    templateUrl: './elite-true-care.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EliteTrueCarePageComponent {}
