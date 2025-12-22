import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useState } from 'react'
import './index-flow.scss'

/**
 * E 节点 - 训练完成页(情绪高潮点)
 * 
 * 设计目标:
 * - 给足完成感与正向反馈
 * - 深蓝色背景营造仪式感
 * - 大数字 + 清晰层级
 * - 克制动画(淡入 / 轻微上移 ≤12px)
 * - 不鸡血、不说教
 * - 页面停留 2-4 秒,不强制跳转
 * 
 * 为什么这样设计:
 * - 训练完成是情绪高潮点,需要明确的"收尾感"
 * - 深蓝色背景与日常页面区分,营造仪式感
 * - 大数字让用户直观感受成果
 * - 克制文案避免过度激励,保持专业感
 * - 停留时间充足,让用户有"完成"的心理确认
 */

interface TrainingData {
  duration: number
  exerciseCount: number
  totalSets: number
  totalWeight?: number
  consecutiveDays?: number
}

export default function TrainingCompleteFlow() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<TrainingData>({
    duration: 0,
    exerciseCount: 0,
    totalSets: 0,
  })

  useEffect(() => {
    // 从路由参数获取数据
    const params = Taro.getCurrentInstance().router?.params || {}
    setData({
      duration: Number(params.duration) || 45,
      exerciseCount: Number(params.exerciseCount) || 5,
      totalSets: Number(params.totalSets) || 18,
      totalWeight: Number(params.totalWeight) || 1260,
      consecutiveDays: Number(params.consecutiveDays) || 7,
    })

    // 动画流程
    setTimeout(() => setStep(1), 0)        // 背景渐显
    setTimeout(() => setStep(2), 200)      // 主数据淡入
    setTimeout(() => setStep(3), 600)      // 次要数据淡入
    setTimeout(() => setStep(4), 1000)     // 操作按钮淡入
  }, [])

  // F 节点 - 训练后分流
  const handleBackHome = () => {
    Taro.reLaunch({ url: '/pages/index/index' })
  }

  const handleViewRecords = () => {
    Taro.navigateTo({ url: '/pages/fitness/training-records/index' })
  }

  return (
    <View className={`complete-flow-page ${step >= 1 ? 'show-bg' : ''}`}>
      <View className='complete-content'>
        {/* 完成图标 */}
        <View className={`complete-icon ${step >= 2 ? 'show' : ''}`}>
          <Text className='icon-text'>✓</Text>
        </View>
        
        {/* 主标题(克制文案) */}
        <View className={`complete-title ${step >= 2 ? 'show' : ''}`}>
          <Text className='title-text'>已完成</Text>
          <Text className='subtitle-text'>今天的训练结束了</Text>
        </View>
        
        {/* 核心数据(大数字 + 清晰层级) */}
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
        
        {/* F 节点 - 操作按钮(选择权交还用户) */}
        <View className={`action-buttons ${step >= 4 ? 'show' : ''}`}>
          <View className='btn btn-primary' onClick={handleBackHome}>
            <Text className='btn-text'>返回首页</Text>
          </View>
          <View className='btn btn-secondary' onClick={handleViewRecords}>
            <Text className='btn-text-secondary'>查看训练记录</Text>
          </View>
        </View>
      </View>
    </View>
  )
}
