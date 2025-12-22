/**
 * 水墨蓝色彩体系
 * 
 * 设计理念:
 * - 像墨在水中散开,而不是"被点亮"
 * - 克制胜于表现,气息重于形态
 * - 低饱和度,高灰度,偏黑偏灰
 * 
 * 禁止使用:
 * - 高饱和蓝 / 科技蓝 / 荧光色
 * - 橙红 / 金色 / 强对比
 */

export const InkBlueTheme = {
  // ==================== 主背景色(青黛蓝/墨蓝) ====================
  background: {
    // 主背景 - 深邃的墨蓝,偏黑
    primary: '#0F1419',      // 接近黑的墨蓝
    secondary: '#1A1F2E',    // 稍浅的青黛蓝
    tertiary: '#242936',     // 更浅一层的墨蓝
  },

  // ==================== 过渡色(雾蓝/青灰) ====================
  transition: {
    fog: '#3A4556',          // 雾蓝 - 用于卡片背景
    mist: '#4A5568',         // 青灰 - 用于分隔线
    haze: '#5A6575',         // 薄雾 - 用于次要元素
  },

  // ==================== 粒子颜色(接近墨色) ====================
  particle: {
    // 粒子基础色 - 接近墨色,仅靠透明度区分
    base: '#6B7280',         // 墨色基调
    light: '#8B92A0',        // 浅墨
    lighter: '#A0A8B8',      // 更浅的墨
    
    // 粒子透明度建议
    opacity: {
      dense: 0.4,            // 密集区域
      medium: 0.2,           // 中等密度
      sparse: 0.08,          // 稀疏区域
      ambient: 0.03,         // 环境粒子
    },
  },

  // ==================== 文字色(低对比) ====================
  text: {
    // 主文字 - 不用纯白,用带灰的白
    primary: '#E5E7EB',      // 主标题
    secondary: '#D1D5DB',    // 正文
    tertiary: '#9CA3AF',     // 辅助信息
    disabled: '#6B7280',     // 禁用态
    
    // 强调色 - 用于关键数据
    accent: '#CBD5E0',       // 数据高亮
  },

  // ==================== 交互色(克制) ====================
  interactive: {
    // 主按钮 - 不用鲜艳色,用雾蓝
    primary: '#4A5568',
    primaryHover: '#5A6575',
    primaryActive: '#3A4556',
    
    // 次要按钮 - 更低调
    secondary: '#2D3748',
    secondaryHover: '#3A4556',
    secondaryActive: '#1A1F2E',
  },

  // ==================== 边框色(极弱) ====================
  border: {
    subtle: 'rgba(107, 114, 128, 0.1)',   // 极弱边框
    light: 'rgba(107, 114, 128, 0.2)',    // 轻边框
    medium: 'rgba(107, 114, 128, 0.3)',   // 中等边框
  },

  // ==================== 阴影(气韵感) ====================
  shadow: {
    // 不用硬阴影,用扩散感
    ambient: '0 0 40px rgba(0, 0, 0, 0.3)',
    soft: '0 4px 20px rgba(0, 0, 0, 0.2)',
    medium: '0 8px 30px rgba(0, 0, 0, 0.25)',
  },
}

/**
 * 水墨蓝渐变
 * 
 * 用于背景渐变,营造深度感
 */
export const InkBlueGradients = {
  // 主背景渐变 - 从深到浅
  backgroundVertical: 'linear-gradient(180deg, #0F1419 0%, #1A1F2E 100%)',
  
  // 卡片背景渐变 - 极微弱
  cardSubtle: 'linear-gradient(135deg, rgba(58, 69, 86, 0.3) 0%, rgba(42, 51, 66, 0.2) 100%)',
  
  // 粒子层渐变 - 用于粒子背景
  particleLayer: 'radial-gradient(circle at 50% 50%, rgba(107, 114, 128, 0.05) 0%, transparent 70%)',
}

/**
 * 使用示例
 */
export const InkBlueUsageExample = `
// 背景
background-color: ${InkBlueTheme.background.primary};

// 文字
color: ${InkBlueTheme.text.primary};

// 粒子
background-color: ${InkBlueTheme.particle.base};
opacity: ${InkBlueTheme.particle.opacity.medium};

// 渐变背景
background: ${InkBlueGradients.backgroundVertical};
`

export default InkBlueTheme
