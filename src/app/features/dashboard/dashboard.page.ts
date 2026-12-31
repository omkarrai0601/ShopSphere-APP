import { Component, inject } from '@angular/core';
import { QuoteCard } from './quote-card/quote-card';
import { QuotesAPI } from './quotes.api';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { Greeting } from './greeting/greeting';
import { CategoryTiles } from './category-tiles/category-tiles';
import { RouterLink } from '@angular/router';

@Component({
  imports: [QuoteCard, Greeting, CategoryTiles, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.page.css',
  templateUrl: './dashboard.page.html',
})
export class DashboardPage {
  private readonly quotesAPI = inject(QuotesAPI);
  quote = toSignal(this.quotesAPI.getRandom().pipe(catchError(() => of(null))));
}
