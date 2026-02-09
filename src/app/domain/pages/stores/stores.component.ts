import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Store } from '../../contracts/store';
import { StoreItemComponent } from "../../components/store-item/store-item.component";

@Component({
  selector: 'app-stores',
  standalone: true,
  imports: [CommonModule, StoreItemComponent],
  templateUrl: './stores.component.html',
  styleUrl: './stores.component.scss'
})
export class StoresComponent {
  listStores: Store[] = [
    {
      name: 'Loja 1',
      description: 'Descrição da loja 1'
    },
    {
      name: 'Loja 2',
      description: 'Descrição da loja 2'
    },
    {
      name: 'Loja 3',
      description: 'Descrição da loja 3'
    },
    {
      name: 'Loja 4',
      description: 'Descrição da loja 4'
    },
    {
      name: 'Loja 5',
      description: 'Descrição da loja 5'
    },
    {
      name: 'Loja 6',
      description: 'Descrição da loja 6'
    },
    {
      name: 'Loja 7',
      description: 'Descrição da loja 7'
    },
    {
      name: 'Loja 8',
      description: 'Descrição da loja 8'
    },
    {
      name: 'Loja 9',
      description: 'Descrição da loja 9'
    },
    {
      name: 'Loja 10',
      description: 'Descrição da loja 10'
    }
  ];
}
