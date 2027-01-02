import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { UserBadge } from '../../../../shared/ui/molecules/user-badge/user-badge';
import { Comment, CommentSubmission } from '../../models/comment';
import { CommentForm } from '../comment-form/comment-form';

@Component({
  selector: 'app-comment-section',
  imports: [CommentForm, NgTemplateOutlet, RouterLink, UserBadge],
  templateUrl: './comment-section.html',
  styleUrl: './comment-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { tabindex: '-1' },
})
export class CommentSection {
  readonly comments = input.required<Comment[]>();
  readonly authenticated = input.required<boolean>();
  /** Para onde voltar depois do login. */
  readonly returnUrl = input.required<string>();
  readonly submitted = output<CommentSubmission>();

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  private readonly expanded = signal<ReadonlySet<number>>(new Set());
  /** Comentário (raiz ou resposta) com o formulário de resposta aberto. */
  protected readonly replyingTo = signal<number | null>(null);

  focus(): void {
    this.element.nativeElement.scrollIntoView({ behavior: 'smooth' });
    this.element.nativeElement.focus({ preventScroll: true });
  }

  protected isExpanded(id: number): boolean {
    return this.expanded().has(id);
  }

  protected toggleReplies(id: number): void {
    this.expanded.update((ids) => {
      const next = new Set(ids);
      if (!next.delete(id)) {
        next.add(id);
      }
      return next;
    });
  }

  protected toggleReplyForm(id: number): void {
    this.replyingTo.update((current) => (current === id ? null : id));
  }

  protected send(submission: CommentSubmission): void {
    this.submitted.emit({
      ...submission,
      done: (sent) => {
        submission.done(sent);
        const { parentId } = submission;
        if (sent && parentId) {
          this.expanded.update((ids) => new Set(ids).add(parentId));
          this.replyingTo.set(null);
        }
      },
    });
  }
}
