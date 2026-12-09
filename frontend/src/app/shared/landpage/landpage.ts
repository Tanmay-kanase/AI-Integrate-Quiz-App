import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-landpage',
  imports: [RouterLink],
  templateUrl: './landpage.html',
  styleUrl: './landpage.css',
})
export class Landpage {
  constructor(private router: Router) {}

  createQuiz() {
    this.router.navigate(['/signin']);
  }
}
