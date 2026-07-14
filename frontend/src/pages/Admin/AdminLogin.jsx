// src/pages/Admin/AdminLogin.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { useAuth } from '../../context/AuthContext';
import { IconLock, IconMail, IconShield, IconLoader } from '../../components/icons';
import toast from 'react-hot-toast';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.username.trim()) {
      setError('Username is required');
      return;
    }
    if (!formData.password.trim()) {
      setError('Password is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('Attempting login with:', { 
        username: formData.username.trim() 
      });
      
      const result = await login(formData.username.trim(), formData.password.trim());
      
      console.log('Login result:', result);
      
      if (result.success) {
        toast.success('Welcome back!');
        navigate('/admin');
      } else {
        setError(result.error || 'Invalid credentials');
        toast.error(result.error || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An error occurred. Please try again.');
      toast.error('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <MetaTags page="admin" noIndex={true} />

      <div className="min-h-screen bg-gradient-to-br from-primary-900/20 via-background-primary to-background-secondary flex items-center justify-center">
        <Container maxWidth="sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-8 border border-glass-border"
          >
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-2">
                <IconShield className="w-8 h-8 text-primary-400" />
                <span className="text-2xl font-bold gradient-text">eTAhelp Admin</span>
              </div>
              <p className="text-text-secondary text-sm">Secure admin panel access</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-3 text-sm">
                  {error}
                </div>
              )}

              <Input
                type="text"
                label="Username"
                value={formData.username}
                onChange={(e) => handleChange('username', e.target.value)}
                placeholder="Enter your username"
                icon={<IconMail className="w-5 h-5" />}
                required
                autoComplete="username"
              />

              <Input
                type="password"
                label="Password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="Enter your password"
                icon={<IconLock className="w-5 h-5" />}
                required
                autoComplete="current-password"
              />

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-text-secondary">
                  <input type="checkbox" className="rounded border-glass-border bg-glass-background" />
                  Remember me
                </label>
                <a href="#" className="text-primary-400 hover:text-primary-300 transition-colors">
                  Forgot password?
                </a>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={loading}
                className="py-3"
              >
                Sign In
              </Button>
            </form>

            <div className="mt-6 text-center text-xs text-text-secondary">
              <p>🔒 Secure & Encrypted Connection</p>
              <p className="mt-1">Only authorized personnel are allowed</p>
            </div>
          </motion.div>
        </Container>
      </div>
    </>
  );
};

export default AdminLogin;