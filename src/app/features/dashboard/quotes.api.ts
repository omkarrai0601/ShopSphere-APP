import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '../../core/http/api.token';
import { Observable } from 'rxjs';

export interface Quote {
  id: number;
  quote: string;
  author: string;
}

@Injectable({ providedIn: 'root' })
export class QuotesAPI {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  getRandom(): Observable<Quote> {
    return this.http.get<Quote>(`${this.baseUrl}/quotes/random`);
  }
}
