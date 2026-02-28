import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';
import { Observable, from } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class FirebaseService {
    private firestore = inject(Firestore);

    sendContactMessage(data: any): Observable<any> {
        const contactsCollection = collection(this.firestore, 'contacts');
        return from(addDoc(contactsCollection, {
            ...data,
            timestamp: new Date()
        }));
    }
}
