// 自定义蓝色主题配置 - 基于 #0066ff 按钮色和 #ebf4ff 背景色系

export const customBlueTheme = {
  id: 'custom-blue',
  name: 'Custom Blue',
  description: '基于 #0066ff 按钮色和 #ebf4ff 背景色系的优化样式风格',

  // 主题配置
  seeds: {
    // 主色种子
    primary: '#0066ff',

    // 背景色种子
    background: '#ebf4ff',

    // 辅助色种子
    success: '#50b060',
    warning: '#c0a080',
    error: '#c080a0',
    info: '#0066ff',

    // 中性色种子
    neutral: '#f3f4f6',
  },

  // 完整的颜色配置
  colors: {
    // 主色色阶
    primary: [
      '#0a0f1f', // 最深
      '#121b33',
      '#1a2649',
      '#22305d',
      '#293972',
      '#305090',
      '#3a5faf',
      '#4d6fc4',
      '#6680d9',
      '#8096ff',
      '#a6c1ff',
      '#ebf4ff', // 最浅
    ],

    // 成功色阶
    success: [
      '#062f15',
      '#0f401f',
      '#185028',
      '#206031',
      '#28703a',
      '#308042',
      '#38904b',
      '#40a053',
      '#50b060',
      '#60c070',
      '#90d0a0',
      '#e8f5e8',
    ],

    // 警告色阶
    warning: [
      '#2f1f0f',
      '#40301f',
      '#504020',
      '#605030',
      '#706040',
      '#807050',
      '#908060',
      '#a09070',
      '#c0a080',
      '#d0b090',
      '#e0c0a0',
      '#f8f0e0',
    ],

    // 错误色阶
    error: [
      '#2f0f1f',
      '#401f33',
      '#502040',
      '#603050',
      '#704060',
      '#805070',
      '#906080',
      '#a07090',
      '#c080a0',
      '#d090b0',
      '#e0a0c0',
      '#f8e8f0',
    ],

    // 中性色色阶
    neutral: [
      '#0a0a0a',
      '#1a1a1a',
      '#2a2a2a',
      '#3a3a3a',
      '#4a4a4a',
      '#5a5a5a',
      '#6a6a6a',
      '#7a7a7a',
      '#8a8a8a',
      '#9a9a9a',
      '#aaaaaa',
      '#f0f0f0',
    ],
  },

  // 组件配置
  components: {
    button: {
      primary: {
        backgroundColor: '#0066ff',
        color: '#ffffff',
        hover: {
          backgroundColor: '#0052cc',
          transform: 'translateY(-1px)',
        },
        active: {
          backgroundColor: '#0040aa',
          transform: 'translateY(0)',
        },
      },
      secondary: {
        backgroundColor: 'transparent',
        color: '#0066ff',
        borderColor: '#c8dfff',
        hover: {
          backgroundColor: '#e8f0ff',
        },
      },
      ghost: {
        backgroundColor: 'transparent',
        color: '#1a2649',
        hover: {
          backgroundColor: '#e8f0ff',
        },
      },
    },

    input: {
      backgroundColor: '#ffffff',
      borderColor: '#e8f0ff',
      focus: {
        borderColor: '#0066ff',
        boxShadow: '0 0 0 3px #ebf4ff',
      },
      placeholder: {
        color: '#4d6fc4',
      },
    },

    card: {
      backgroundColor: '#ffffff',
      borderColor: '#e8f0ff',
      hover: {
        borderColor: '#c8dfff',
        boxShadow: '0 4px 8px rgba(0, 102, 255, 0.1)',
      },
    },

    nav: {
      backgroundColor: '#ebf4ff',
      borderColor: '#e8f0ff',
      item: {
        color: '#22305d',
        hover: {
          backgroundColor: '#e8f0ff',
          color: '#1a2649',
        },
        active: {
          backgroundColor: '#0066ff',
          color: '#ffffff',
        },
      },
    },

    badge: {
      primary: {
        backgroundColor: 'rgba(0, 102, 255, 0.24)',
        color: '#0066ff',
      },
      success: {
        backgroundColor: '#d0b090',
        color: '#c0a080',
      },
      warning: {
        backgroundColor: '#e0c0a0',
        color: '#c0a080',
      },
      error: {
        backgroundColor: '#e0a0c0',
        color: '#c080a0',
      },
    },
  },

  // 排版配置
  typography: {
    fontFamily: {
      sans: '"Inter", "Inter Fallback", system-ui, -apple-system, sans-serif',
      mono: '"IBM Plex Mono", "IBM Plex Mono Fallback", monospace',
    },
    fontSize: {
      xs: '12px',
      sm: '13px',
      base: '14px',
      lg: '16px',
      xl: '18px',
      '2xl': '20px',
      '3xl': '24px',
      '4xl': '32px',
      '5xl': '48px',
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      none: 1,
      tight: 1.25,
      snug: 1.375,
      normal: 1.5,
      relaxed: 1.625,
      loose: 2,
    },
  },

  // 间距配置
  spacing: {
    xs: '0.25rem', // 4px
    sm: '0.5rem',  // 8px
    md: '0.75rem', // 12px
    lg: '1rem',    // 16px
    xl: '1.5rem',  // 24px
    '2xl': '2rem', // 32px
    '3xl': '2.5rem', // 40px
    '4xl': '3rem', // 48px
    '5xl': '4rem', // 64px
  },

  // 圆角配置
  borderRadius: {
    xs: '0.125rem', // 2px
    sm: '0.25rem',  // 4px
    md: '0.375rem', // 6px
    lg: '0.5rem',   // 8px
    xl: '0.75rem',  // 12px
    '2xl': '1rem',  // 16px
    full: '9999px',
  },

  // 阴影配置
  shadows: {
    xs: '0 1px 2px rgba(0, 102, 255, 0.1)',
    sm: '0 2px 4px rgba(0, 102, 255, 0.1)',
    md: '0 4px 8px rgba(0, 102, 255, 0.1)',
    lg: '0 8px 16px rgba(0, 102, 255, 0.1)',
    xl: '0 16px 32px rgba(0, 102, 255, 0.1)',
  },

  // 过渡配置
  transitions: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    normal: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  },

  // Z-Index 配置
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
  },

  // 响应式断点
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },

  // 应用场景配置
  presets: {
    light: {
      background: '#ffffff',
      surface: '#ebf4ff',
      text: '#1a2649',
      textSecondary: '#22305d',
      border: '#e8f0ff',
    },
    dark: {
      background: '#0a0f1f',
      surface: '#121b33',
      text: '#e8f0ff',
      textSecondary: '#c8dfff',
      border: '#1a2649',
    },
    highContrast: {
      background: '#ffffff',
      text: '#000000',
      border: '#000000',
    },
  },

  // 工具类映射
  utilities: {
    colors: {
      primary: '#0066ff',
      secondary: '#8096ff',
      success: '#50b060',
      warning: '#c0a080',
      error: '#c080a0',
      info: '#0066ff',
    },
    backgrounds: {
      white: '#ffffff',
      primary: '#ebf4ff',
      secondary: '#e8f0ff',
      transparent: 'transparent',
    },
  },

  // 动画配置
  animations: {
    fadeIn: {
      keyframes: {
        from: { opacity: 0 },
        to: { opacity: 1 },
      },
      duration: '200ms',
      timing: 'ease-in-out',
    },
    slideUp: {
      keyframes: {
        from: { transform: 'translateY(10px)', opacity: 0 },
        to: { transform: 'translateY(0)', opacity: 1 },
      },
      duration: '200ms',
      timing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
  },

  // 自定义配置
  custom: {
    focusRing: {
      color: '#0066ff80',
      offset: '#ebf4ff',
      width: '2px',
      offsetWidth: '2px',
    },
    hover: {
      primary: '#e8f0ff',
      secondary: '#d8e8ff',
      tertiary: '#c8dfff',
    },
    loading: {
      spinnerSize: '16px',
      spinnerColor: '#0066ff',
    },
  },
};

// 导出主题相关的常量
export const themeConstants = {
  PRIMARY_COLOR: '#0066ff',
  PRIMARY_LIGHT: '#ebf4ff',
  PRIMARY_DARK: '#0040aa',
  HOVER_LIGHT: '#e8f0ff',
  HOVER_DARK: '#d8e8ff',
  BORDER_LIGHT: '#e8f0ff',
  BORDER_DARK: '#c8dfff',
  TEXT_PRIMARY: '#1a2649',
  TEXT_SECONDARY: '#22305d',
};

// 导出工具函数
export const themeUtils = {
  // 获取颜色值
  getColor: (type: string, shade: number) => {
    const shades = customBlueTheme.colors[type as keyof typeof customBlueTheme.colors];
    return shades?.[shade] || '#000000';
  },

  // 生成 RGBA 颜色
  toRGBA: (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  },

  // 计算对比度
  getContrast: (color1: string, color2: string) => {
    // 简化的对比度计算
    return color1 === '#ffffff' ? 'dark' : 'light';
  },

  // 检查颜色是否为浅色
  isLight: (color: string) => {
    const rgb = parseInt(color.slice(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb >> 0) & 0xff;
    return (r * 0.299 + g * 0.587 + b * 0.114) > 186;
  },
};

// 默认导出
export default customBlueTheme;