import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

@Component({
  imports: [RouterLink],
  selector: 'app-not-found',
  styleUrl: './not-found.page.css',
  templateUrl: './not-found.page.html',
})
export class NotFoundPage {
  private readonly location = inject(Location);
  private readonly route = inject(ActivatedRoute);

  protected readonly path = toSignal(
    this.route.url.pipe(map((segment) => '/' + segment.join('/'))),
    { initialValue: '' },
  );

  protected goBack(): void {
    this.location.back();
  }
}
