import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { fitnessApi } from '../../services/api'
import type { TrainingRecordVO } from '../../types/api'
import './index.scss'

export default function Index() {
  const [records, setRecords] = useState<TrainingRecordVO[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    loadRecords()
  }, [])

  const loadRecords = async (refresh = false) => {
    try {
      const currentPage = refresh ? 1 : page
      const result = await fitnessApi.getTrainingRecords({
        page: currentPage,
        pageSize: 20,
      })

      if (result.code === 0) {
        const newRecords = refresh ? result.data.list : [...records, ...result.data.list]
        setRecords(newRecords)
        setHasMore(currentPage < result.data.totalPages)
        setPage(currentPage + 1)
      }
    } catch (error) {
      console.error('加载训练记录失败:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = () => {
    setLoading(true)
    setPage(1)
    loadRecords(true)
  }

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      loadRecords()
    }
  }

  const goToAdd = () => {
    Taro.navigateTo({
      url: '/pages/fitness/training-records/add',
    })
  }

  const goToBodyMetrics = () => {
    Taro.navigateTo({
      url: '/pages/fitness/body-metrics/index',
    })
  }

  const goToGoals = () => {
    Taro.navigateTo({
      url: '/pages/fitness/goals/index',
    })
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const month = date.getMonth() + 1
    const day = date.getDate()
    return `${month}月${day}日`
  }

  return (
    <View className='fitness-page'>
      {/* 顶部功能卡片 */}
      <View className='feature-cards'>
        <View className='feature-card' onClick={goToBodyMetrics}>
          <Text className='feature-icon'>📊</Text>
          <Text className='feature-title'>身体数据</Text>
          <Text className='feature-desc'>查看趋势</Text>
        </View>
        <View className='feature-card' onClick={goToGoals}>
          <Text className='feature-icon'>🎯</Text>
          <Text className='feature-title'>运动目标</Text>
          <Text className='feature-desc'>设定目标</Text>
        </View>
      </View>

      {/* 训练记录列表 */}
      <View className='section'>
        <View className='section-header'>
          <Text className='section-title'>训练记录</Text>
        </View>

        {loading && records.length === 0 ? (
          <View className='skeleton-list'>
            {[1, 2, 3].map((item) => (
              <View key={item} className='skeleton-item'>
                <View className='skeleton skeleton-title' />
                <View className='skeleton skeleton-text' />
                <View className='skeleton skeleton-text' />
              </View>
            ))}
          </View>
        ) : records.length === 0 ? (
          <View className='empty-state'>
            <Text className='empty-icon'>💪</Text>
            <Text className='empty-text'>还没有训练记录</Text>
            <Text className='empty-desc'>开始记录你的第一次训练吧</Text>
            <View className='btn btn-primary' onClick={goToAdd}>
              <Text className='btn-text'>新增记录</Text>
            </View>
          </View>
        ) : (
          <ScrollView
            className='record-list'
            scrollY
            onScrollToLower={handleLoadMore}
            refresherEnabled
            refresherTriggered={loading}
            onRefresherRefresh={handleRefresh}
          >
            {records.map((record) => (
              <View key={record.id} className='record-card'>
                <View className='record-header'>
                  <View className='record-type'>
                    <Text className='type-icon'>🏋️</Text>
                    <Text className='type-name'>{record.exerciseName}</Text>
                  </View>
                  <Text className='record-date'>{formatDate(record.trainingDate)}</Text>
                </View>
                <View className='record-stats'>
                  {record.sets && (
                    <View className='stat-item'>
                      <Text className='stat-label'>组数</Text>
                      <Text className='stat-value'>{record.sets}</Text>
                    </View>
                  )}
                  {record.reps && (
                    <View className='stat-item'>
                      <Text className='stat-label'>次数</Text>
                      <Text className='stat-value'>{record.reps}</Text>
                    </View>
                  )}
                  {record.weight && (
                    <View className='stat-item'>
                      <Text className='stat-label'>重量</Text>
                      <Text className='stat-value'>{record.weight}kg</Text>
                    </View>
                  )}
                  {record.duration && (
                    <View className='stat-item'>
                      <Text className='stat-label'>时长</Text>
                      <Text className='stat-value'>{record.duration}分钟</Text>
                    </View>
                  )}
                </View>
                {record.notes && (
                  <Text className='record-notes'>{record.notes}</Text>
                )}
              </View>
            ))}
            {hasMore && !loading && (
              <View className='load-more'>
                <Text className='load-more-text'>加载更多...</Text>
              </View>
            )}
          </ScrollView>
        )}
      </View>

      {/* 浮动按钮 */}
      <View className='fab' onClick={goToAdd}>
        <Text className='fab-icon'>+</Text>
      </View>
    </View>
  )
}
