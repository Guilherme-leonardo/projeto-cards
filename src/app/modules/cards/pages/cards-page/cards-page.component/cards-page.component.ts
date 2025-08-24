import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CardsService } from '../../../../../shared/services/cards.service';
import { CardItem } from '../../../../../shared/models/card.model';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { NavBarComponent } from "../../../../features/nav-bar.component/nav-bar.component";

@Component({
  selector: 'app-cards-page',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule, MatIconModule, NavBarComponent,
  ],
  templateUrl: './cards-page.component.html',
  styleUrls: ['./cards-page.component.scss'],
})
export class CardsPageComponent {
  private cards = inject(CardsService);

  // estado
  items = signal<CardItem[]>([]);
  isLoading = signal<boolean>(true);
  error = signal<string | null>(null);

  // ordenação/filtro
  order = signal<'az' | 'za' | 'newest'>('newest');
  search = new FormControl<string>('', { nonNullable: true });

  // paginação
  page = signal<number>(1); // começa na pagina 1
  pageSize = 4; //quantidade de card por pagina

  constructor() {
    // filtro de texto com debounce
    this.search.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.page.set(1); // sempre volta pra página 1 ao pesquisar
      this.reload();
    });

    // primeira carga
    this.reload();
  }

  async reload() {
    this.isLoading.set(true);
    this.error.set(null);

    try {
      const items = await this.cards.fetchAll({
        order: this.order(),
        search: this.search.value
      });
      console.log('Cards carregados do Firestore:', items);
      this.items.set(items);
      this.page.set(1); // volta para a primeira página sempre que recarregar
    } catch (e: any) {
      console.error('Erro ao carregar cards:', e);
      this.error.set(e?.message ?? 'Falha ao carregar');
    } finally {
      this.isLoading.set(false);
    }
  }

  // paginação calculada
  get paginatedItems() {
    const start = (this.page() - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.items().slice(start, end);
  }

  onNextPage() {
    if (this.page() * this.pageSize < this.items().length) {
      this.page.update(p => p + 1);
    }
  }

  onPrevPage() {
    if (this.page() > 1) {
      this.page.update(p => p - 1);
    }
  }

  onChangeOrder(val: 'az' | 'za' | 'newest') {
    this.order.set(val);
    this.page.set(1); // volta pra primeira página
    this.reload();
  }
}
