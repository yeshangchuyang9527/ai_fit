import { View, Text } from '@tarojs/components'
import './index.scss'

export default function Community() {
  return (
    <View className='community-page'>
      <Text className='page-title'>社区动态</Text>
      <View className='empty-state'>
        <Text className='empty-icon'>🌟</Text>
        <Text className='empty-text'>社区功能开发中</Text>
        <Text className='empty-desc'>敬请期待</Text>
      </View>
    </View>
  )
}
