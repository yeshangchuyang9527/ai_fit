import { View, Text, Input, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import './index.scss'

/**
 * 快速记录训练页
 * 
 * 设计目标:
 * - 显著减少记录时间
 * - 不打断训练节奏
 * - 不增加复杂操作
 * 
 * 为什么这样设计:
 * - 健身时用户专注于训练,不想花时间填表
 * - 只展示核心字段(动作/组数/重量/次数),其他折叠
 * - 一键复用上次数据,减少重复输入
 * - 最近使用动作优先,减少搜索时间
 * - 保存成功用轻反馈(Toast),不打断流程
 */

// 常用动作列表(实际应从后端获取)
const COMMON_EXERCISES = [
  { id: 1, name: '卧推', lastWeight: 60, lastReps: 10, lastSets: 4 },
  { id: 2, name: '深蹲', lastWeight: 80, lastReps: 8, lastSets: 5 },
  { id: 3, name: '硬拉', lastWeight: 100, lastReps: 6, lastSets: 3 },
  { id: 4, name: '引体向上', lastWeight: 0, lastReps: 12, lastSets: 4 },
  { id: 5, name: '肩推', lastWeight: 40, lastReps: 10, lastSets: 4 },
  { id: 6, name: '划船', lastWeight: 50, lastReps: 10, lastSets: 4 },
]

interface ExerciseRecord {
  exerciseId: number
  exerciseName: string
  sets: number
  weight: number
  reps: number
}

export default function QuickRecord() {
  const [selectedExercise, setSelectedExercise] = useState<typeof COMMON_EXERCISES[0] | null>(null)
  const [sets, setSets] = useState('')
  const [weight, setWeight] = useState('')
  const [reps, setReps] = useState('')
  const [showMore, setShowMore] = useState(false)
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)

  // 选择动作
  const handleSelectExercise = (exercise: typeof COMMON_EXERCISES[0]) => {
    setSelectedExercise(exercise)
    // 默认填充上次数据
    setSets(String(exercise.lastSets))
    setWeight(String(exercise.lastWeight))
    setReps(String(exercise.lastReps))
  }

  // 一键复用上次数据
  const handleUseLastData = () => {
    if (!selectedExercise) return
    setSets(String(selectedExercise.lastSets))
    setWeight(String(selectedExercise.lastWeight))
    setReps(String(selectedExercise.lastReps))
    Taro.showToast({
      title: '已填充上次数据',
      icon: 'none',
      duration: 1500,
    })
  }

  // 保存记录
  const handleSave = async () => {
    if (!selectedExercise) {
      Taro.showToast({ title: '请选择动作', icon: 'none' })
      return
    }
    if (!sets || !weight || !reps) {
      Taro.showToast({ title: '请填写完整', icon: 'none' })
      return
    }

    setSaving(true)
    
    // 模拟保存(实际应调用 API)
    setTimeout(() => {
      setSaving(false)
      
      // 轻反馈,不打断流程
      Taro.showToast({
        title: '已保存',
        icon: 'success',
        duration: 1500,
      })
      
      // 重置表单,继续记录下一个
      setSelectedExercise(null)
      setSets('')
      setWeight('')
      setReps('')
      setNotes('')
      setShowMore(false)
    }, 500)
  }

  // 完成训练
  const handleFinish = () => {
    Taro.navigateTo({
      url: '/pages/training-complete/index?duration=45&exerciseCount=6&totalSets=18&totalWeight=1260&consecutiveDays=7'
    })
  }

  return (
    <View className='quick-record-page'>
      {/* 顶部操作栏 */}
      <View className='header'>
        <View className='header-left' onClick={() => Taro.navigateBack()}>
          <Text className='back-icon'>‹</Text>
          <Text className='back-text'>返回</Text>
        </View>
        <Text className='header-title'>快速记录</Text>
        <View className='header-right' onClick={handleFinish}>
          <Text className='finish-text'>完成训练</Text>
        </View>
      </View>

      <ScrollView className='content' scrollY>
        {/* 动作选择 */}
        <View className='section'>
          <Text className='section-title'>选择动作</Text>
          <View className='exercise-list'>
            {COMMON_EXERCISES.map(exercise => (
              <View
                key={exercise.id}
                className={`exercise-item ${selectedExercise?.id === exercise.id ? 'active' : ''}`}
                onClick={() => handleSelectExercise(exercise)}
              >
                <Text className='exercise-name'>{exercise.name}</Text>
                <Text className='exercise-last'>
                  上次: {exercise.lastWeight}kg × {exercise.lastReps} × {exercise.lastSets}组
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* 核心数据输入 */}
        {selectedExercise && (
          <View className='section'>
            <View className='section-header'>
              <Text className='section-title'>训练数据</Text>
              <Text className='use-last' onClick={handleUseLastData}>
                一键复用
              </Text>
            </View>
            
            <View className='input-grid'>
              <View className='input-item'>
                <Text className='input-label'>组数</Text>
                <Input
                  className='input-field'
                  type='number'
                  value={sets}
                  onInput={(e) => setSets(e.detail.value)}
                  placeholder='0'
                />
                <Text className='input-unit'>组</Text>
              </View>
              
              <View className='input-item'>
                <Text className='input-label'>重量</Text>
                <Input
                  className='input-field'
                  type='digit'
                  value={weight}
                  onInput={(e) => setWeight(e.detail.value)}
                  placeholder='0'
                />
                <Text className='input-unit'>kg</Text>
              </View>
              
              <View className='input-item'>
                <Text className='input-label'>次数</Text>
                <Input
                  className='input-field'
                  type='number'
                  value={reps}
                  onInput={(e) => setReps(e.detail.value)}
                  placeholder='0'
                />
                <Text className='input-unit'>次</Text>
              </View>
            </View>

            {/* 更多设置(折叠) */}
            <View className='more-toggle' onClick={() => setShowMore(!showMore)}>
              <Text className='more-text'>更多设置</Text>
              <Text className='more-icon'>{showMore ? '∧' : '∨'}</Text>
            </View>

            {showMore && (
              <View className='more-section'>
                <View className='input-row'>
                  <Text className='input-label'>备注</Text>
                  <Input
                    className='input-textarea'
                    value={notes}
                    onInput={(e) => setNotes(e.detail.value)}
                    placeholder='可选填写'
                  />
                </View>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* 底部保存按钮 */}
      {selectedExercise && (
        <View className='footer'>
          <View
            className={`save-btn ${saving ? 'saving' : ''}`}
            onClick={handleSave}
          >
            <Text className='save-text'>{saving ? '保存中...' : '保存并继续'}</Text>
          </View>
        </View>
      )}
    </View>
  )
}
