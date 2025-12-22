import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import InkParticles from '../../components/ink-particles'
import './index-ink.scss'

/**
 * 水墨蓝风格首页
 * 
 * 设计理念:
 * - 留白充足,不堆砌功能
 * - 低对比度,克制优雅
 * - 粒子作为环境层,密度降低
 * - 呼吸感,内敛力量
 */

interface TrainingRecord {
  id: number
  type: string
  duration: number
  date: string
  exercises: number
}

export default function IndexInk() {
  const [loading, setLoading] = useState(true)
  const [records, setRecords] = useState<TrainingRecord[]>([
    {
      id: 1,
      type: '胸+三头',
      duration: 45,
      date: '今天',
      exercises: 5,
    },
    {
      id: 2,
      type: '背+二头',
      duration: 50,
      date: '昨天',
      exercises: 6,
    },
    {
      id: 3,
      type: '腿部训练',
      duration: 60,
      date: '2天前',
      exercises: 4,
    },
  ])
  
  useEffect(() => {
    setTimeout(() => setLoading(false), 600)
  }, [])
  
  const handleStartTraining = () => {
    Taro.navigateTo({ url: '/pages/training-prepare/index' })
  }
  
  const handleRecordDetail = (id: number) => {
    Taro.navigateTo({ url: `/pages/fitness/training-detail/index?id=${id}` })
  }
  
  return (
    <View className='index-ink-page'>
      {/* 环境粒子层(密度降低) */}
      <View className='ambient-particle-layer'>
        <InkParticles density='low' speed={0.2} ambient />
      </View>
      
      {/* 内容层 */}
      <ScrollView className='content-layer' scrollY>
        {/* 顶部留白 */}
        <View className='top-spacer' />
        
        {/* 主标题区(极简) */}
        <View className='header-section'>
          <Text className='page-title'>训练</Text>
          <Text className='page-subtitle'>持续精进</Text>
        </View>
        
        {/* 主行动按钮 */}
        <View className='main-action-section'>
          <View className='action-card' onClick={handleStartTraining}>
            <Text className='action-title'>开始今天的训练</Text>
            <View className='action-divider' />
            <Text className='action-hint'>延续昨天的节奏</Text>
          </View>
        </View>
        
        {/* 训练记录列表 */}
        <View className='records-section'>
          <Text className='section-label'>近期记录</Text>
          
          {loading ? (
            // 骨架屏
            <View className='skeleton-list'>
              {[1, 2, 3].map(i => (
                <View key={i} className='skeleton-card' />
              ))}
            </View>
          ) : (
            <View className='records-list'>
              {records.map(record => (
                <View
                  key={record.id}
                  className='record-card'
                  onClick={() => handleRecordDetail(record.id)}
                >
                  <View className='record-header'>
                    <Text className='record-type'>{record.type}</Text>
                    <Text className='record-date'>{record.date}</Text>
                  </View>
                  <View className='record-meta'>
                    <View className='meta-item'>
                      <Text className='meta-value'>{record.duration}</Text>
                      <Text className='meta-label'>分钟</Text>
                    </View>
                    <View className='meta-divider' />
                    <View className='meta-item'>
                      <Text className='meta-value'>{record.exercises}</Text>
                      <Text className='meta-label'>动作</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
        
        {/* 底部留白 */}
        <View className='bottom-spacer' />
      </ScrollView>
    </View>
  )
}
