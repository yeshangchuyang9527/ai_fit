import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import './index.scss'

/**
 * B 节点 - 训练准备态
 * 
 * 设计目标:
 * - 降低开始训练的心理门槛
 * - 不要求用户做决策,只允许确认或微调
 * - 展示上一次训练摘要,提供轻提示
 * 
 * 为什么这样设计:
 * - 用户已经决定训练,不需要再次"说服"
 * - 展示上次训练让用户有延续感
 * - 轻提示而非指令,不制造压力
 * - 直接开始是主路径,调整是次要路径
 */

interface LastTraining {
  type: string
  duration: number
  exercises: Array<{
    name: string
    sets: number
    weight: number
    reps: number
  }>
}

export default function TrainingPrepare() {
  const [loading, setLoading] = useState(true)
  const [lastTraining, setLastTraining] = useState<LastTraining>({
    type: '胸+三头',
    duration: 45,
    exercises: [
      { name: '卧推', sets: 4, weight: 60, reps: 10 },
      { name: '上斜卧推', sets: 4, weight: 50, reps: 10 },
      { name: '绳索夹胸', sets: 3, weight: 40, reps: 12 },
    ],
  })

  useEffect(() => {
    loadLastTraining()
  }, [])

  const loadLastTraining = async () => {
    // 模拟加载(实际应调用 API)
    setTimeout(() => {
      setLoading(false)
    }, 500)
  }

  // C 节点 - 进入训练进行中
  const handleDirectStart = () => {
    // 直接开始,使用上次训练数据
    Taro.navigateTo({
      url: '/pages/training-session/index?mode=direct'
    })
  }

  const handleAdjustTraining = () => {
    // 调整训练,允许修改动作
    Taro.navigateTo({
      url: '/pages/training-session/index?mode=adjust'
    })
  }

  return (
    <View className='prepare-page'>
      {loading ? (
        <View className='skeleton-container'>
          <View className='skeleton skeleton-summary' />
          <View className='skeleton skeleton-button' />
        </View>
      ) : (
        <View className='content'>
          {/* 上次训练摘要 */}
          <View className='last-training-summary'>
            <Text className='summary-label'>上次训练</Text>
            <View className='summary-card'>
              <View className='summary-header'>
                <Text className='summary-type'>{lastTraining.type}</Text>
                <Text className='summary-duration'>{lastTraining.duration} 分钟</Text>
              </View>
              <View className='summary-exercises'>
                {lastTraining.exercises.map((exercise, index) => (
                  <View key={index} className='exercise-row'>
                    <Text className='exercise-name'>{exercise.name}</Text>
                    <Text className='exercise-data'>
                      {exercise.weight}kg × {exercise.reps} × {exercise.sets}组
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* 轻提示(非指令) */}
          <View className='light-hint'>
            <Text className='hint-text'>延续上次节奏</Text>
          </View>

          {/* 操作按钮 */}
          <View className='action-buttons'>
            {/* 主路径:直接开始 */}
            <View className='btn btn-primary' onClick={handleDirectStart}>
              <Text className='btn-text-primary'>直接开始</Text>
            </View>
            
            {/* 次要路径:调整训练 */}
            <View className='btn btn-secondary' onClick={handleAdjustTraining}>
              <Text className='btn-text-secondary'>调整训练</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  )
}
