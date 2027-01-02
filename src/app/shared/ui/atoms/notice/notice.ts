import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Aviso curto e passageiro; some quando fica sem texto. */
@Component({
  selector: 'app-notice',
  template: '<ng-content />',
  styleUrl: './notice.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'status' },
})
export class Notice {}
