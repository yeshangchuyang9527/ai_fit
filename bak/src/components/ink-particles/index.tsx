import { Canvas } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useRef } from 'react'
import './index.scss'

/**
 * 水墨粒子系统组件
 * 
 * 设计理念:
 * - 像墨在水中缓慢扩散
 * - 有聚散,而非随机
 * - 运动极慢,有呼吸感
 * - 不规则,但有内在秩序
 * 
 * 粒子不是"动效",而是"环境气场"
 */

interface InkParticlesProps {
  density?: 'low' | 'medium' | 'high'  // 粒子密度
  speed?: number                        // 运动速度(0-1)
  ambient?: boolean                     // 是否为环境模式(更弱)
}

// 粒子类
class Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  baseOpacity: number
  phase: number  // 呼吸相位
  
  constructor(canvasWidth: number, canvasHeight: number, ambient: boolean) {
    this.x = Math.random() * canvasWidth
    this.y = Math.random() * canvasHeight
    
    // 极慢的速度
    this.vx = (Math.random() - 0.5) * 0.3
    this.vy = (Math.random() - 0.5) * 0.3
    
    // 大小不一,营造层次
    this.size = Math.random() * 3 + 1
    
    // 基础透明度
    this.baseOpacity = ambient 
      ? Math.random() * 0.03 + 0.01  // 环境模式更弱
      : Math.random() * 0.2 + 0.05
    
    this.opacity = this.baseOpacity
    
    // 呼吸相位(随机起始)
    this.phase = Math.random() * Math.PI * 2
  }
  
  // 更新位置和状态
  update(canvasWidth: number, canvasHeight: number, time: number, speedFactor: number) {
    // 位置更新(极慢)
    this.x += this.vx * speedFactor
    this.y += this.vy * speedFactor
    
    // 边界处理(循环)
    if (this.x < 0) this.x = canvasWidth
    if (this.x > canvasWidth) this.x = 0
    if (this.y < 0) this.y = canvasHeight
    if (this.y > canvasHeight) this.y = 0
    
    // 呼吸效果(透明度缓慢变化)
    this.phase += 0.01
    const breathe = Math.sin(this.phase) * 0.3 + 0.7  // 0.4 - 1.0
    this.opacity = this.baseOpacity * breathe
  }
  
  // 绘制粒子
  draw(ctx: any, color: string) {
    ctx.fillStyle = color
    ctx.globalAlpha = this.opacity
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fill()
  }
}

export default function InkParticles({
  density = 'medium',
  speed = 0.5,
  ambient = false,
}: InkParticlesProps) {
  const canvasId = useRef(`ink-particles-${Date.now()}`).current
  const particlesRef = useRef<Particle[]>([])
  const animationFrameRef = useRef<number>()
  const timeRef = useRef(0)
  
  useEffect(() => {
    const query = Taro.createSelectorQuery()
    query.select(`#${canvasId}`).fields({ node: true, size: true }).exec((res) => {
      if (!res[0]) return
      
      const canvas = res[0].node
      const ctx = canvas.getContext('2d')
      const dpr = Taro.getSystemInfoSync().pixelRatio
      
      // 设置画布尺寸
      canvas.width = res[0].width * dpr
      canvas.height = res[0].height * dpr
      ctx.scale(dpr, dpr)
      
      const canvasWidth = res[0].width
      const canvasHeight = res[0].height
      
      // 根据密度创建粒子
      const particleCount = {
        low: 30,
        medium: 60,
        high: 100,
      }[density]
      
      // 初始化粒子
      particlesRef.current = Array.from(
        { length: particleCount },
        () => new Particle(canvasWidth, canvasHeight, ambient)
      )
      
      // 粒子颜色(墨色)
      const particleColor = '#6B7280'
      
      // 动画循环
      const animate = () => {
        // 清空画布(保留微弱痕迹,营造拖尾感)
        ctx.fillStyle = 'rgba(15, 20, 25, 0.05)'
        ctx.fillRect(0, 0, canvasWidth, canvasHeight)
        
        // 更新和绘制粒子
        timeRef.current += 1
        particlesRef.current.forEach(particle => {
          particle.update(canvasWidth, canvasHeight, timeRef.current, speed)
          particle.draw(ctx, particleColor)
        })
        
        // 继续动画
        animationFrameRef.current = requestAnimationFrame(animate)
      }
      
      animate()
    })
    
    // 清理
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [canvasId, density, speed, ambient])
  
  return (
    <Canvas
      id={canvasId}
      type='2d'
      className='ink-particles-canvas'
    />
  )
}
