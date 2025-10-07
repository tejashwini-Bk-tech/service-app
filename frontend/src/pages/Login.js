import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { toast } from '../hooks/use-toast';

const Login = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [passwordData, setPasswordData] = useState({ emailOrPhone: '', password: '' });
  const [otpData, setOtpData] = useState({ emailOrPhone: '', otp: '' });
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const handlePasswordLogin = (e) => {
    e.preventDefault();
    // Mock login
    const stored = localStorage.getItem('user');
    if (stored) {
      toast({
        title: "Welcome back!",
        description: "Login successful",
      });
      setTimeout(() => navigate('/'), 500);
    } else {
      setShowForgotPassword(true);
      toast({
        title: "Error",
        description: "Invalid credentials",
        variant: "destructive"
      });
    }
  };

  const handleSendOTP = () => {
    if (otpData.emailOrPhone) {
      setOtpSent(true);
      toast({
        title: "OTP Sent",
        description: `Code sent to ${otpData.emailOrPhone}`,
      });
    }
  };

  const handleOTPLogin = (e) => {
    e.preventDefault();
    if (otpData.otp === '123456') {
      toast({
        title: "Welcome back!",
        description: "Login successful",
      });
      setTimeout(() => navigate('/'), 500);
    } else {
      toast({
        title: "Error",
        description: "Invalid OTP",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-md mx-auto">
        <Card className="border-0 shadow-2xl backdrop-blur-sm bg-white/90 dark:bg-slate-800/90">
          <CardHeader className="space-y-2 text-center pb-6">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 animate-pulse">
              <LogIn className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              {t('loginTitle')}
            </CardTitle>
            <CardDescription className="text-base">
              {t('loginSubtitle')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="password" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger
                  value="password"
                  className="transition-all duration-200 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-cyan-500 data-[state=active]:text-white"
                >
                  {t('loginWithPassword')}
                </TabsTrigger>
                <TabsTrigger
                  value="otp"
                  className="transition-all duration-200 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-cyan-500 data-[state=active]:text-white"
                >
                  {t('loginWithOTP')}
                </TabsTrigger>
              </TabsList>

              {/* Password Login */}
              <TabsContent value="password" className="space-y-4 animate-in fade-in duration-300">
                <form onSubmit={handlePasswordLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="emailOrPhone-pwd">{t('emailOrPhone')}</Label>
                    <Input
                      id="emailOrPhone-pwd"
                      type="text"
                      value={passwordData.emailOrPhone}
                      onChange={(e) => setPasswordData({ ...passwordData, emailOrPhone: e.target.value })}
                      className="mt-2 transition-all duration-200 focus:scale-[1.02]"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="password">{t('password')}</Label>
                    <Input
                      id="password"
                      type="password"
                      value={passwordData.password}
                      onChange={(e) => setPasswordData({ ...passwordData, password: e.target.value })}
                      className="mt-2 transition-all duration-200 focus:scale-[1.02]"
                      required
                    />
                  </div>
                  {showForgotPassword && (
                    <div className="animate-in slide-in-from-top duration-300">
                      <Link
                        to="/forgot-password"
                        className="text-sm text-blue-600 hover:text-cyan-500 transition-colors duration-200"
                      >
                        {t('forgotPassword')}
                      </Link>
                    </div>
                  )}
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-medium py-6 text-lg transition-all duration-300 hover:scale-[1.02]"
                  >
                    {t('loginButton')}
                  </Button>
                </form>
              </TabsContent>

              {/* OTP Login */}
              <TabsContent value="otp" className="space-y-4 animate-in fade-in duration-300">
                <form onSubmit={handleOTPLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="emailOrPhone-otp">{t('emailOrPhone')}</Label>
                    <Input
                      id="emailOrPhone-otp"
                      type="text"
                      value={otpData.emailOrPhone}
                      onChange={(e) => setOtpData({ ...otpData, emailOrPhone: e.target.value })}
                      className="mt-2 transition-all duration-200 focus:scale-[1.02]"
                      required
                    />
                  </div>
                  {!otpSent ? (
                    <Button
                      type="button"
                      onClick={handleSendOTP}
                      className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-medium py-6 transition-all duration-300 hover:scale-[1.02]"
                    >
                      {t('sendOTP')}
                    </Button>
                  ) : (
                    <div className="space-y-4 animate-in slide-in-from-bottom duration-300">
                      <div>
                        <Label htmlFor="otp">{t('enterOTP')}</Label>
                        <Input
                          id="otp"
                          type="text"
                          value={otpData.otp}
                          onChange={(e) => setOtpData({ ...otpData, otp: e.target.value })}
                          placeholder="Enter 6-digit OTP"
                          className="mt-2 transition-all duration-200 focus:scale-[1.02]"
                          required
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-medium py-6 text-lg transition-all duration-300 hover:scale-[1.02]"
                      >
                        {t('loginButton')}
                      </Button>
                    </div>
                  )}
                </form>
              </TabsContent>
            </Tabs>

            {/* Signup Link */}
            <div className="mt-6 text-center animate-in fade-in duration-700">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t('noAccount')}{' '}
                <Link
                  to="/signup"
                  className="text-blue-600 hover:text-cyan-500 font-medium transition-colors duration-200 hover:underline"
                >
                  {t('signupLink')}
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;