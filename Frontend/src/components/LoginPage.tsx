import { mockUsers } from '../lib/mockData';
import { getAllUsers } from '../lib/mockData';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Building2, LogIn, Mail, Lock, Sparkles, Crown, Users } from 'lucide-react';
import type { User } from '../App';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Check credentials
    const allUsers = getAllUsers();
    const user = allUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
      const userData: User = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        tenantId: user.tenantId
      };
      onLogin(userData);
      navigate(user.role === 'admin' ? '/admin' : '/student');
    } else {
      setError('Email hoặc mật khẩu không đúng');
    }
  };

  const quickLogin = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* Back to Home Button - Top Left */}
      <Button 
        variant="ghost"
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 z-20 group text-white hover:text-white border-2 border-white/30 hover:border-white/60 backdrop-blur-md bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
      >
        <div className="flex items-center gap-2">
          <span className="text-xl transform group-hover:-translate-x-1 transition-transform duration-300">←</span>
          <span className="hidden sm:inline">Quay lại trang chủ</span>
          <span className="sm:hidden">Trang chủ</span>
        </div>
      </Button>

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-400/30 via-transparent to-pink-400/30 animate-pulse" />
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/10 backdrop-blur-sm"
            style={{
              width: Math.random() * 100 + 50 + 'px',
              height: Math.random() * 100 + 50 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl -ml-48 -mt-48 animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl -mr-48 -mb-48 animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl -ml-48 -mt-48 animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div className="w-full max-w-md relative z-10">
        {/* Logo Section */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-block relative group">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity animate-pulse" />
            
            {/* Logo container */}
            <div className="relative w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-300">
              <Building2 className="w-12 h-12 text-white" />
              
              {/* Badge */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl text-white mb-3 drop-shadow-lg text-[40px]">
            🏠 Quản lí nhà trọ
          </h1>
          <p className="text-blue-100 text-lg flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5" />
            Hệ Thống Quản Lý Nhà Trọ Hiện Đại
          </p>
        </div>

        {/* Login Card */}
        <Card className="border-0 shadow-2xl backdrop-blur-xl bg-white/95 overflow-hidden transform hover:scale-[1.02] transition-transform duration-300">
          {/* Card gradient border */}
          <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
          
          <CardHeader className="space-y-1 pb-6 pt-8 bg-gradient-to-br from-gray-50/50 to-white/50">
            <CardTitle className="text-3xl text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Đăng Nhập
            </CardTitle>
            <CardDescription className="text-center text-base">
              Chào mừng bạn quay trở lại! 👋
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pt-6 pb-8 px-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2 text-gray-700">
                  <Mail className="w-4 h-4 text-blue-500" />
                  Email
                </Label>
                <div className="relative group">
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 pl-4 pr-4 border-2 border-gray-200 focus:border-blue-500 transition-all group-hover:border-gray-300"
                    required
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg blur opacity-0 group-focus-within:opacity-100 transition-opacity" />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2 text-gray-700">
                  <Lock className="w-4 h-4 text-purple-500" />
                  Mật khẩu
                </Label>
                <div className="relative group">
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 pl-4 pr-4 border-2 border-gray-200 focus:border-purple-500 transition-all group-hover:border-gray-300"
                    required
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg blur opacity-0 group-focus-within:opacity-100 transition-opacity" />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="relative overflow-hidden rounded-lg border-2 border-red-300 bg-gradient-to-r from-red-50 to-orange-50 p-4 animate-shake">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">⚠️</span>
                    </div>
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              )}

              {/* Login Button */}
              <Button 
                type="submit" 
                className="w-full h-14 text-lg bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <LogIn className="w-5 h-5 mr-2" />
                Đăng Nhập Ngay
              </Button>
            </form>

            {/* Demo Accounts */}
            <div className="mt-8 space-y-4">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Hoặc đăng nhập nhanh với</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Admin Demo */}
                <button
                  type="button"
                  onClick={() => quickLogin('admin@tronho.com', 'admin123')}
                  className="group relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02]"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/0 to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Crown className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-blue-900">Admin</p>
                      <p className="text-xs text-blue-600">Quản trị viên</p>
                    </div>
                  </div>
                </button>

                {/* Student Demo */}
                <button
                  type="button"
                  onClick={() => quickLogin('nguyenvana@email.com', 'student123')}
                  className="group relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 hover:border-purple-400 transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02]"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400/0 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-purple-900">Sinh viên</p>
                      <p className="text-xs text-purple-600">Người thuê trọ</p>
                    </div>
                  </div>
                </button>
              </div>

              {/* Info box */}
              <div className="relative overflow-hidden rounded-xl p-4 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">💡</span>
                  </div>
                  <div className="text-sm text-amber-900">
                    <p className="mb-1">Click vào card trên để tự động điền thông tin demo</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0) rotate(0deg);
          }
          33% {
            transform: translateY(-30px) translateX(20px) rotate(120deg);
          }
          66% {
            transform: translateY(-15px) translateX(-20px) rotate(240deg);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}