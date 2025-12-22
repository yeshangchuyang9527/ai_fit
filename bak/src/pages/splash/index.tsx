import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useState } from 'react'
import './index.scss'

/**
 * 开场动画页面
 * 
 * 设计目标:
 * - 建立"专业 / 自律 / 稳定 / 值得长期使用"的第一印象
 * - 像 Apple Fitness / Keep 高端版,而不是娱乐 App
 * 
 * 动画流程(总时长 1.4s):
 * Step 1 (0-300ms):   纯色深蓝背景渐显
 * Step 2 (300-900ms): 产品名轻微上移 + 淡入
 * Step 3 (900-1400ms): 底部理念文案淡入
 * Step 4 (1400ms+):   整体轻微上推,进入首页
 */

export default function Splash() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    // Step 1: 背景渐显 (0-300ms)
    setTimeout(() => setStep(1), 0)
    
    // Step 2: Logo 淡入上移 (300-900ms)
    setTimeout(() => setStep(2), 300)
    
    // Step 3: 文案淡入 (900-1400ms)
    setTimeout(() => setStep(3), 900)
    
    // Step 4: 进入首页 (1400ms+)
    setTimeout(() => {
      setStep(4)
      // 使用 reLaunch 而非 navigateTo,无跳转感
      setTimeout(() => {
        Taro.reLaunch({
          url: '/pages/index/index',
        })
      }, 200)
    }, 1400)
  }, [])

  return (
    <View className={`splash-page ${step >= 1 ? 'show-bg' : ''}`}>
      <View className={`splash-content ${step >= 4 ? 'exit' : ''}`}>
        {/* Logo / 产品名 */}
        <View className={`splash-logo ${step >= 2 ? 'show' : ''}`}>
          <Text className='logo-text'>健身社区</Text>
        </View>
        
        {/* 理念文案 */}
        <View className={`splash-slogan ${step >= 3 ? 'show' : ''}`}>
          <Text className='slogan-text'>专注 · 记录 · 成长</Text>
        </View>
      </View>
    </View>
  )
}
