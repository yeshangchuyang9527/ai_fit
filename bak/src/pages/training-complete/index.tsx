import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useState } from 'react'
import './index.scss'

/**
 * 训练完成页
 * 
 * 设计目标:
 * - 明确的完成感
 * - 正向反馈
 * - 自然收尾,而不是突然跳走
 * 
 * 为什么这样设计:
 * - 健身是需要正向激励的行为,完成训练后需要明确的"仪式感"
 * - 大数字展示让用户直观感受到自己的付出
 * - 连续天数激励用户保持习惯
 * - 2秒延迟让数据有呈现时间,不会"闪过"
 */

interface TrainingCompleteProps {
  // 训练数据
  duration?: number        // 训练时长(分钟)
  exerciseCount?: number   // 动作数量
  totalSets?: number       // 总组数
  totalWeight?: number     // 总重量(kg)
  consecutiveDays?: number // 连续训练天数
}

export default function TrainingComplete() {
  const [step, setStep] = useState(0)
  
  // 从路由参数获取数据(实际使用时从上一页传入)
  const params = Taro.getCurrentInstance().router?.params || {}
  const data: TrainingCompleteProps = {
    duration: Number(params.duration) || 45,
    exerciseCount: Number(params.exerciseCount) || 6,
    totalSets: Number(params.totalSets) || 18,
    totalWeight: Number(params.totalWeight) || 1260,
    consecutiveDays: Number(params.consecutiveDays) || 7,
  }

  useEffect(() => {
    // Step 1: 背景渐显 (0-200ms)
    setTimeout(() => setStep(1), 0)
    
    // Step 2: 主数据淡入 (200-600ms)
    setTimeout(() => setStep(2), 200)
    
    // Step 3: 次要数据淡入 (600-1000ms)
    setTimeout(() => setStep(3), 600)
    
    // Step 4: 操作按钮淡入 (1000ms+)
    setTimeout(() => setStep(4), 1000)
  }, [])

  const handleBackHome = () => {
    Taro.reLaunch({ url: '/pages/index/index' })
  }

  const handleViewRecords = () => {
    Taro.navigateTo({ url: '/pages/fitness/training-records/index' })
  }

  return (
    <View className={`complete-page ${step >= 1 ? 'show-bg' : ''}`}>
      <View className='complete-content'>
        {/* 完成图标 */}
        <View className={`complete-icon ${step >= 2 ? 'show' : ''}`}>
          <Text className='icon-text'>✓</Text>
        </View>
        
        {/* 主标题 */}
        <View className={`complete-title ${step >= 2 ? 'show' : ''}`}>
          <Text className='title-text'>训练完成</Text>
        </View>
        
        {/* 核心数据 */}
        <View className={`data-cards ${step >= 2 ? 'show' : ''}`}>
          <View className='data-card'>
            <Text className='data-value'>{data.duration}</Text>
            <Text className='data-label'>分钟</Text>
          </View>
          <View className='data-card'>
            <Text className='data-value'>{data.exerciseCount}</Text>
            <Text className='data-label'>动作</Text>
          </View>
          <View className='data-card'>
            <Text className='data-value'>{data.totalSets}</Text>
            <Text className='data-label'>组</Text>
          </View>
        </View>
        
        {/* 次要数据 */}
        <View className={`secondary-data ${step >= 3 ? 'show' : ''}`}>
          {data.totalWeight && data.totalWeight > 0 && (
            <View className='secondary-item'>
              <Text className='secondary-label'>总重量</Text>
              <Text className='secondary-value'>{data.totalWeight} kg</Text>
            </View>
          )}
          {data.consecutiveDays && data.consecutiveDays > 0 && (
            <View className='secondary-item highlight'>
              <Text className='secondary-label'>连续训练</Text>
              <Text className='secondary-value'>{data.consecutiveDays} 天</Text>
            </View>
          )}
        </View>
        
        {/* 操作按钮 */}
        <View className={`action-buttons ${step >= 4 ? 'show' : ''}`}>
          <View className='btn btn-primary' onClick={handleBackHome}>
            <Text className='btn-text'>返回首页</Text>
          </View>
          <View className='btn btn-secondary' onClick={handleViewRecords}>
            <Text className='btn-text-secondary'>查看记录</Text>
          </View>
        </View>
      </View>
    </View>
  )
}
