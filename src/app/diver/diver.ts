import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DiverService } from '../diver.service';

interface Buvar {
  id: number;
  nev: string;
  kor: number;
  nem: string;
  magassag: number;
}

@Component({
  selector: 'app-diver',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './diver.html',
  styleUrl: './diver.css',
})
export class Diver {
  private diverService = inject(DiverService);
  readonly allBuvarok = this.diverService.buvarok;

  nevFilter = signal('');

  readonly filteredBuvarok = computed(() => {
    const filter = this.nevFilter().toLowerCase().trim();
    if (filter === '') return this.allBuvarok();
    return this.allBuvarok().filter(b => b.nev.toLowerCase().includes(filter));
  });
}

