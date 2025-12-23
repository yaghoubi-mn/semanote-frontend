import React, { ButtonHTMLAttributes } from 'react';
import { Button as AntdButton, ButtonProps as AntdButtonProps } from 'antd';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'gradient' | 'outline' | 'success';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  glow?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  icon,
  glow = false,
  className = '',
  disabled,
  ...props
}) => {
  // Map custom variants to Ant Design types
  const getAntdType = (): AntdButtonProps['type'] => {
    switch (variant) {
      case 'primary':
        return 'primary';
      case 'danger':
        return 'primary';
      case 'success':
        return 'primary';
      case 'secondary':
        return 'default';
      case 'ghost':
        return 'text';
      case 'outline':
        return 'default';
      default:
        return 'primary';
    }
  };

  // Map custom sizes to Ant Design sizes
  const getAntdSize = (): AntdButtonProps['size'] => {
    switch (size) {
      case 'sm':
        return 'small';
      case 'lg':
        return 'large';
      default:
        return 'middle';
    }
  };

  // Handle danger variant
  const danger = variant === 'danger';

  // Handle custom styles for unsupported variants
  const getCustomStyle = () => {
    if (variant === 'gradient') {
      return {
        background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
        border: 'none',
        color: 'white',
      };
    }
    if (variant === 'outline') {
      return {
        border: '2px solid #2563eb',
        backgroundColor: 'transparent',
        color: '#2563eb',
      };
    }
    if (variant === 'success') {
      return {
        backgroundColor: '#16a34a',
        borderColor: '#16a34a',
      };
    }
    return {};
  };

  return (
    <AntdButton
      type={getAntdType()}
      size={getAntdSize()}
      loading={isLoading}
      block={fullWidth}
      icon={icon}
      danger={danger}
      disabled={disabled}
      style={{
        ...getCustomStyle(),
        ...(glow && { boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' }),
        ...props.style,
      }}
      className={className}
      {...props}
    >
      {children}
    </AntdButton>
  );
};