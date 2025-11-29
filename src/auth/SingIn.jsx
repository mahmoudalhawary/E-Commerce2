import React, { useState } from 'react';
import axios from 'axios';

const SingIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');

    // تنظيف بسيط
    if (!email || !password) {
      setMsg('املأ الإيميل وكلمة المرور');
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(
        'http://manarabdelhameed-001-site1.qtempurl.com/api/User/Login',
        { email, password },
        { headers: { 'Content-Type': 'application/json' } }
      );

      // افتراضيًا التوكن بيجي كده (غيّر الاسم لو مختلف)
      const token = res.data.token || res.data.accessToken || res.data.jwt;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(res.data));

      setMsg('تم تسجيل الدخول بنجاح!');
      
      setTimeout(() => {
        window.location.href = '/dashboard'; // غيّر الرابط زي ما تحب
      }, 1200);

    } catch (err) {
      setMsg(
        err.response?.data?.message ||
        err.response?.data?.title ||
        'الإيميل أو كلمة المرور غلط'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">تسجيل الدخول</h2>

        <form onSubmit={handleLogin} className="space-y-6">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">الإيميل</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              placeholder="example@gmail.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              placeholder="••••••••"
              required
            />
          </div>

          {msg && (
            <div className={`p-3 rounded text-center font-medium ${
              msg.includes('نجاح') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {msg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-70"
          >
            {loading ? 'جاري الدخول...' : 'دخول'}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          ليس لديك حساب؟{' '}
          <a href="/register" className="text-purple-600 font-bold hover:underline">
            سجّل دلوقتي
          </a>
        </p>
      </div>
    </div>
  );
};

export default SingIn;