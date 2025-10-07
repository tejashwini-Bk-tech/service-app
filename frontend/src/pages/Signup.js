import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from '../hooks/use-toast';

const Signup = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    emailOrPhone: '',
    password: ''
  });
  const [fieldVisible, setFieldVisible] = useState({
    fullName: false,
    emailOrPhone: false,
    password: false
  });
  const [allFieldsFilled, setAllFieldsFilled] = useState(false);

  useEffect(() => {
    // Sequential animation for fields
    setTimeout(() => setFieldVisible(prev => ({ ...prev, fullName: true })), 100);
    setTimeout(() => setFieldVisible(prev => ({ ...prev, emailOrPhone: true })), 300);
    setTimeout(() => setFieldVisible(prev => ({ ...prev, password: true })), 500);
  }, []);

  useEffect(() => {
    // Check if all fields are filled
    const filled = Object.values(formData).every(val => val.trim() !== '');
    setAllFieldsFilled(filled);
  }, [formData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock signup - store user and navigate to OTP
    localStorage.setItem('user', JSON.stringify(formData));
    toast({
      title: "Account created!",
      description: "Please verify your account with OTP",
    });
    setTimeout(() => navigate('/verify-otp', { state: { contact: formData.emailOrPhone } }), 500);
  };

  const handleGoogleSignup = () => {
    // Mock Google signup
    const googleUser = {
      fullName: 'Google User',
      emailOrPhone: 'googleuser@gmail.com',
      provider: 'google'
    };
    localStorage.setItem('user', JSON.stringify(googleUser));
    localStorage.setItem('isVerified', 'true');
    toast({
      title: "Signed up with Google!",
      description: "Welcome to ServiceHub",
    });
    setTimeout(() => navigate('/geolocation'), 500);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-md mx-auto">
        <Card className="border-0 shadow-2xl backdrop-blur-sm bg-white/90 dark:bg-slate-800/90">
          <CardHeader className="space-y-2 text-center pb-6">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 animate-bounce">
              <UserPlus className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              {t('signupTitle')}
            </CardTitle>
            <CardDescription className="text-base">
              {t('signupSubtitle')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name Field */}
              <div
                className={`transition-all duration-500 transform ${
                  fieldVisible.fullName
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-8 opacity-0'
                }`}
              >
                <Label htmlFor="fullName" className="text-sm font-medium">
                  {t('fullName')}
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="mt-2 transition-all duration-200 focus:scale-[1.02]"
                  required
                />
              </div>

              {/* Email or Phone Field */}
              <div
                className={`transition-all duration-500 transform ${
                  fieldVisible.emailOrPhone
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-8 opacity-0'
                }`}
              >
                <Label htmlFor="emailOrPhone" className="text-sm font-medium">
                  {t('emailOrPhone')}
                </Label>
                <Input
                  id="emailOrPhone"
                  name="emailOrPhone"
                  type="text"
                  value={formData.emailOrPhone}
                  onChange={handleChange}
                  className="mt-2 transition-all duration-200 focus:scale-[1.02]"
                  required
                />
              </div>

              {/* Password Field */}
              <div
                className={`transition-all duration-500 transform ${
                  fieldVisible.password
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-8 opacity-0'
                }`}
              >
                <Label htmlFor="password" className="text-sm font-medium">
                  {t('password')}
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="mt-2 transition-all duration-200 focus:scale-[1.02]"
                  required
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className={`w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-medium py-6 text-lg transition-all duration-300 ${
                  allFieldsFilled ? 'animate-pulse' : ''
                } hover:scale-[1.02]`}
              >
                {t('signupButton')}
              </Button>
            </form>

            {/* Login Link */}
            <div className="mt-6 text-center animate-in fade-in duration-700 delay-700">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t('alreadyAccount')}{' '}
                <Link
                  to="/login"
                  className="text-blue-600 hover:text-cyan-500 font-medium transition-colors duration-200 hover:underline"
                >
                  {t('loginLink')}
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Signup;