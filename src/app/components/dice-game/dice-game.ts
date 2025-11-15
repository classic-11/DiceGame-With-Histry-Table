import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Roll } from '../../models/Roll';
import { RollService } from '../../service/roll';

@Component({
  selector: 'app-dice-game',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dice-game.html',
  styleUrls: ['./dice-game.css']
})
export class DiceGameComponent {
  private rollSvc = inject(RollService);
  current?: Roll;

  onRoll(): void {
    this.current = this.rollSvc.roll();
  }
}
