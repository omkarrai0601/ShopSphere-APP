import { Component, inject } from '@angular/core';
import { ProductsApi } from '../../products/products.api';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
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
    this.productsApi.getCategories().pipe(catchError(() => of(null))),
  );
}
