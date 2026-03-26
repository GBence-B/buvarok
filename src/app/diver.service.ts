import { Injectable, signal } from '@angular/core';

interface Buvar {
  id: number;
  nev: string;
  kor: number;
  nem: string;
  magassag: number; // cm
}

@Injectable({
  providedIn: 'root'
})
export class DiverService {
  private mockData: Buvar[] = [
    { id: 1, nev: 'Mogyorós Zénó', kor: 32, nem: 'Férfi', magassag: 182 },
    { id: 2, nev: 'Kovács András', kor: 4, nem: 'Férfi', magassag: 175 },
    { id: 3, nev: 'Resz Eltek', kor: 99, nem: 'Nő', magassag: 168 },
    { id: 4, nev: 'Rutka Pál', kor: 32, nem: 'Férfi', magassag: 182 },
    { id: 5, nev: 'Tölgy Fia', kor: 28, nem: 'Férfi', magassag: 175 },
    { id: 6, nev: 'Két Jóreggelt(között)', kor: 88, nem: 'Nő', magassag: 170 },
    { id: 7, nev: 'Mária Débé', kor: 100, nem: 'Férfi', magassag: 185 }
  ];

  readonly buvarok = signal(this.mockData);
}

