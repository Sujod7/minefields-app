// src/app/services/auth.interceptor.ts
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { from, Observable, switchMap } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  const authService = inject(AuthService); // ✅ استدعاء inject() في المكان الصحيح، داخل جسم الدالة

  // نستخدم `from()` لتحويل الـ Promise إلى Observable
  return from(authService.getIdToken()).pipe(
    switchMap(token => {
      // التحقق مما إذا كان هناك رمز موجود
      if (token) {
        // استنساخ الطلب لإضافة عنوان Authorization
        const cloned = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
        // تمرير الطلب المستنسخ إلى المعالج التالي
        return next(cloned);
      }
      // إذا لم يكن هناك رمز، يتم تمرير الطلب الأصلي
      return next(req);
    })
  );
};