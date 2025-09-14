import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-minefield',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-md space-y-4 text-center">
      <h1 class="text-3xl font-bold text-gray-900">إضافة حقل ألغام</h1>
      <p class="text-sm text-gray-500">أدخل معلومات الموقع لإضافته إلى قاعدة البيانات.</p>
      <div class="space-y-4">
        <input [(ngModel)]="minefieldName" placeholder="اسم الحقل" class="w-full px-4 py-2 border rounded-md" />
        <textarea [(ngModel)]="minefieldDescription" placeholder="وصف الحقل" rows="3" class="w-full px-4 py-2 border rounded-md"></textarea>
        <input [(ngModel)]="latitude" placeholder="Latitude" type="number" class="w-full px-4 py-2 border rounded-md" />
        <input [(ngModel)]="longitude" placeholder="Longitude" type="number" class="w-full px-4 py-2 border rounded-md" />
        <button (click)="addMinefield()" class="w-full bg-blue-500 text-white py-2 px-4 rounded-md">إضافة حقل</button>
      </div>
    </div>
  `
})
export class MinefieldComponent {
  minefieldName = '';
  minefieldDescription = '';
  latitude: number | null = null;
  longitude: number | null = null;

  private http = inject(HttpClient);

  async addMinefield() {
    if (!this.minefieldName || this.latitude === null || this.longitude === null) {
      console.error('الرجاء تعبئة جميع الحقول المطلوبة.');
      return;
    }

    try {
      const payload = {
        name: this.minefieldName,
        description: this.minefieldDescription,
        latitude: this.latitude,
        longitude: this.longitude
      };

      const result = await firstValueFrom(
        this.http.post(`${environment.apiUrl}/MinefieldLocations`, payload)
        
      );

      console.log('تمت إضافة الحقل بنجاح:', result);
      this.minefieldName = '';
      this.minefieldDescription = '';
      this.latitude = null;
      this.longitude = null;

    } catch(err) {
      console.error('خطأ أثناء إضافة الحقل:', err);
    }
  }
}
