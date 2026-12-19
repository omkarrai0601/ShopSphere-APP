import { Component, inject } from '@angular/core';
import { QuoteCard } from './quote-card/quote-card';
import { QuotesAPI } from './quotes.api';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

@Component({
  imports: [QuoteCard],
  selector: 'app-dashboard',
  styleUrl: './dashboard.page.css',
  templateUrl: './dashboard.page.html',
})
export class DashboardPage {
  private readonly quotesAPI = inject(QuotesAPI);
  quote = toSignal(this.quotesAPI.getRandom().pipe(catchError(() => of(null))));
}
