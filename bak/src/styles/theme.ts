/**
 * 蓝色体系设计系统
 * 关键词:稳定 / 清醒 / 克制 / 专业
 * 
 * 设计理念:
 * - 这是用户每天打开的健身产品,而不是展示设计能力的作品
 * - 建立"专业 / 自律 / 稳定 / 值得长期使用"的印象
 * - 像 Apple Fitness / Keep 高端版,而不是娱乐 App
 */

export const Colors = {
  // ==================== 蓝色主色系 ====================
  
  // Primary Blue - 主色(用于主按钮、高亮数据、关键操作)
  // 不科技冷、不医疗蓝、不廉价互联网蓝
  primary: '#2563EB',        // 稳定的深蓝
  primaryHover: '#1D4ED8',   // 按下态
  primaryLight: '#DBEAFE',   // 浅蓝背景
  
  // Secondary Blue - 辅助蓝(用于选中态、图表、标签)
  secondary: '#3B82F6',      // 辅助蓝
  secondaryLight: '#93C5FD', // 浅辅助蓝
  
  // Background Blue Tint - 极浅蓝灰(用于页面背景)
  background: '#F8FAFC',     // 主背景(极浅蓝灰)
  backgroundSecondary: '#F1F5F9', // 次级背景
  
  // ==================== 文字颜色体系 ====================
  
  // Text System
  textPrimary: '#0F172A',    // 主标题(近黑)
  textSecondary: '#475569',  // 正文(深灰)
  textTertiary: '#64748B',   // 辅助信息(蓝灰)
  textDisabled: '#94A3B8',   // 禁用态
  textWhite: '#FFFFFF',      // 白色文字
  
  // ==================== 卡片与分割 ====================
  
  card: '#FFFFFF',           // 卡片背景
  cardHover: '#F8FAFC',      // 卡片悬停
  divider: '#E2E8F0',        // 分割线
  border: '#CBD5E1',         // 边框
  
  // ==================== 功能色(保持克制) ====================
  
  success: '#10B981',        // 成功(绿色)
  successLight: '#D1FAE5',   // 浅成功背景
  
  warning: '#F59E0B',        // 警告(橙色)
  warningLight: '#FEF3C7',   // 浅警告背景
  
  error: '#EF4444',          // 错误(红色)
  errorLight: '#FEE2E2',     // 浅错误背景
  
  info: '#3B82F6',           // 信息(蓝色)
  infoLight: '#DBEAFE',      // 浅信息背景
  
  // ==================== 数据可视化色板 ====================
  
  chart: {
    blue1: '#2563EB',
    blue2: '#3B82F6',
    blue3: '#60A5FA',
    blue4: '#93C5FD',
    gray1: '#64748B',
    gray2: '#94A3B8',
  },
}

// ==================== 字体系统 ====================

export const FontSizes = {
  // 标题要"稳"
  titleLarge: 32,   // 大标题
  title: 24,        // 标题
  subtitle: 20,     // 副标题
  
  // 数据要"清楚"
  dataLarge: 40,    // 大数据
  data: 28,         // 数据
  
  // 正文
  body: 16,         // 正文
  bodySmall: 14,    // 小正文
  
  // 辅助文字弱存在感
  caption: 12,      // 说明文字
  micro: 10,        // 极小文字
}

export const LineHeights = {
  titleLarge: 40,
  title: 32,
  subtitle: 28,
  dataLarge: 48,
  data: 36,
  body: 24,
  bodySmall: 20,
  caption: 16,
  micro: 14,
}

export const FontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
}

// ==================== 间距系统(8px 体系) ====================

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

// ==================== 圆角系统(统一圆角) ====================

export const BorderRadius = {
  button: 8,        // 按钮
  card: 12,         // 卡片
  input: 8,         // 输入框
  tag: 4,           // 标签
  sheet: 16,        // 弹窗
  avatar: '50%',    // 头像
}

// ==================== 阴影系统(无重阴影) ====================

export const Shadows = {
  // 用边距和背景区分层级,不用重阴影
  card: '0 1px 3px rgba(15, 23, 42, 0.08)',
  cardHover: '0 4px 12px rgba(15, 23, 42, 0.12)',
  elevated: '0 8px 24px rgba(15, 23, 42, 0.16)',
  none: 'none',
}

// ==================== 动画系统(统一规范) ====================

export const Animation = {
  // 所有页面切换动画一致
  // 所有按钮反馈一致
  // 所有列表加载节奏一致
  
  duration: {
    fast: 200,      // 快速反馈
    normal: 300,    // 标准动画
    slow: 500,      // 慢速过渡
  },
  
  // Material Design Standard Easing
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
  splash: 9999,     // 开场动画最高层级
}

// ==================== 导出默认主题 ====================

export default {
  Colors,
  FontSizes,
  LineHeights,
  FontWeights,
  Spacing,
  BorderRadius,
  Shadows,
  Animation,
  ZIndex,
}
