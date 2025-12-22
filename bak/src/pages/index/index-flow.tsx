import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import './index-flow.scss'

/**
 * A 节点 - 训练前首页进入态
 * 
 * 设计目标:
 * - 用户 3 秒内明确:今天是否适合训练、是否可以直接开始
 * - 信息极简,不制造心理负担
 * - 不展示社区内容,不出现评价性语言
 * 
 * 为什么这样设计:
 * - 健身是长期行为,不需要每天"说服"用户
 * - 极简信息让用户快速决策,不产生焦虑
 * - 一个明确主行动按钮,降低决策成本
 */

interface TodayStatus {
  isRestDay: boolean        // 是否休息日
  lastTraining?: {
    type: string            // 训练类型
    duration: number        // 时长(分钟)
    daysAgo: number         // 距今天数
  }
  weekTrainingCount: number // 本周已训练次数
}

export default function IndexFlow() {
  const [loading, setLoading] = useState(true)
  const [todayStatus, setTodayStatus] = useState<TodayStatus>({
    isRestDay: false,
    weekTrainingCount: 3,
    lastTraining: {
      type: '胸+三头',
      duration: 45,
      daysAgo: 1,
    },
  })

  useEffect(() => {
    loadTodayStatus()
  }, [])

  const loadTodayStatus = async () => {
    // 模拟加载(实际应调用 API)
    // G 节点 - 从本地存储或 API 获取上次训练数据
    setTimeout(() => {
      setLoading(false)
      // 实际应从 API 获取真实数据
    }, 600)
  }

  // B 节点 - 进入训练准备态
  const handleStartTraining = () => {
    Taro.navigateTo({ url: '/pages/training-prepare/index' })
  }

  return (
    <View className='flow-home-page'>
      {loading ? (
        // Skeleton 加载
        <View className='skeleton-container'>
          <View className='skeleton skeleton-status' />
          <View className='skeleton skeleton-button' />
        </View>
      ) : (
        <View className='content'>
          {/* A 节点 - 今日状态(极简) */}
          <View className='today-status-simple'>
            {todayStatus.isRestDay ? (
              // 休息日
              <View className='status-content'>
                <Text className='status-title'>今日休息</Text>
                <Text className='status-subtitle'>恢复同样重要</Text>
              </View>
            ) : (
              // 训练日
              <View className='status-content'>
                <Text className='status-title'>准备好了吗</Text>
                {todayStatus.lastTraining && (
                  <Text className='status-subtitle'>
                    {todayStatus.lastTraining.daysAgo === 1 ? '昨天' : `${todayStatus.lastTraining.daysAgo} 天前`}
                    训练了 {todayStatus.lastTraining.type}
                  </Text>
                )}
              </View>
            )}
          </View>

          {/* 主行动按钮(唯一焦点) */}
          {!todayStatus.isRestDay && (
            <View className='main-action-simple'>
              <View className='action-btn-large' onClick={handleStartTraining}>
                <Text className='action-text-large'>开始今天的训练</Text>
              </View>
            </View>
          )}

          {/* G 节点 - 隐性连续性(余温) */}
          {todayStatus.lastTraining && (
            <View className='continuity-info'>
              <View className='info-item'>
                <Text className='info-label'>距离上次训练</Text>
                <Text className='info-value'>
                  {todayStatus.lastTraining.daysAgo === 1 ? '1 天' : `${todayStatus.lastTraining.daysAgo} 天`}
                </Text>
              </View>
              <View className='info-divider' />
              <View className='info-item'>
                <Text className='info-label'>本周已训练</Text>
                <Text className='info-value'>{todayStatus.weekTrainingCount} 次</Text>
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  )
}
