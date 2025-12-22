import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import './index-optimized.scss'

/**
 * 优化后的健身首页
 * 
 * 设计目标:
 * - 用户 3 秒内明确:今天是否训练、上次训练情况、下一步该做什么
 * 
 * 为什么这样设计:
 * - 首屏信息重排,优先展示"今日状态"而非功能入口
 * - 上次训练摘要让用户快速回顾,建立连续感
 * - 主行动按钮明确下一步,减少决策成本
 * - 不堆功能,不把社区内容放首屏
 * - 通过字体和间距体现层级
 */

interface TodayStatus {
  trained: boolean
  lastTraining?: {
    date: string
    type: string
    duration: number
  }
  consecutiveDays: number
}

export default function IndexOptimized() {
  const [loading, setLoading] = useState(true)
  const [todayStatus, setTodayStatus] = useState<TodayStatus>({
    trained: false,
    consecutiveDays: 7,
    lastTraining: {
      date: '昨天 18:30',
      type: '胸+三头',
      duration: 45,
    },
  })
  const [recentRecords, setRecentRecords] = useState<any[]>([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    // 模拟加载(实际应调用 API)
    setTimeout(() => {
      setLoading(false)
      // 模拟数据
      setRecentRecords([
        { id: 1, date: '昨天', type: '胸+三头', sets: 18 },
        { id: 2, date: '12-19', type: '背+二头', sets: 16 },
        { id: 3, date: '12-17', type: '腿', sets: 20 },
      ])
    }, 800)
  }

  const handleStartTraining = () => {
    Taro.navigateTo({ url: '/pages/quick-record/index' })
  }

  const handleViewRecords = () => {
    Taro.navigateTo({ url: '/pages/fitness/training-records/index' })
  }

  return (
    <View className='home-page'>
      {loading ? (
        // Skeleton 加载状态
        <View className='skeleton-container'>
          <View className='skeleton-status'>
            <View className='skeleton skeleton-title' />
            <View className='skeleton skeleton-text' />
            <View className='skeleton skeleton-text' />
          </View>
          <View className='skeleton-action'>
            <View className='skeleton skeleton-button' />
          </View>
        </View>
      ) : (
        <ScrollView className='content' scrollY>
          {/* 今日状态 */}
          <View className='today-status'>
            <View className='status-badge'>
              <Text className='badge-text'>
                {todayStatus.trained ? '已训练' : '未训练'}
              </Text>
            </View>
            
            <Text className='status-title'>
              {todayStatus.trained ? '今日训练已完成' : '准备好了吗'}
            </Text>
            
            {todayStatus.consecutiveDays > 0 && (
              <View className='streak-info'>
                <Text className='streak-icon'>🔥</Text>
                <Text className='streak-text'>
                  连续训练 {todayStatus.consecutiveDays} 天
                </Text>
              </View>
            )}
          </View>

          {/* 上次训练摘要 */}
          {todayStatus.lastTraining && (
            <View className='last-training'>
              <Text className='section-label'>上次训练</Text>
              <View className='training-summary'>
                <View className='summary-row'>
                  <Text className='summary-type'>{todayStatus.lastTraining.type}</Text>
                  <Text className='summary-duration'>{todayStatus.lastTraining.duration} 分钟</Text>
                </View>
                <Text className='summary-date'>{todayStatus.lastTraining.date}</Text>
              </View>
            </View>
          )}

          {/* 主行动按钮 */}
          <View className='main-action'>
            <View className='action-btn primary' onClick={handleStartTraining}>
              <Text className='action-text'>
                {todayStatus.trained ? '继续记录' : '开始训练'}
              </Text>
            </View>
          </View>

          {/* 最近记录 */}
          <View className='recent-section'>
            <View className='section-header'>
              <Text className='section-title'>最近记录</Text>
              <Text className='section-more' onClick={handleViewRecords}>
                查看全部 ›
              </Text>
            </View>
            
            <View className='record-list'>
              {recentRecords.map(record => (
                <View key={record.id} className='record-item'>
                  <View className='record-left'>
                    <Text className='record-type'>{record.type}</Text>
                    <Text className='record-date'>{record.date}</Text>
                  </View>
                  <Text className='record-sets'>{record.sets} 组</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  )
}
