/**
 * API 接口类型定义
 * 严格基于 OpenAPI 文档定义
 */

// ==================== 通用类型 ====================

export interface Result<T = any> {
  code: number
  message: string
  data: T
  timestamp?: number
}

export interface PageResult<T = any> {
  list: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// ==================== 用户相关 ====================

export interface UserVO {
  id: number
  openId: string
  name?: string
  email?: string
  avatar?: string
  signature?: string
  followingCount?: number
  followersCount?: number
  likesCount?: number
  createdAt: string
  updatedAt: string
}

// ==================== 社区模块 ====================

export interface PostVO {
  id: number
  userId: number
  author: UserVO
  content: string
  images?: string[]
  videos?: string[]
  type: 'text' | 'image' | 'video'
  likesCount: number
  commentsCount: number
  isLiked: boolean
  topicId?: number
  topicName?: string
  createdAt: string
  updatedAt: string
}

export interface CreatePostRequest {
  content: string
  images?: string[]
  videos?: string[]
  type: 'text' | 'image' | 'video'
  topicId?: number
}

export interface CommentVO {
  id: number
  postId: number
  userId: number
  author: UserVO
  content: string
  replyToId?: number
  replyToUser?: UserVO
  likesCount: number
  isLiked: boolean
  replies?: CommentVO[]
  createdAt: string
  updatedAt: string
}

export interface CreateCommentRequest {
  content: string
}

export interface ReplyCommentRequest {
  content: string
  replyToUserId?: number
}

export interface TopicVO {
  id: number
  name: string
  description?: string
  coverImage?: string
  postsCount: number
  followersCount: number
  isFollowed: boolean
  createdAt: string
}

export interface ReportRequest {
  targetType: 'post' | 'comment'
  targetId: number
  reason: string
  description?: string
}

// ==================== 健身数据模块 ====================

export interface TrainingRecordVO {
  id: number
  userId: number
  exerciseType: string
  exerciseName: string
  duration?: number
  sets?: number
  reps?: number
  weight?: number
  distance?: number
  calories?: number
  notes?: string
  trainingDate: string
  createdAt: string
  updatedAt: string
}

export interface CreateTrainingRecordRequest {
  exerciseType: string
  exerciseName: string
  duration?: number
  sets?: number
  reps?: number
  weight?: number
  distance?: number
  calories?: number
  notes?: string
  trainingDate: string
}

export interface UpdateTrainingRecordRequest {
  exerciseType?: string
  exerciseName?: string
  duration?: number
  sets?: number
  reps?: number
  weight?: number
  distance?: number
  calories?: number
  notes?: string
  trainingDate?: string
}

export interface BodyMetricVO {
  id: number
  userId: number
  weight?: number
  bodyFat?: number
  bmi?: number
  muscle?: number
  notes?: string
  recordDate: string
  createdAt: string
  updatedAt: string
}

export interface CreateBodyMetricRequest {
  weight?: number
  bodyFat?: number
  muscle?: number
  notes?: string
  recordDate: string
}

export interface TrendDataVO {
  metricType: 'weight' | 'bodyFat' | 'bmi' | 'muscle'
  period: 'week' | 'month' | 'quarter' | 'year'
  dataPoints: {
    date: string
    value: number
  }[]
  currentValue?: number
  previousValue?: number
  change?: number
  changePercent?: number
}

export interface FitnessGoalVO {
  id: number
  userId: number
  name: string
  type: string
  targetValue: number
  currentValue: number
  unit: string
  startDate: string
  endDate: string
  status: 'active' | 'completed' | 'expired'
  description?: string
  progress: number
  createdAt: string
  updatedAt: string
}

export interface CreateFitnessGoalRequest {
  name: string
  type: string
  targetValue: number
  unit: string
  startDate: string
  endDate: string
  description?: string
}

export interface UpdateFitnessGoalRequest {
  name?: string
  type?: string
  targetValue?: number
  unit?: string
  startDate?: string
  endDate?: string
  description?: string
}

export interface FitnessStatisticsVO {
  dimension: 'day' | 'week' | 'month' | 'year'
  date: string
  trainingCount: number
  trainingDuration: number
  caloriesBurned: number
  completedGoals: number
  exerciseTypeDistribution: {
    type: string
    count: number
    duration: number
  }[]
}

// ==================== 请求参数类型 ====================

export interface GetPostsParams {
  page?: number
  pageSize?: number
  type?: 'text' | 'image' | 'video'
  sortBy?: 'latest' | 'hot' | 'following'
  topicId?: number
}

export interface GetTrainingRecordsParams {
  startDate?: string
  endDate?: string
  exerciseType?: string
  page?: number
  pageSize?: number
}

export interface GetBodyMetricsParams {
  startDate?: string
  endDate?: string
  page?: number
  pageSize?: number
}

export interface GetBodyMetricsTrendParams {
  metricType: 'weight' | 'bodyFat' | 'bmi' | 'muscle'
  period?: 'week' | 'month' | 'quarter' | 'year'
}

export interface GetFitnessGoalsParams {
  status?: 'active' | 'completed' | 'expired'
  page?: number
  pageSize?: number
}

export interface GetFitnessStatisticsParams {
  dimension: 'day' | 'week' | 'month' | 'year'
  date?: string
}

export interface GetCommentsParams {
  page?: number
  pageSize?: number
}

export interface GetTopicsParams {
  page?: number
  pageSize?: number
  sortBy?: 'hot' | 'latest'
}

export interface GetFollowingParams {
  page?: number
  pageSize?: number
}

export interface GetFollowersParams {
  page?: number
  pageSize?: number
}
