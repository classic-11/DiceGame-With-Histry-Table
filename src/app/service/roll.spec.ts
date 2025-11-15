import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Roll } from '../models/Roll';

@Injectable({ providedIn: 'root' })
export class RollService {
  private _history = new BehaviorSubject<Roll[]>([]);
  readonly history$ = this._history.asObservable();

  roll(): Roll {
    const d1 = this.rand();
    const d2 = this.rand();
    const entry: Roll = {
      die1: d1,
      die2: d2,
      sum: d1 + d2,
      time: new Date().toISOString()
    };
    this._history.next([entry, ...this._history.value]);
    return entry;
  }

  clear(): void {
    this._history.next([]);
  }

  private rand(): number {
    return Math.floor(Math.random() * 6) + 1;
  }
}
