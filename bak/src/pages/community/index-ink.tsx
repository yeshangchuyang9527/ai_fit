import { View, Text, ScrollView } from '@tarojs/components'
import { useState } from 'react'
import InkParticles from '../../components/ink-particles'
import './index-ink.scss'

/**
 * 水墨蓝风格社区页
 */

export default function CommunityInk() {
  const [posts] = useState([
    {
      id: 1,
      author: '健身者A',
      content: '今天完成了深蹲 100kg × 5组,感觉状态不错',
      likes: 12,
      comments: 3,
    },
    {
      id: 2,
      author: '健身者B',
      content: '分享一个胸部训练技巧...',
      likes: 8,
      comments: 2,
    },
  ])
  
  return (
    <View className='community-ink-page'>
      {/* 环境粒子层 */}
      <View className='ambient-particle-layer'>
        <InkParticles density='low' speed={0.15} ambient />
      </View>
      
      {/* 内容层 */}
      <ScrollView className='content-layer' scrollY>
        <View className='top-spacer' />
        
        <View className='header-section'>
          <Text className='page-title'>社区</Text>
          <Text className='page-subtitle'>交流与分享</Text>
        </View>
        
        <View className='posts-section'>
          {posts.map(post => (
            <View key={post.id} className='post-card'>
              <Text className='post-author'>{post.author}</Text>
              <Text className='post-content'>{post.content}</Text>
              <View className='post-meta'>
                <Text className='meta-text'>{post.likes} 赞</Text>
                <Text className='meta-text'>{post.comments} 评论</Text>
              </View>
            </View>
          ))}
        </View>
        
        <View className='bottom-spacer' />
      </ScrollView>
    </View>
  )
}
