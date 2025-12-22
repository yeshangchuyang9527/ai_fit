/**
 * 统一蓝色体系主题
 * 
 * 设计目标:
 * - 克制、稳定、不单调、不廉价
 * - 相同蓝色用不同明度区分层级
 * - 所有颜色必须来自 theme,禁止"临时颜色"
 * 
 * 为什么这样设计:
 * - 健身产品需要稳定感,蓝色是最佳选择
 * - 明度分层比色相变化更克制
 * - 统一变量管理确保一致性
 */

// ==================== 蓝色主色系(明度分层) ====================

export const BluePrimary = {
  // 主操作色
  default: '#2563EB',      // 主按钮、关键操作
  hover: '#1D4ED8',        // 按下态
  light: '#DBEAFE',        // 浅蓝背景
  lighter: '#EFF6FF',      // 极浅蓝背景
  
  // 明度分层
  900: '#1E3A8A',          // 最深(开场动画、深色背景)
  800: '#1E40AF',
  700: '#1D4ED8',
  600: '#2563EB',          // 主色
  500: '#3B82F6',          // 辅助
  400: '#60A5FA',
  300: '#93C5FD',
  200: '#BFDBFE',
  100: '#DBEAFE',
  50: '#EFF6FF',
}

// ==================== 蓝灰色背景系(明度分层) ====================

export const BlueGray = {
  // 页面背景
  bg: '#F8FAFC',           // 主背景(极浅蓝灰)
  bgSecondary: '#F1F5F9',  // 次级背景
  
  // 文字颜色
  text900: '#0F172A',      // 主标题(近黑)
  text700: '#334155',      // 副标题
  text600: '#475569',      // 正文(深灰)
  text500: '#64748B',      // 辅助信息(蓝灰)
  text400: '#94A3B8',      // 禁用态
  text300: '#CBD5E1',      // 分割线
  
  // 卡片与边框
  card: '#FFFFFF',         // 卡片背景
  divider: '#E2E8F0',      // 分割线
  border: '#CBD5E1',       // 边框
}

// ==================== 功能色(克制使用) ====================

export const Functional = {
  success: '#10B981',      // 成功(绿色)
  successLight: '#D1FAE5',
  
  warning: '#F59E0B',      // 警告(橙色)
  warningLight: '#FEF3C7',
  
  error: '#EF4444',        // 错误(红色)
  errorLight: '#FEE2E2',
  
  info: '#3B82F6',         // 信息(蓝色)
  infoLight: '#DBEAFE',
}

// ==================== 数据可视化色板(蓝色为主) ====================

export const Chart = {
  primary: '#2563EB',
  secondary: '#3B82F6',
  tertiary: '#60A5FA',
  quaternary: '#93C5FD',
  gray1: '#64748B',
  gray2: '#94A3B8',
}

// ==================== 字体系统 ====================

export const FontSize = {
  // 标题要"稳"
  titleLarge: 32,
  title: 24,
  subtitle: 20,
  
  // 数据要"清楚"
  dataLarge: 40,
  data: 28,
  dataSmall: 20,
  
  // 正文
  body: 16,
  bodySmall: 14,
  
  // 辅助文字弱存在感
  caption: 12,
  micro: 10,
}

export const LineHeight = {
  titleLarge: 40,
  title: 32,
  subtitle: 28,
  dataLarge: 48,
  data: 36,
  dataSmall: 28,
  body: 24,
  bodySmall: 20,
  caption: 16,
  micro: 14,
}

export const FontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
}

// ==================== 间距系统(8px 网格) ====================

export const Spacing = {
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  xxxxl: 64,
}

// ==================== 圆角系统 ====================

export const BorderRadius = {
  button: 8,
  card: 12,
  cardLarge: 16,
  input: 8,
  tag: 4,
  sheet: 16,
  avatar: '50%',
}

// ==================== 阴影系统(无重阴影) ====================

export const Shadow = {
  // 卡片无重阴影,用留白和背景区分层级
  card: '0 1px 3px rgba(15, 23, 42, 0.08)',
  cardHover: '0 4px 12px rgba(15, 23, 42, 0.12)',
  elevated: '0 8px 24px rgba(15, 23, 42, 0.16)',
  button: '0 4px 12px rgba(37, 99, 235, 0.2)',  // 蓝色阴影
  none: 'none',
}

// ==================== 动画系统 ====================

export const Animation = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
    decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
    accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
  },
}

// ==================== Z-Index 层级 ====================

export const ZIndex = {
  base: 1,
  dropdown: 10,
  sticky: 50,
  modal: 100,
  toast: 1000,
  splash: 9999,
}

// ==================== 导出统一主题 ====================

export const Theme = {
  BluePrimary,
  BlueGray,
  Functional,
  Chart,
  FontSize,
  LineHeight,
  FontWeight,
  Spacing,
  BorderRadius,
  Shadow,
  Animation,
  ZIndex,
}

export default Theme
