import { View, Text, Input, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import './index.scss'

/**
 * C 节点 - 训练进行中核心阶段
 * 
 * 设计目标:
 * - 不打断、不制造焦虑,安静陪伴用户训练
 * - 进度感提示:第 X / Y 个动作
 * - 快速记录:自动带出上次数据
 * - 时间感设计:显示"已训练 XX 分钟",不使用倒计时
 * 
 * 为什么这样设计:
 * - 训练时用户专注于动作,不需要复杂操作
 * - 进度感让用户知道"还有多少",不焦虑
 * - 时间感让用户有掌控感,不是被催促
 * - 禁止弹窗、评价性提示、进度警告
 */

interface Exercise {
  id: number
  name: string
  lastSets: number
  lastWeight: number
  lastReps: number
  completed: boolean
  currentSets?: number
  currentWeight?: number
  currentReps?: number
}

export default function TrainingSession() {
  const [startTime] = useState(Date.now())
  const [elapsedMinutes, setElapsedMinutes] = useState(0)
  const [exercises, setExercises] = useState<Exercise[]>([
    { id: 1, name: '卧推', lastSets: 4, lastWeight: 60, lastReps: 10, completed: false },
    { id: 2, name: '上斜卧推', lastSets: 4, lastWeight: 50, lastReps: 10, completed: false },
    { id: 3, name: '绳索夹胸', lastSets: 3, lastWeight: 40, lastReps: 12, completed: false },
    { id: 4, name: '三头下压', lastSets: 4, lastWeight: 30, lastReps: 12, completed: false },
    { id: 5, name: '窄距卧推', lastSets: 3, lastWeight: 50, lastReps: 10, completed: false },
  ])
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [sets, setSets] = useState('')
  const [weight, setWeight] = useState('')
  const [reps, setReps] = useState('')

  const currentExercise = exercises[currentExerciseIndex]
  const completedCount = exercises.filter(e => e.completed).length
  const totalCount = exercises.length
  const isLastExercise = currentExerciseIndex === exercises.length - 1

  useEffect(() => {
    // 更新已训练时间
    const timer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000 / 60)
      setElapsedMinutes(elapsed)
    }, 60000) // 每分钟更新一次

    return () => clearInterval(timer)
  }, [startTime])

  useEffect(() => {
    // 自动带出上次数据
    if (currentExercise) {
      setSets(String(currentExercise.lastSets))
      setWeight(String(currentExercise.lastWeight))
      setReps(String(currentExercise.lastReps))
    }
  }, [currentExerciseIndex])

  const handleComplete = () => {
    // 保存当前动作数据
    const updatedExercises = [...exercises]
    updatedExercises[currentExerciseIndex] = {
      ...currentExercise,
      completed: true,
      currentSets: Number(sets),
      currentWeight: Number(weight),
      currentReps: Number(reps),
    }
    setExercises(updatedExercises)

    // D 节点 - 结束临界态判断
    if (isLastExercise) {
      // 最后一个动作,进入结束临界态
      setTimeout(() => {
        // E 节点 - 跳转到训练完成页
        Taro.navigateTo({
          url: `/pages/training-complete/index?duration=${elapsedMinutes}&exerciseCount=${totalCount}&totalSets=${calculateTotalSets(updatedExercises)}`
        })
      }, 1000)
    } else {
      // 进入下一个动作
      setCurrentExerciseIndex(currentExerciseIndex + 1)
    }
  }

  const calculateTotalSets = (exercises: Exercise[]) => {
    return exercises.reduce((total, e) => total + (e.currentSets || e.lastSets), 0)
  }

  return (
    <View className='session-page'>
      {/* 顶部状态栏 */}
      <View className='session-header'>
        <View className='header-left'>
          <Text className='time-text'>已训练 {elapsedMinutes} 分钟</Text>
        </View>
        <View className='header-right'>
          <Text className='progress-text'>第 {completedCount + 1} / {totalCount} 个动作</Text>
        </View>
      </View>

      <ScrollView className='session-content' scrollY>
        {/* 当前动作 */}
        <View className='current-exercise'>
          <Text className='exercise-name'>{currentExercise.name}</Text>
          <Text className='exercise-last'>
            上次: {currentExercise.lastWeight}kg × {currentExercise.lastReps} × {currentExercise.lastSets}组
          </Text>
        </View>

        {/* D 节点 - 结束临界态提示 */}
        {isLastExercise && (
          <View className='last-exercise-hint'>
            <Text className='hint-text'>最后一个动作</Text>
            <Text className='hint-subtext'>完成后将自动记录</Text>
          </View>
        )}

        {/* 快速记录 */}
        <View className='quick-input'>
          <View className='input-grid'>
            <View className='input-item'>
              <Text className='input-label'>组数</Text>
              <Input
                className='input-field'
                type='number'
                value={sets}
                onInput={(e) => setSets(e.detail.value)}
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
              />
              <Text className='input-unit'>次</Text>
            </View>
          </View>
        </View>

        {/* 已完成动作列表 */}
        {completedCount > 0 && (
          <View className='completed-list'>
            <Text className='list-title'>已完成</Text>
            {exercises.filter(e => e.completed).map(exercise => (
              <View key={exercise.id} className='completed-item'>
                <Text className='completed-name'>{exercise.name}</Text>
                <Text className='completed-data'>
                  {exercise.currentWeight}kg × {exercise.currentReps} × {exercise.currentSets}组
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* 底部完成按钮 */}
      <View className='session-footer'>
        <View className='complete-btn' onClick={handleComplete}>
          <Text className='complete-text'>
            {isLastExercise ? '完成训练' : '完成并继续'}
          </Text>
        </View>
      </View>
    </View>
  )
}
