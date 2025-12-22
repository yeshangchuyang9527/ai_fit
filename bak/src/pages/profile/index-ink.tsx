import { View, Text, ScrollView } from '@tarojs/components'
import InkParticles from '../../components/ink-particles'
import './index-ink.scss'

/**
 * 水墨蓝风格个人中心
 */

export default function ProfileInk() {
  return (
    <View className='profile-ink-page'>
      {/* 环境粒子层 */}
      <View className='ambient-particle-layer'>
        <InkParticles density='low' speed={0.15} ambient />
      </View>
      
      {/* 内容层 */}
      <ScrollView className='content-layer' scrollY>
        <View className='top-spacer' />
        
        <View className='header-section'>
          <Text className='page-title'>我的</Text>
          <Text className='page-subtitle'>持续精进</Text>
        </View>
        
        {/* 统计卡片 */}
        <View className='stats-section'>
          <View className='stat-card'>
            <Text className='stat-value'>7</Text>
            <Text className='stat-label'>连续训练天数</Text>
          </View>
          <View className='stat-card'>
            <Text className='stat-value'>28</Text>
            <Text className='stat-label'>本月训练次数</Text>
          </View>
        </View>
        
        {/* 功能菜单 */}
        <View className='menu-section'>
          <View className='menu-item'>
            <Text className='menu-text'>训练统计</Text>
          </View>
          <View className='menu-item'>
            <Text className='menu-text'>身体数据</Text>
          </View>
          <View className='menu-item'>
            <Text className='menu-text'>设置</Text>
          </View>
        </View>
        
        <View className='bottom-spacer' />
      </ScrollView>
    </View>
  )
}
