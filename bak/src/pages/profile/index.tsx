import { View, Text } from '@tarojs/components'
import './index.scss'

export default function Profile() {
  return (
    <View className='profile-page'>
      <View className='profile-header'>
        <View className='avatar'>👤</View>
        <Text className='username'>健身爱好者</Text>
        <Text className='signature'>坚持就是胜利</Text>
      </View>
      
      <View className='stats-cards'>
        <View className='stat-card'>
          <Text className='stat-value'>0</Text>
          <Text className='stat-label'>关注</Text>
        </View>
        <View className='stat-card'>
          <Text className='stat-value'>0</Text>
          <Text className='stat-label'>粉丝</Text>
        </View>
        <View className='stat-card'>
          <Text className='stat-value'>0</Text>
          <Text className='stat-label'>获赞</Text>
        </View>
      </View>
      
      <View className='menu-list'>
        <View className='menu-item'>
          <Text className='menu-icon'>📊</Text>
          <Text className='menu-title'>训练统计</Text>
          <Text className='menu-arrow'>›</Text>
        </View>
        <View className='menu-item'>
          <Text className='menu-icon'>⚙️</Text>
          <Text className='menu-title'>设置</Text>
          <Text className='menu-arrow'>›</Text>
        </View>
      </View>
    </View>
  )
}
