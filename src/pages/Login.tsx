import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Form, Input as AntdInput, Button as AntdButton, Card, Alert } from 'antd';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/mockApi';
import { BookOpen, Mail, Lock, Sparkles, Zap } from 'lucide-react';

const Login: React.FC = () => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (values: { email: string; password: string }) => {
    setError('');
    setLoading(true);

    try {
      const { token, user } = await api.login(values);
      login(token, user);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #dbeafe 0%, #ffffff 50%, #faf5ff 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '48px 24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background elements */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          top: '-160px',
          right: '-160px',
          width: '320px',
          height: '320px',
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2))',
          borderRadius: '50%',
          filter: 'blur(64px)'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-160px',
          left: '-160px',
          width: '320px',
          height: '320px',
          background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(59, 130, 246, 0.2))',
          borderRadius: '50%',
          filter: 'blur(64px)'
        }} />
      </div>

      <div style={{
        margin: '0 auto',
        maxWidth: '400px',
        width: '100%',
        position: 'relative',
        zIndex: 10,
        opacity: mounted ? 1 : 0,
        transition: 'opacity 0.7s ease-in-out'
      }}>
        {/* Logo and branding */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, #2563eb, #9333ea)',
              borderRadius: '12px',
              filter: 'blur(16px)',
              opacity: 0.75
            }} />
            <div style={{
              position: 'relative',
              background: 'white',
              padding: '16px',
              borderRadius: '12px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.5)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  padding: '8px',
                  background: 'linear-gradient(90deg, #3b82f6, #9333ea)',
                  borderRadius: '8px'
                }}>
                  <BookOpen style={{ width: '24px', height: '24px', color: 'white' }} />
                </div>
                <div>
                  <h1 style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    background: 'linear-gradient(90deg, #2563eb, #9333ea)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>Semanote</h1>
                  <p style={{ fontSize: '12px', color: '#64748b' }}>Smart Note Taking</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '30px', fontWeight: 'bold', color: '#0f172a', marginBottom: '8px' }}>
            Welcome back
          </h2>
          <p style={{ color: '#475569' }}>
            Sign in to your account to continue
          </p>
        </div>
      </div>

      <div style={{
        marginTop: '32px',
        margin: '32px auto 0',
        maxWidth: '400px',
        width: '100%',
        position: 'relative',
        zIndex: 10,
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(16px)',
        transition: 'all 0.7s ease-in-out 0.2s'
      }}>
        <div style={{ background: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(8px)', borderRadius: '8px', padding: '24px' }}>
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            style={{ padding: '24px' }}
          >
            <Form.Item
              label="Email address"
              name="email"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email' }
              ]}
            >
              <AntdInput
                prefix={<Mail style={{ color: '#64748b' }} />}
                placeholder="you@example.com"
                size="large"
              />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: 'Please enter your password' }]}
            >
              <AntdInput.Password
                prefix={<Lock style={{ color: '#64748b' }} />}
                placeholder="Enter your password"
                size="large"
              />
            </Form.Item>

            {error && (
              <Alert
                message={error}
                type="error"
                showIcon
                style={{ marginBottom: '16px' }}
              />
            )}

            <Form.Item>
              <AntdButton
                type="primary"
                htmlType="submit"
                loading={loading}
                block
                size="large"
                style={{
                  background: 'linear-gradient(90deg, #2563eb, #9333ea)',
                  border: 'none',
                  height: '48px',
                  fontSize: '16px',
                  fontWeight: 600
                }}
                icon={<Sparkles style={{ width: '20px', height: '20px' }} />}
              >
                Sign in
              </AntdButton>
            </Form.Item>
          </Form>

          {/* Demo credentials */}
          <div style={{
            marginTop: '24px',
            paddingTop: '24px',
            borderTop: '1px solid #e2e8f0'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontSize: '14px',
              color: '#64748b',
              marginBottom: '12px'
            }}>
              <Zap style={{ width: '16px', height: '16px' }} />
              <span>Demo Credentials</span>
            </div>
            <div style={{
              background: '#f8fafc',
              borderRadius: '8px',
              padding: '12px',
              fontSize: '12px',
              fontFamily: 'monospace',
              color: '#475569',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div>Email: test@example.com</div>
                <div>Password: password</div>
              </div>
            </div>
          </div>

          {/* Sign up link */}
          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <span style={{ color: '#475569' }}>
              Don't have an account?{' '}
              <Link
                to="/register"
                style={{
                  fontWeight: 600,
                  color: '#2563eb',
                  textDecoration: 'none'
                }}
              >
                Create one
              </Link>
            </span>
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: '32px', textAlign: 'center' }}>
          <p style={{ fontSize: '12px', color: '#64748b' }}>
            Secure • Fast • Beautiful
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;