import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-code-block',
  template: `<h2>Código:</h2>
    <pre tabindex="0" aria-label="Código do projeto"><code>{{ code() }}</code></pre>`,
  styleUrl: './code-block.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeBlock {
  readonly code = input.required<string>();
}
