import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';

import { Input } from '../../atoms/input/input';
import { Tag } from '../../atoms/tag/tag';
import { addTags } from './add-tags';

/** Enter ou vírgula adiciona a tag; o chip remove. */
@Component({
  selector: 'app-tag-input',
  imports: [Input, Tag],
  templateUrl: './tag-input.html',
  styleUrl: './tag-input.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagInput {
  readonly inputId = input.required<string>();
  readonly max = input(5);
  readonly maxLength = input(30);
  readonly tags = model<string[]>([]);
  /** Texto digitado que ainda não virou tag. */
  readonly draft = model('');

  protected readonly full = computed(() => this.tags().length >= this.max());

  protected type(event: Event): void {
    const field = event.target as HTMLInputElement;
    if (field.value.includes(',')) {
      this.add(field.value);
      field.value = '';
    } else {
      this.draft.set(field.value);
    }
  }

  /** O Enter não pode enviar o formulário em volta. */
  protected confirm(event: Event): void {
    event.preventDefault();
    const field = event.target as HTMLInputElement;
    if (!this.full()) {
      this.add(field.value);
      field.value = '';
    }
  }

  protected remove(tag: string): void {
    this.tags.update((tags) => tags.filter((other) => other !== tag));
  }

  private add(text: string): void {
    this.tags.update((tags) => addTags(tags, text, this.max()));
    this.draft.set('');
  }
}
