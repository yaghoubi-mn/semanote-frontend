import { ThemeConfig } from 'antd';

export const themeConfig: ThemeConfig = {
  token: {
    // Primary colors - using the blue from the brand
    colorPrimary: '#2563eb',
    colorPrimaryHover: '#1d4ed8',
    colorPrimaryActive: '#1e40af',

    // Link colors
    colorLink: '#2563eb',
    colorLinkHover: '#1d4ed8',
    colorLinkActive: '#1e40af',

    // Success colors
    colorSuccess: '#16a34a',
    colorSuccessBg: '#dcfce7',
    colorSuccessBorder: '#bbf7d0',

    // Warning colors
    colorWarning: '#ca8a04',
    colorWarningBg: '#fef3c7',
    colorWarningBorder: '#fde68a',

    // Error colors
    colorError: '#dc2626',
    colorErrorBg: '#fef2f2',
    colorErrorBorder: '#fecaca',

    // Info colors
    colorInfo: '#2563eb',
    colorInfoBg: '#eff6ff',
    colorInfoBorder: '#bfdbfe',

    // Text colors
    colorText: '#0f172a',
    colorTextSecondary: '#64748b',
    colorTextTertiary: '#94a3b8',
    colorTextQuaternary: '#cbd5e1',

    // Background colors
    colorBgContainer: '#ffffff',
    colorBgElevated: '#ffffff',
    colorBgLayout: '#f8fafc',
    colorBgSpotlight: '#f1f5f9',

    // Border colors
    colorBorder: '#e2e8f0',
    colorBorderSecondary: '#f1f5f9',

    // Font sizes
    fontSize: 14,
    fontSizeLG: 16,
    fontSizeXL: 18,
    fontSizeHeading1: 38,
    fontSizeHeading2: 30,
    fontSizeHeading3: 24,
    fontSizeHeading4: 20,
    fontSizeHeading5: 16,

    // Line heights
    lineHeight: 1.5714285714285714,
    lineHeightLG: 1.5,
    lineHeightSM: 1.6666666666666667,

    // Spacing
    margin: 16,
    marginXS: 8,
    marginSM: 12,
    marginLG: 24,
    marginXL: 32,

    padding: 16,
    paddingXS: 8,
    paddingSM: 12,
    paddingLG: 24,
    paddingXL: 32,

    // Border radius
    borderRadius: 6,
    borderRadiusXS: 2,
    borderRadiusSM: 4,
    borderRadiusLG: 8,
    borderRadiusXL: 12,

    // Box shadow
    boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    boxShadowSecondary: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    boxShadowTertiary: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',

    // Z-index
    zIndexBase: 0,
    zIndexPopupBase: 1000,
    zIndexPopup: 1300,
    zIndexModal: 2000,
    zIndexModalMask: 1000,
    zIndexMessage: 1010,
    zIndexNotification: 1010,
    zIndexPopover: 1030,
    zIndexTooltip: 1060,

    // Animation
    motionDurationFast: '0.15s',
    motionDurationMid: '0.2s',
    motionDurationSlow: '0.3s',
    motionEaseInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    motionEaseOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
    motionEaseIn: 'cubic-bezier(0.4, 0, 1, 1)',
  },
  components: {
    Layout: {
      colorBgHeader: '#ffffff',
      colorBgBody: '#f8fafc',
      colorBgTrigger: '#f1f5f9',
    },
    Sider: {
      colorBgCollapsedButton: '#ffffff',
      colorTextCollapsedButton: '#64748b',
    },
    Menu: {
      colorItemBgSelected: '#eff6ff',
      colorItemTextSelected: '#2563eb',
      colorItemBgHover: '#f8fafc',
      colorItemTextHover: '#0f172a',
      colorBgElevated: '#ffffff',
      colorItemBg: '#ffffff',
      colorItemText: '#64748b',
      colorSubItemBg: '#ffffff',
      colorActiveBarBorderWidth: 0,
      colorActiveBarWidth: 3,
      colorActiveBarHeight: 0,
      radiusItem: 8,
      radiusSubMenuItem: 8,
    },
    Button: {
      colorPrimary: '#2563eb',
      colorPrimaryHover: '#1d4ed8',
      colorPrimaryActive: '#1e40af',
      borderRadius: 8,
      controlHeight: 40,
      controlHeightSM: 32,
      controlHeightLG: 48,
    },
    Input: {
      borderRadius: 8,
      controlHeight: 40,
      controlHeightSM: 32,
      controlHeightLG: 48,
    },
    Card: {
      borderRadius: 12,
      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    },
    Modal: {
      borderRadius: 12,
    },
    Drawer: {
      borderRadius: 12,
    },
  },
  algorithm: undefined, // Use default algorithm
};
