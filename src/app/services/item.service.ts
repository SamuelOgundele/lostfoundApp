import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable } from 'rxjs';

export interface LostFoundItem {
  id?: string;
  title: string;
  description: string;
  type: 'lost' | 'found';
  date: any;
  userId: string;
  photo?: string; 
}

@Injectable({
  providedIn: 'root'
})
export class ItemService {

  constructor(private firestore: AngularFirestore) {}

  // Add new item 
  addItem(item: LostFoundItem): Promise<any> {
    return this.firestore.collection('items').add(item);
  }

  // Get all items 
  getItems(): Observable<LostFoundItem[]> {
    return this.firestore.collection<LostFoundItem>('items', ref => ref.orderBy('date', 'desc'))
      .valueChanges({ idField: 'id' });
  }

  // Get single item 
  getItem(id: string): Observable<LostFoundItem | undefined> {
    return this.firestore.collection<LostFoundItem>('items').doc(id).valueChanges();
  }

  // 🔹 Delete item by ID 
  deleteItem(id: string): Promise<void> {
    return this.firestore.collection('items').doc(id).delete();
  }
}


