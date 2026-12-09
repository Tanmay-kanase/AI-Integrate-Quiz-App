// instructions.component.ts
import { CommonModule } from '@angular/common';
import { Component, Output, EventEmitter, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-instructions',
  standalone: true,
  templateUrl: './instructions.component.html',
  styleUrls: ['./instructions.component.css'], // You can add component-specific CSS here if needed
  imports: [CommonModule, FormsModule],
})
export class InstructionsComponent {
  @Input() quizTitle!: string;
  @Input() quizDescription!: string;
  @Input() quizCategory!: string;
  @Input() quizTotalQuestions!: number;
  @Input() time!: number;
  hasAcceptedInstructions: boolean = false;
  // EventEmitter to notify the parent component when the user wants to start the quiz
  @Output() quizStart: EventEmitter<void> = new EventEmitter<void>();

  constructor() {}

  /**
   * Emits an event to the parent component indicating that the user is ready to start the quiz.
   */
  async onStartQuiz(): Promise<void> {
    if (!this.hasAcceptedInstructions) {
      return;
    }

    try {
      await document.documentElement.requestFullscreen();

      this.quizStart.emit();
    } catch (error) {
      alert('Please allow Full Screen Mode to start the quiz.');
    }
  }
}
