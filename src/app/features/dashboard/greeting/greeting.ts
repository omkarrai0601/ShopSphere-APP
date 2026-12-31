import { Component, computed, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-greeting',
  styleUrl: './greeting.css',
  templateUrl: './greeting.html',
})
export class Greeting {
  private readonly hour = signal(new Date().getHours());
  protected readonly day = new Date();

  protected readonly message = computed(() => {
    const hour = this.hour();

    if (hour >= 0 && hour <= 12) {
      return 'Good Morning';
    }
    if (hour >= 12 && hour <= 17) {
      return 'Good Afternoon';
    } else {
      return 'Good Evening';
    }
  });
}
