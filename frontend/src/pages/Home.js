import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Users, Star, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

const Home = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const features = [
    {
      icon: Search,
      title: t('findProvider'),
      description: 'Browse hundreds of verified service providers in your area',
      gradient: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Star,
      title: t('readReviews'),
      description: 'Read authentic reviews from customers like you',
      gradient: 'from-purple-500 to-pink-400'
    },
    {
      icon: Users,
      title: t('howItWorks'),
      description: 'Simple 3-step process to book your service',
      gradient: 'from-orange-500 to-red-400'
    },
    {
      icon: Zap,
      title: t('requestService'),
      description: 'Get instant responses from available providers',
      gradient: 'from-green-500 to-emerald-400'
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent animate-in fade-in duration-700">
            {t('heroTitle')}
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-12 max-w-3xl mx-auto animate-in fade-in duration-1000">
            {t('heroSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in duration-1000">
            <Button
              onClick={() => navigate('/providers')}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-medium px-8 py-6 text-lg transition-all duration-300 hover:scale-105 shadow-lg"
            >
              {t('getStarted')}
            </Button>
            <Button
              onClick={() => navigate('/signup')}
              size="lg"
              variant="outline"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-800 font-medium px-8 py-6 text-lg transition-all duration-300 hover:scale-105"
            >
              {t('signup')}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] cursor-pointer animate-in fade-in slide-in-from-bottom"
                  style={{ animationDelay: `${index * 150}ms` }}
                  onClick={() => navigate('/providers')}
                >
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="ghost"
                      className="text-blue-600 hover:text-cyan-500 font-medium transition-colors duration-200"
                    >
                      Learn More →
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="animate-in fade-in slide-in-from-bottom duration-700">
              <h3 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-2">
                10,000+
              </h3>
              <p className="text-xl text-slate-600 dark:text-slate-300">Verified Providers</p>
            </div>
            <div className="animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '150ms' }}>
              <h3 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-2">
                50,000+
              </h3>
              <p className="text-xl text-slate-600 dark:text-slate-300">Happy Customers</p>
            </div>
            <div className="animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '300ms' }}>
              <h3 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-2">
                4.9/5
              </h3>
              <p className="text-xl text-slate-600 dark:text-slate-300">Average Rating</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;