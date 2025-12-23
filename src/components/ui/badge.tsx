import * as React from "react"
import { Badge as AntdBadge, BadgeProps as AntdBadgeProps } from "antd"

export interface BadgeProps
  extends Omit<AntdBadgeProps, 'status'> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline'
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const getColor = () => {
    switch (variant) {
      case 'secondary':
        return '#666';
      case 'destructive':
        return '#ff4d4f';
      case 'outline':
        return '#1890ff';
      default:
        return '#1890ff';
    }
  };

  const getBackgroundColor = () => {
    switch (variant) {
      case 'outline':
        return 'transparent';
      default:
        return getColor();
    }
  };

  const getBorderColor = () => {
    switch (variant) {
      case 'outline':
        return getColor();
      default:
        return 'transparent';
    }
  };

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        borderRadius: '9999px',
        border: `1px solid ${getBorderColor()}`,
        padding: '2px 10px',
        fontSize: '12px',
        fontWeight: 600,
        backgroundColor: getBackgroundColor(),
        color: variant === 'outline' ? getColor() : 'white',
        transition: 'all 0.2s',
        ...props.style
      }}
      {...props}
    >
      {props.children}
    </span>
  )
}

export { Badge }
