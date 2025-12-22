import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useState } from 'react'
import InkParticles from '../../components/ink-particles'
import './index-ink.scss'

/**
 * 水墨蓝开场动画
 * 
 * 设计理念:
 * - 静中有动:画面早已存在,粒子微弱运行
 * - 气息流动:粒子略微聚散,不聚成形
 * - 产品浮现:UI 元素缓慢浮现,粒子退至背景
 * 
 * 动效原则:
 * - 克制胜于表现
 * - 气息重于形态
 * - 连续胜于瞬间
 * - 意境大于造型
 * 
 * 一句话标准:
 * 像一幅会"动"的水墨画,而不是特效展示
 */

export default function SplashInk() {
  const [stage, setStage] = useState(0)
  
  useEffect(() => {
    // 阶段 1:静中有动(0-300ms)
    // 背景和粒子已存在,无需动画
    
    // 阶段 2:气息流动(300-900ms)
    setTimeout(() => setStage(1), 300)
    
    // 阶段 3:产品浮现(900-1400ms)
    setTimeout(() => setStage(2), 900)
    
    // 进入首页(1400ms后)
    setTimeout(() => {
      Taro.reLaunch({ url: '/pages/index/index' })
    }, 1800)
  }, [])
  
  return (
    <View className='splash-ink-page'>
      {/* 水墨粒子背景层 */}
      <View className='particle-layer'>
        <InkParticles density='medium' speed={0.3} />
      </View>
      
      {/* 内容层 */}
      <View className='content-layer'>
        {/* 产品名称(阶段2浮现) */}
        <View className={`brand-container ${stage >= 1 ? 'show' : ''}`}>
          <Text className='brand-title'>健身记录</Text>
          <View className='brand-divider' />
          <Text className='brand-subtitle'>专注 · 记录 · 成长</Text>
        </View>
        
        {/* 底部装饰(阶段3浮现) */}
        <View className={`bottom-ornament ${stage >= 2 ? 'show' : ''}`}>
          <View className='ornament-line' />
        </View>
      </View>
    </View>
  )
}
