import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-social-button',
  templateUrl: './social-button.html',
  styleUrl: './social-button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialButton {
  readonly label = input.required<string>();
  readonly iconSrc = input.required<string>();
  readonly pressed = output<void>();
}
