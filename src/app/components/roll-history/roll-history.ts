import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Roll } from '../../models/Roll';
import { RollService } from '../../service/roll';

@Component({
  selector: 'app-roll-history',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  templateUrl: './roll-history.html',
  styleUrls: ['./roll-history.css']
})
export class RollHistoryComponent implements OnInit, OnDestroy {
  private rollSvc = inject(RollService);

  rows: Roll[] = [];
  sub?: Subscription;

  ngOnInit(): void {
    this.sub = this.rollSvc.history$.subscribe((h: Roll[]) => {
      this.rows = h;
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  trackByIndex(i: number): number { return i; }

  clear(): void { this.rollSvc.clear(); }
}
