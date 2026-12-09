import { Component } from '@angular/core';
import { HeroComponent } from '../../shared/hero/hero.component';
import { QuizzesComponent } from '../../shared/quizzes/quizzes.component';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [QuizzesComponent, HeroComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
