import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { Quote } from '../quotes.api';

@Component({
  imports: [],
  selector: 'app-quote-card',
  styleUrl: './quote-card.css',
  templateUrl: './quote-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuoteCard {
  readonly quote = input<Quote | null | undefined>(null);
}
