import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { applyServerErrors } from '../../../../shared/forms/apply-server-errors';
import { controlError } from '../../../../shared/forms/control-error';
import { ApiError } from '../../../../shared/http/api-error';
import { Alert } from '../../../../shared/ui/atoms/alert/alert';
import { Button } from '../../../../shared/ui/atoms/button/button';
import { Icon } from '../../../../shared/ui/atoms/icon/icon';
import { Input } from '../../../../shared/ui/atoms/input/input';
import { Thumbnail } from '../../../../shared/ui/atoms/thumbnail/thumbnail';
import { FormField } from '../../../../shared/ui/molecules/form-field/form-field';
import { addTags } from '../../../../shared/ui/molecules/tag-input/add-tags';
import { TagInput } from '../../../../shared/ui/molecules/tag-input/tag-input';
import { NewPost } from '../../models/new-post';

const MAX_TAGS = 5;
const IMAGE_URL = /^https?:\/\/\S+$/i;

@Component({
  selector: 'app-publish-form',
  imports: [ReactiveFormsModule, Alert, Button, FormField, Icon, Input, TagInput, Thumbnail],
  templateUrl: './publish-form.html',
  styleUrl: './publish-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PublishForm {
  readonly pending = input(false);
  readonly error = input<ApiError | null>(null);
  readonly submitted = output<NewPost>();
  readonly discarded = output<void>();

  protected readonly controlError = controlError;
  protected readonly maxTags = MAX_TAGS;

  protected readonly messages = {
    title: {
      required: 'Informe o nome do projeto.',
      pattern: 'Informe o nome do projeto.',
      maxlength: 'O nome deve ter no máximo 120 caracteres.',
    },
    description: {
      required: 'Descreva o projeto.',
      pattern: 'Descreva o projeto.',
      maxlength: 'A descrição deve ter no máximo 1000 caracteres.',
    },
    code: { maxlength: 'O código deve ter no máximo 20000 caracteres.' },
    thumbnailUrl: {
      pattern: 'Informe uma URL que comece com http:// ou https://.',
      maxlength: 'A URL deve ter no máximo 2048 caracteres.',
    },
  };

  protected readonly form = inject(NonNullableFormBuilder).group({
    title: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(120)]],
    description: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(1000)]],
    code: ['', Validators.maxLength(20000)],
    thumbnailUrl: ['', [Validators.pattern(IMAGE_URL), Validators.maxLength(2048)]],
  });

  protected readonly tags = signal<string[]>([]);
  protected readonly tagDraft = signal('');

  private readonly imageUrl = toSignal(this.form.controls.thumbnailUrl.valueChanges, {
    initialValue: '',
  });
  protected readonly preview = computed(() =>
    IMAGE_URL.test(this.imageUrl()) ? this.imageUrl() : null,
  );

  /** O servidor nomeia o erro de uma tag como `tags[0]`. */
  protected readonly tagsError = computed(() => {
    const fields = Object.entries(this.error()?.fields ?? {});
    return fields.find(([name]) => name.startsWith('tags'))?.[1] ?? null;
  });

  constructor() {
    effect(() => applyServerErrors(this.form, this.error()?.fields ?? {}));
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { title, description, code, thumbnailUrl } = this.form.getRawValue();
    this.submitted.emit({
      title: title.trim(),
      description: description.trim(),
      code: code.trim() ? code : null,
      thumbnailUrl: thumbnailUrl || null,
      tags: addTags(this.tags(), this.tagDraft(), MAX_TAGS),
    });
  }
}
