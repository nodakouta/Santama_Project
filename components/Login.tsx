
import React, { useState } from 'react';

import { loginStore } from '../services/storeService';

interface LoginProps {
  onLoginSuccess: (storeId: string) => void;
  onBack: () => void;
}

type ViewState = 'login' | 'forgot' | 'reset-sent';

export const Login: React.FC<LoginProps> = ({ onLoginSuccess, onBack }) => {
  const [view, setView] = useState<ViewState>('login');
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const result = await loginStore(loginId, password);

      if (result.success && result.storeId) {
        onLoginSuccess(result.storeId);
      } else {
        setError('IDまたはパスワードが正しくありません。');
      }
    } catch (err) {
      setError('ログイン中にエラーが発生しました。');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setView('reset-sent');
  };

  return (
    <div className="min-h-[600px] flex items-center justify-center relative overflow-hidden rounded-[3rem]">
      {/* Background - Clean gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-white to-stone-50"></div>
      <div className="absolute inset-0 bg-[url('/nightlife_district_hero.png')] bg-cover bg-center opacity-[0.05]"></div>

      <div className="relative z-10 w-full max-w-md p-6">
        <div className="bg-white backdrop-blur-xl border border-stone-200 rounded-[2.5rem] shadow-2xl overflow-hidden">
          <div className="bg-stone-600 p-8 text-center">
            <div className="w-12 h-12 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center mx-auto mb-4 text-2xl font-serif font-bold text-white border border-white/20">S</div>
            <h2 className="text-xl font-serif font-bold text-white">店舗管理画面 ログイン</h2>
            <p className="text-white/60 text-[10px] mt-2 uppercase tracking-[0.2em] font-bold">San-Tama Town Portal</p>
          </div>

          <div className="p-8">
            {view === 'login' && (
              <form onSubmit={handleLogin} className="space-y-6">
                {error && (
                  <div className="p-4 bg-rose-50 text-rose-600 text-xs font-bold rounded-xl border border-rose-200 flex items-center gap-2">
                    <i className="fas fa-exclamation-circle"></i> {error}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-black text-stone-600 uppercase tracking-widest mb-2">ログインID</label>
                  <div className="relative">
                    <i className="fas fa-user absolute left-4 top-3.5 text-stone-400"></i>
                    <input
                      type="text"
                      required
                      value={loginId}
                      onChange={(e) => setLoginId(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all text-stone-800 placeholder:text-stone-400 font-medium"
                      placeholder="example_id"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-xs font-black text-stone-600 uppercase tracking-widest">パスワード</label>
                    <button
                      type="button"
                      onClick={() => setView('forgot')}
                      className="text-[10px] font-bold text-slate-600 hover:text-slate-800 hover:underline transition-colors"
                    >
                      パスワードを忘れた場合
                    </button>
                  </div>
                  <div className="relative">
                    <i className="fas fa-lock absolute left-4 top-3.5 text-stone-400"></i>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-slate-400/30 focus:border-slate-500 outline-none transition-all text-stone-800 placeholder:text-stone-400 font-medium"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-stone-600 text-white rounded-xl font-bold text-sm shadow-md hover:bg-stone-500 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-sign-in-alt"></i>}
                  Login
                </button>
              </form>
            )}

            {view === 'forgot' && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="font-serif font-bold text-stone-800 mb-2">パスワードの再発行</h3>
                <p className="text-xs text-stone-500 mb-6 font-medium leading-relaxed">ご登録のメールアドレスにパスワード再発行用のリンクをお送りします。</p>

                <form onSubmit={handleForgotPassword} className="space-y-6">
                  <div>
                    <label className="block text-xs font-black text-stone-600 uppercase tracking-widest mb-2">メールアドレス</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-slate-400/30 outline-none transition-all text-stone-800 placeholder:text-stone-400"
                      placeholder="info@example.com"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-stone-600 text-white rounded-xl font-bold text-sm shadow-md hover:bg-stone-500 transition-all"
                  >
                    再発行メールを送信
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('login')}
                    className="w-full text-xs font-bold text-stone-500 hover:text-slate-700 transition-colors"
                  >
                    ログイン画面に戻る
                  </button>
                </form>
              </div>
            )}

            {view === 'reset-sent' && (
              <div className="text-center py-8 animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl border border-emerald-200">
                  <i className="fas fa-paper-plane"></i>
                </div>
                <h3 className="text-xl font-serif font-bold text-stone-800 mb-2">送信完了</h3>
                <p className="text-xs text-stone-500 mb-8 font-medium leading-relaxed">パスワード再発行の手順を記載したメールを送信しました。メール内のリンクより再設定を行ってください。</p>
                <button
                  onClick={() => setView('login')}
                  className="px-8 py-3 bg-stone-100 text-stone-700 rounded-xl font-bold hover:bg-stone-200 transition-all text-xs border border-stone-300"
                >
                  ログイン画面に戻る
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onBack}
            className="text-xs font-bold text-stone-600 hover:text-slate-800 transition-colors bg-white/80 px-6 py-2 rounded-full backdrop-blur-sm border border-stone-200 shadow-sm"
          >
            <i className="fas fa-arrow-left mr-2"></i> Back to Portal
          </button>
        </div>
      </div>
    </div>
  );
};
