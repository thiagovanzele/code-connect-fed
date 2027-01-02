import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { controlError } from '../../../../shared/forms/control-error';
import { Button } from '../../../../shared/ui/atoms/button/button';
import { Input } from '../../../../shared/ui/atoms/input/input';
import { FormField } from '../../../../shared/ui/molecules/form-field/form-field';
import { CommentSubmission } from '../../models/comment';

@Component({
  selector: 'app-comment-form',
  imports: [ReactiveFormsModule, Button, FormField, Input],
  templateUrl: './comment-form.html',
  styleUrl: './comment-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CommentForm {
  readonly fieldId = input.required<string>();
  readonly label = input('Novo comentário');
  /** Comentário raiz, quando o formulário é de resposta. */
  readonly parentId = input<number>();
  readonly submitted = output<CommentSubmission>();

  protected readonly controlError = controlError;
  protected readonly messages = {
    required: 'Escreva o comentário.',
    pattern: 'Escreva o comentário.',
    maxlength: 'O comentário deve ter no máximo 1000 caracteres.',
  };

  protected readonly content = inject(NonNullableFormBuilder).control('', [
    Validators.required,
    Validators.pattern(/\S/),
    Validators.maxLength(1000),
  ]);
  protected readonly pending = signal(false);

  protected submit(event: Event): void {
    event.preventDefault();
    if (this.content.invalid) {
      this.content.markAsTouched();
      return;
    }

    this.pending.set(true);
    this.submitted.emit({
      content: this.content.value.trim(),
      parentId: this.parentId(),
      done: (sent) => {
        this.pending.set(false);
        if (sent) {
          this.content.reset();
        }
      },
    });
  }
}
