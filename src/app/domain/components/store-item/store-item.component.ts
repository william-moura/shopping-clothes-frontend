import { Component, Input } from '@angular/core';
import { Store } from '../../contracts/store';

@Component({
  selector: 'app-store-item',
  standalone: true,
  imports: [],
  templateUrl: './store-item.component.html',
  styleUrl: './store-item.component.scss'
})
export class StoreItemComponent {
  @Input() store: Store;

  constructor() {
    this.store = {};
  }
}
