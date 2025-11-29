import React, { useState } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

 const schema = z.object({
  userName: z.string().min(3, 'اسم المستخدم قصير جدًا'),
  email: z.string().email('الإيميل غير صحيح'),
  password: z.string().min(6, 'كلمة المرور لازم تكون 6 أحرف على الأقل'),
  confirmPassword: z.string(),
  phoneNumber: z.string().min(10, 'رقم التليفون غير صحيح').optional().or(z.literal('')),
}).refine((data) => data.password === data.confirmPassword, {
  message: "كلمة المرور وتأكيد كلمة المرور غير متطابقين",
  path: ["confirmPassword"],
});

const SingUp = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' }); // success or error

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const response = await axios.post(
        'http://manarabdelhameed-001-site1.qtempurl.com/api/User/Register',
        {
          userName: data.userName,
          email: data.email,
          password: data.password,
          confirmPassword: data.confirmPassword,
          phoneNumber: data.phoneNumber || null,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'accept': '*/*',
          },
        }
      );

      setMessage({ text: 'تم التسجيل بنجاح! يمكنك تسجيل الدخول الآن', type: 'success' });
      reset();
    } catch (error) {
      const errMsg = error.response?.data?.message || error.response?.data?.title || 'حدث خطأ أثناء التسجيل';
      setMessage({ text: errMsg, type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
    
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">إنشاء حساب جديد</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">اسم المستخدم</label>
            <input
              {...register('userName')}
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              placeholder="أدخل اسم المستخدم"
            />
            {errors.userName && <p className="text-red-500 text-xs mt-1">{errors.userName.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
            <input
              {...register('email')}
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              placeholder="example@gmail.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
            <input
              {...register('password')}
              type="password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              placeholder="••••••••"
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">تأكيد كلمة المرور</label>
            <input
              {...register('confirmPassword')}
              type="password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              placeholder="••••••••"
            />
            {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
          </div>

          {/* Phone (اختياري) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">رقم الجوال (اختياري)</label>
            <input
              {...register('phoneNumber')}
              type="tel"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              placeholder="01012345678"
            />
            {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber.message}</p>}
          </div>

          {/* Messages */}
          {/* { message.text && (<div className={`p-4 rounded-lg text-center font-medium ${message.type === 'success' ? 'bg-green-100 text-green-800 : 'bg-red-100 text-red-800'}`}>
              {message.text}
            </div>
          )} */}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-purple-600 to-blue-600 text-white font-bold py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? 'جاري التسجيل...' : 'تسجيل'}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          لديك حساب بالفعل؟ <a href="/login" className="text-purple-600 font-bold hover:underline">سجل الدخول</a>
        </p>
      </div>
      </div>
 
    </>
  );
};

export default SingUp;
 