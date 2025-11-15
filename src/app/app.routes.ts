import { Routes } from '@angular/router';
import { DiceGameComponent } from './components/dice-game/dice-game';
import { RollHistoryComponent } from './components/roll-history/roll-history';

export const routes: Routes = [
  { path: '', component: DiceGameComponent },
  { path: 'history', component: RollHistoryComponent },
  { path: '**', redirectTo: '' }
];
