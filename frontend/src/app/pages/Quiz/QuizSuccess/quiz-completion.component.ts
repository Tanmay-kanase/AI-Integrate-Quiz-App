import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import jsPDF from 'jspdf';
import { Router } from '@angular/router';
import html2canvas from 'html2canvas';
import * as QRCode from 'qrcode';
import { CertificateService } from '../../../services/certificate.service';
@Component({
  selector: 'app-quiz-completion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz-completion.component.html',
  styleUrls: ['./quiz-completion.component.css'],
})
export class QuizCompletionComponent implements OnInit {
  @Input() quizTitle: string = 'Quiz';
  @Input() userName: string = 'User';
  @Input() score: number = 0;
  @Input() totalQuestions: number = 0;
  @Input() quizTime: string = 'N/A';
  @Input() timeTaken: string = 'N/A';
  isDownloadingCertificate = false;
  constructor(
    private router: Router,
    private certificateService: CertificateService,
  ) {}

  ngOnInit(): void {}

  get percentage(): number {
    if (this.totalQuestions === 0) {
      return 0;
    }
    return Math.round((this.score / this.totalQuestions) * 100);
  }
  goToHome(): void {
    this.router.navigate(['/']);
  }
  async downloadCertificate() {
    if (this.isDownloadingCertificate) return;
    this.isDownloadingCertificate = true;
    try {
      await this.certificateService.download({
        userName: this.userName,
        quizTitle: this.quizTitle,
        percentage: this.percentage,
      });
    } catch (error) {
      console.error('Error generating the certificate PDF:', error);
    } finally {
      this.isDownloadingCertificate = false;
    }
  }
}
