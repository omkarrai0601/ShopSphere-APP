import { Component, inject } from '@angular/core';
import { ProductsApi } from '../../products/products.api';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-category-tiles',
  styleUrl: './category-tiles.css',
  templateUrl: './category-tiles.html',
})
export class CategoryTiles {
  private readonly productsApi = inject(ProductsApi);

  protected readonly categories = toSignal(
    this.productsApi.getCategories().pipe(
      map((list) => list.slice(0, 6)),
      catchError(() => of(null)),
    ),
  );
}
