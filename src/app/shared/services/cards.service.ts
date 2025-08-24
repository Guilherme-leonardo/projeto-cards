import { Injectable, inject } from '@angular/core';
import { Firestore, collection, query, orderBy, getDocs, where } from '@angular/fire/firestore';
import { CollectionReference, DocumentData } from 'firebase/firestore';
import { CardItem } from '../models/card.model';

@Injectable({ providedIn: 'root' })
export class CardsService {
  private fs = inject(Firestore);
  private colRef: CollectionReference<DocumentData>;

  constructor() {
    this.colRef = collection(this.fs, 'cards');
  }

  // Busca todos os cards (sem paginação)
  async fetchAll(opts: {
    order: 'az' | 'za' | 'newest';
    search?: string;
  }): Promise<CardItem[]> {
    console.log('jdhgjdgh');

   const q = query(this.colRef, orderBy('title', 'asc'));
    const snap = await getDocs(q);
    let items = snap.docs.map(d => ({ id: d.id, ...d.data() } as CardItem));

    // se o usuário pediu "newest", ordena client-side por createdAt (quando existir)
    if (opts.order === 'newest') {
      items = items.sort((a,  b) => {
        const da = (a as any).createdAt ?? 0;
        const db = (b as any).createdAt ?? 0;
        return db - da; // mais recentes primeiro
      });
    } else if (opts.order === 'za') {
      items = items.sort((a, b) => a.title.localeCompare(b.title)).reverse();
    } else {
      items = items.sort((a, b) => a.title.localeCompare(b.title));
    }

    console.log(items);
    

    // filtro client-side por texto (título/descrição)
    if (opts.search && opts.search.trim()) {
      const s = opts.search.toLowerCase();
      items = items.filter(i =>
        (i.title + ' ' + i.description).toLowerCase().includes(s)
      );
    }

    return items;
  }
}
