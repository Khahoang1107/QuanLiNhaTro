import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Building2, ArrowRight, Sparkles, Zap, Shield, Wifi, MapPin, DollarSign, Clock, Phone, Mail, Star, Users, Home, TrendingUp } from 'lucide-react';

export default function PublicHome() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    { 
      icon: Shield, 
      title: 'An Ninh 24/7', 
      desc: 'Camera AI, bảo vệ chuyên nghiệp',
      gradient: 'from-emerald-500 to-teal-600',
      glow: 'group-hover:shadow-emerald-500/50'
    },
    { 
      icon: Wifi, 
      title: 'Wifi Siêu Tốc', 
      desc: 'Tốc độ 1000Mbps ổn định',
      gradient: 'from-blue-500 to-cyan-600',
      glow: 'group-hover:shadow-blue-500/50'
    },
    { 
      icon: Zap, 
      title: 'Điện Nước Rẻ', 
      desc: 'Giá theo đúng chỉ số, không chênh',
      gradient: 'from-yellow-500 to-orange-600',
      glow: 'group-hover:shadow-yellow-500/50'
    },
    { 
      icon: MapPin, 
      title: 'Vị Trí Vàng', 
      desc: 'Gần trường, siêu thị, bệnh viện',
      gradient: 'from-purple-500 to-pink-600',
      glow: 'group-hover:shadow-purple-500/50'
    },
    { 
      icon: Home, 
      title: 'Phòng Cao Cấp', 
      desc: 'Nội thất hiện đại, đầy đủ tiện nghi',
      gradient: 'from-rose-500 to-red-600',
      glow: 'group-hover:shadow-rose-500/50'
    },
    { 
      icon: DollarSign, 
      title: 'Giá Sinh Viên', 
      desc: 'Từ 1.5tr/tháng, hỗ trợ trả góp',
      gradient: 'from-indigo-500 to-violet-600',
      glow: 'group-hover:shadow-indigo-500/50'
    },
  ];

  const stats = [
    { icon: Building2, value: '50+', label: 'Phòng Trọ', gradient: 'from-blue-500 to-cyan-500' },
    { icon: Users, value: '200+', label: 'Sinh Viên', gradient: 'from-purple-500 to-pink-500' },
    { icon: Star, value: '4.9', label: 'Đánh Giá', gradient: 'from-yellow-500 to-orange-500' },
    { icon: TrendingUp, value: '99%', label: 'Hài Lòng', gradient: 'from-green-500 to-emerald-500' },
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated Mesh Gradient Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-purple-950 to-pink-950" />
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 241, 0.3), transparent 50%)`
          }}
        />
        {/* Animated gradient orbs */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/30 rounded-full blur-[120px] animate-float" />
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-purple-500/30 rounded-full blur-[120px] animate-float-delayed" />
        <div className="absolute bottom-0 left-1/3 w-[550px] h-[550px] bg-pink-500/30 rounded-full blur-[120px] animate-float-slow" />
      </div>

      {/* Noise texture overlay */}
      <div className="fixed inset-0 z-0 opacity-[0.015] bg-noise" />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-black/30 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-3 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity" />
                  <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 overflow-hidden">
                    {/* Animated shimmer overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    
                    {/* Building icon with emoji */}
                    <div className="relative z-10 flex flex-col items-center justify-center">
                      <Building2 className="w-6 h-6 text-white mb-[-2px]" strokeWidth={2.5} />
                      <div className="text-[10px] leading-none">🏠</div>
                    </div>
                    
                    {/* Corner accent */}
                    <div className="absolute top-0 right-0 w-3 h-3 bg-yellow-300 rounded-bl-full opacity-80" />
                    <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  </div>
                </div>
                <div>
                  <div className="text-lg bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    Quản lí nhà trọ
                  </div>
                  <div className="text-xs text-gray-500">Premium Student Living</div>
                </div>
              </Link>

              {/* Nav */}
              <div className="flex items-center gap-4">
                <Link to="/phong-trong">
                  <Button 
                    variant="ghost" 
                    className="text-white hover:bg-white/10 border border-white/10 hover:border-white/20 backdrop-blur-xl"
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Xem Phòng
                  </Button>
                </Link>
                <Link to="/login">
                  <Button className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 border-0 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Đăng Nhập
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-7xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-gray-300">Trusted by 200+ Students</span>
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-black" />
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-black" />
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-black" />
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl sm:text-7xl lg:text-8xl mb-8 leading-tight animate-fade-in-up">
              <span className="block bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent drop-shadow-2xl">
                Your Perfect
              </span>
              <span className="block mt-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                Student Home
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Không gian sống hiện đại, tiện nghi 5 sao, giá sinh viên.
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Trải nghiệm cuộc sống mới mẻ ngay hôm nay
              </span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/phong-trong">
                <Button size="lg" className="group text-lg px-8 py-7 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 border-0 shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transform hover:scale-105 transition-all">
                  Khám Phá Ngay
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="#features">
                <Button size="lg" variant="outline" className="text-lg px-8 py-7 bg-white/5 backdrop-blur-xl border-white/10 hover:bg-white/10 hover:border-white/20 text-white shadow-xl transform hover:scale-105 transition-all">
                  Tìm Hiểu Thêm
                </Button>
              </a>
            </div>

            {/* Floating Cards Preview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              {[
                { icon: Shield, text: 'An ninh 24/7', gradient: 'from-emerald-500 to-teal-600' },
                { icon: Wifi, text: 'Wifi 1000Mbps', gradient: 'from-blue-500 to-cyan-600' },
                { icon: Zap, text: 'Điện nước giá rẻ', gradient: 'from-yellow-500 to-orange-600' },
              ].map((item, i) => (
                <div key={i} className="group relative">
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`} />
                  <Card className="relative bg-white/5 backdrop-blur-2xl border-white/10 p-6 hover:bg-white/10 transition-all group-hover:scale-105 group-hover:border-white/20">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                        <item.icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-white">{item.text}</span>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="group relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity`} />
                  <Card className="relative bg-white/5 backdrop-blur-2xl border-white/10 p-8 hover:bg-white/10 transition-all group-hover:scale-105 group-hover:border-white/20 text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center transform group-hover:rotate-6 transition-transform`}>
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-5xl mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-gray-400">{stat.label}</div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section id="features" className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-6">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-gray-300">Premium Features</span>
              </div>
              <h2 className="text-5xl lg:text-6xl mb-6">
                <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  Tại Sao Chọn Chúng Tôi?
                </span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Trải nghiệm sống đẳng cấp với đầy đủ tiện nghi hiện đại
              </p>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <div key={i} className="group relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-all ${feature.glow}`} />
                  <Card className="relative h-full bg-white/5 backdrop-blur-2xl border-white/10 p-8 hover:bg-white/10 transition-all group-hover:scale-[1.02] group-hover:border-white/20 overflow-hidden">
                    {/* Animated gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />
                    
                    <div className="relative">
                      <div className={`w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all shadow-2xl`}>
                        <feature.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl text-white mb-3">{feature.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-6">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-sm text-gray-300">Student Reviews</span>
              </div>
              <h2 className="text-5xl lg:text-6xl mb-6">
                <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  Sinh Viên Nói Gì?
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Nguyễn Văn A', school: 'ĐH Bách Khoa', review: 'Phòng trọ chất lượng, wifi cực nhanh, chủ nhà nhiệt tình. Recommend!', avatar: '👨‍🎓', rating: 5 },
                { name: 'Trần Thị B', school: 'ĐH Kinh Tế', review: 'An ninh tốt, vị trí đẹp gần trường. Giá cả hợp lý với sinh viên.', avatar: '👩‍🎓', rating: 5 },
                { name: 'Lê Văn C', school: 'ĐH Y Khoa', review: 'Môi trường sống yên tĩnh, thuận tiện học tập. Rất hài lòng!', avatar: '👨‍⚕️', rating: 5 },
              ].map((testimonial, i) => (
                <div key={i} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Card className="relative h-full bg-white/5 backdrop-blur-2xl border-white/10 p-8 hover:bg-white/10 transition-all group-hover:scale-105 group-hover:border-white/20">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-300 mb-6 italic">"{testimonial.review}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-2xl">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="text-white">{testimonial.name}</div>
                        <div className="text-sm text-gray-400">{testimonial.school}</div>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-[3rem] blur-3xl opacity-50 group-hover:opacity-75 transition-opacity" />
              <Card className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border-white/20 p-12 lg:p-16 text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
                <div className="relative">
                  <h2 className="text-4xl lg:text-5xl mb-6">
                    <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      Sẵn Sàng Chuyển Đến?
                    </span>
                  </h2>
                  <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                    Đặt phòng ngay hôm nay và nhận ưu đãi đặc biệt dành cho sinh viên
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/phong-trong">
                      <Button size="lg" className="text-lg px-8 py-7 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 border-0 shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transform hover:scale-105 transition-all">
                        <Home className="w-5 h-5 mr-2" />
                        Xem Phòng Trống
                      </Button>
                    </Link>
                    <a href="tel:0901234567">
                      <Button size="lg" variant="outline" className="text-lg px-8 py-7 bg-white/5 backdrop-blur-xl border-white/20 hover:bg-white/10 hover:border-white/30 text-white shadow-xl transform hover:scale-105 transition-all">
                        <Phone className="w-5 h-5 mr-2" />
                        Gọi Ngay: 0901 234 567
                      </Button>
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[
                { icon: MapPin, title: 'Địa Chỉ', content: '123 Đường ABC, Quận 1, TP.HCM', gradient: 'from-blue-500 to-cyan-500' },
                { icon: Phone, title: 'Hotline', content: '0901 234 567', gradient: 'from-purple-500 to-pink-500' },
                { icon: Mail, title: 'Email', content: 'contact@nhatropro.com', gradient: 'from-orange-500 to-red-500' },
              ].map((contact, i) => (
                <div key={i} className="group relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${contact.gradient} rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity`} />
                  <Card className="relative bg-white/5 backdrop-blur-2xl border-white/10 p-8 hover:bg-white/10 transition-all group-hover:scale-105 group-hover:border-white/20 text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${contact.gradient} flex items-center justify-center transform group-hover:rotate-6 transition-transform`}>
                      <contact.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl text-white mb-2">{contact.title}</h3>
                    <p className="text-gray-400">{contact.content}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-lg opacity-75" />
                  <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                    <Building2 className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div>
                  <div className="text-lg bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    Quản lí nhà trọ
                  </div>
                  <div className="text-xs text-gray-500">Premium Student Living</div>
                </div>
              </div>
              <div className="text-gray-500 text-sm">
                © 2025 Quản lí nhà trọ. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(120deg); }
          66% { transform: translate(-20px, 20px) rotate(240deg); }
        }

        @keyframes float-delayed {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(-40px, -40px) rotate(90deg); }
          66% { transform: translate(30px, 30px) rotate(180deg); }
        }

        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-30px, -30px) rotate(180deg); }
        }

        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-float { animation: float 20s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 25s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 30s ease-in-out infinite; }
        .animate-gradient { 
          background-size: 200% 200%; 
          animation: gradient 3s ease infinite; 
        }
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-fade-in-up { 
          animation: fade-in-up 1s ease-out forwards; 
          opacity: 0; 
        }

        .bg-noise {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E");
        }
      `}</style>
    </div>
  );
}
