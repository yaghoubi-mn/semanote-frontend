import React, { useState } from 'react';
import { Input as AntdInput, InputProps as AntdInputProps } from 'antd';
import { EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons';

interface InputProps extends Omit<AntdInputProps, 'size' | 'status'> {
  label?: string;
  error?: string;
  success?: boolean;
  helperText?: string;
  showPasswordToggle?: boolean;
  variant?: 'default' | 'floating';
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  success,
  helperText,
  showPasswordToggle,
  variant = 'default',
  className = '',
  type = 'text',
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  // Determine status for Ant Design
  const getStatus = (): AntdInputProps['status'] => {
    if (error) return 'error';
    if (success) return undefined; // Ant Design doesn't have success status
    return undefined;
  };

  // Icon for password toggle
  const toggleIcon = showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />;

  // Input type handling
  const inputType = showPasswordToggle && showPassword ? 'text' : type;

  if (variant === 'floating') {
    // For floating label, we'll use a combination of Form.Item and Input
    return (
      <div className={`w-full mb-6 ${className}`}>
        <div style={{ position: 'relative' }}>
          <AntdInput
            {...props}
            type={inputType}
            status={getStatus()}
            prefix={props.prefix}
            suffix={showPasswordToggle ? (
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{ cursor: 'pointer' }}
              >
                {toggleIcon}
              </span>
            ) : props.suffix}
            placeholder={label}
            style={{ paddingTop: '24px', paddingBottom: '8px', ...props.style }}
          />
          {label && (
            <label
              style={{
                position: 'absolute',
                left: '12px',
                top: '8px',
                fontSize: '12px',
                color: '#666',
                pointerEvents: 'none',
                transition: 'all 0.2s',
                zIndex: 1,
              }}
            >
              {label}
            </label>
          )}
        </div>
        {error && (
          <div style={{ color: '#ff4d4f', fontSize: '14px', marginTop: '8px' }}>
            {error}
          </div>
        )}
        {helperText && !error && (
          <div style={{ color: '#666', fontSize: '14px', marginTop: '8px' }}>
            {helperText}
          </div>
        )}
      </div>
    );
  }

  // Default variant
  return (
    <div className={`w-full mb-4 ${className}`}>
      {label && (
        <div style={{ marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          {label}
        </div>
      )}
      <AntdInput
        {...props}
        type={inputType}
        status={getStatus()}
        prefix={props.prefix}
        suffix={showPasswordToggle ? (
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{ cursor: 'pointer' }}
          >
            {toggleIcon}
          </span>
        ) : props.suffix}
      />
      {error && (
        <div style={{ color: '#ff4d4f', fontSize: '14px', marginTop: '8px' }}>
          {error}
        </div>
      )}
      {helperText && !error && (
        <div style={{ color: '#666', fontSize: '14px', marginTop: '8px' }}>
          {helperText}
        </div>
      )}
    </div>
  );
};