import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import * as QRCode from 'qrcode';

export interface CertificateData {
  userName: string;
  quizTitle: string;
  percentage: number;
  issuedAt?: string | Date; // defaults to today
  certificateId?: string; // e.g. attemptId, so re-downloads keep the same ID
}

@Injectable({ providedIn: 'root' })
export class CertificateService {
  private readonly fontUrl =
    'https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Playfair+Display:wght@700&display=swap';

  private escape(value: string): string {
    return value.replace(
      /[&<>"']/g,
      (c) =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
        })[c]!,
    );
  }

  async download(data: CertificateData): Promise<void> {
    const userName = this.escape(data.userName || 'User');
    const quizTitle = this.escape(data.quizTitle || 'Quiz');
    const issuedOn = new Date(data.issuedAt ?? Date.now()).toLocaleDateString();

    // --- Unique ID + QR code ---
    const initials = (data.userName || 'U')
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .toUpperCase();
    const suffix = data.certificateId
      ? data.certificateId.slice(-8)
      : String(Date.now());
    const uniqueId = `${initials}-${suffix}`;
    const verificationUrl = `https://your-website.com/verify?id=${uniqueId}`; // change this

    let qrCodeDataUrl = '';
    try {
      qrCodeDataUrl = await QRCode.toDataURL(verificationUrl, {
        width: 120,
        margin: 1,
        color: { dark: '#0D2A4C', light: '#0000' },
      });
    } catch (err) {
      console.error('Failed to generate QR Code', err);
    }

    // --- Off-screen wrapper ---
    const wrapper = document.createElement('div');
    wrapper.style.position = 'absolute';
    wrapper.style.left = '-9999px';
    wrapper.style.top = '0';

    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = this.fontUrl;

    wrapper.innerHTML = `
      <div id="certificate" style="width: 1100px; height: 750px; background-color: #f8f9fa; display: flex; font-family: 'Lato', sans-serif; color: #333; border: 1px solid #dee2e6;">
        <div style="width: 250px; background-color: #0D2A4C; display: flex; flex-direction: column; justify-content: flex-start; align-items: center; padding: 50px 0;">
          <img src="/logo.png" alt="Logo" style="width: 150px;">
          <h3 style="color: #ffffff; text-align: center; margin-top: 10px; font-size: 16px;">AI Integrated Quiz App</h3>
        </div>
        <div style="flex-grow: 1; padding: 60px; position: relative; display: flex; flex-direction: column;">
          <img src="/seal.svg" alt="Seal" style="position: absolute; top: 20px; right: 20px; width: 100px; opacity: 0.8;">
          <h1 style="font-family: 'Playfair Display', serif; font-size: 48px; color: #3A4750; margin: 0; text-align: center;">
            Certificate of Completion
          </h1>
          <p style="text-align: center; font-size: 18px; margin-top: 25px; color: #555;">This certificate is proudly presented to</p>
          <h2 style="font-family: 'Playfair Display', serif; font-size: 40px; color: #2D9596; text-align: center; margin: 20px 0; border-bottom: 2px solid #ccc; padding-bottom: 15px;">
            ${userName}
          </h2>
          <p style="font-size: 17px; line-height: 1.6; text-align: center; margin: 20px 0 40px 0; color: #555;">
            For successfully completing the quiz titled <strong style="color: #0D2A4C;">"${quizTitle}"</strong> with a score of <strong style="color: #0D2A4C;">${data.percentage}%</strong>.
          </p>
          <div style="display: flex; justify-content: space-around; text-align: center; margin-top: 30px;">
            <div>
              <p style="font-weight: bold; font-size: 16px; margin-bottom: 5px;">Head of Department</p>
              <p style="border-top: 1px solid #333; padding-top: 5px; font-size: 14px; color: #555;">Signature</p>
            </div>
            <div>
              <p style="font-weight: bold; font-size: 16px; margin-bottom: 5px;">${issuedOn}</p>
              <p style="border-top: 1px solid #333; padding-top: 5px; font-size: 14px; color: #555;">Date Issued</p>
            </div>
          </div>
          <div style="margin-top: auto; padding-top: 20px; display: flex; justify-content: space-between; align-items: flex-end; border-top: 1px solid #dee2e6;">
            <p style="font-size: 12px; color: #6c757d; margin: 0;">ID: ${uniqueId}</p>
            <img src="${qrCodeDataUrl}" alt="Verification QR Code" style="width: 85px; height: 85px;">
          </div>
        </div>
      </div>
    `;

    try {
      // Load the fonts, then attach the wrapper
      await new Promise<void>((resolve) => {
        fontLink.onload = () => resolve();
        fontLink.onerror = () => resolve(); // fall back to default fonts
        document.head.appendChild(fontLink);
      });
      document.body.appendChild(wrapper);
      await document.fonts.ready;
      await new Promise((resolve) => setTimeout(resolve, 200));

      const el = wrapper.querySelector('#certificate') as HTMLElement | null;
      if (!el) throw new Error('Certificate element not found!');

      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
      });

      const pdf = new jsPDF('landscape', 'pt', [canvas.width, canvas.height]);
      pdf.addImage(
        canvas.toDataURL('image/png'),
        'PNG',
        0,
        0,
        canvas.width,
        canvas.height,
      );
      pdf.save(`${data.userName}-${data.quizTitle}-certificate.pdf`);
    } finally {
      wrapper.remove();
      fontLink.remove();
    }
  }
}
