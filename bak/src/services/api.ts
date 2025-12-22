/**
 * API 服务封装
 * 基于 OpenAPI 文档的接口调用
 */

import { get, post, put, del } from '../utils/request'
import type {
  Result,
  PageResult,
  // 社区模块
  PostVO,
  CreatePostRequest,
  CommentVO,
  CreateCommentRequest,
  ReplyCommentRequest,
  TopicVO,
  ReportRequest,
  GetPostsParams,
  GetCommentsParams,
  GetTopicsParams,
  GetFollowingParams,
  GetFollowersParams,
  // 健身数据模块
  TrainingRecordVO,
  CreateTrainingRecordRequest,
  UpdateTrainingRecordRequest,
  BodyMetricVO,
  CreateBodyMetricRequest,
  TrendDataVO,
  FitnessGoalVO,
  CreateFitnessGoalRequest,
  UpdateFitnessGoalRequest,
  FitnessStatisticsVO,
  GetTrainingRecordsParams,
  GetBodyMetricsParams,
  GetBodyMetricsTrendParams,
  GetFitnessGoalsParams,
  GetFitnessStatisticsParams,
  UserVO,
} from '../types/api'

// ==================== 社区模块 API ====================

export const communityApi = {
  // 获取动态列表
  getPosts(params?: GetPostsParams) {
    return get<PageResult<PostVO>>('/api/community/posts', params)
  },

  // 发布动态
  createPost(data: CreatePostRequest) {
    return post<PostVO>('/api/community/posts', data, { showLoading: true })
  },

  // 获取动态详情
  getPostDetail(postId: number) {
    return get<PostVO>(`/api/community/posts/${postId}`)
  },

  // 删除动态
  deletePost(postId: number) {
    return del(`/api/community/posts/${postId}`, undefined, { showLoading: true })
  },

  // 点赞动态
  likePost(postId: number) {
    return post(`/api/community/posts/${postId}/like`)
  },

  // 取消点赞
  unlikePost(postId: number) {
    return del(`/api/community/posts/${postId}/like`)
  },

  // 获取评论列表
  getComments(postId: number, params?: GetCommentsParams) {
    return get<PageResult<CommentVO>>(`/api/community/posts/${postId}/comments`, params)
  },

  // 发表评论
  createComment(postId: number, data: CreateCommentRequest) {
    return post<CommentVO>(`/api/community/posts/${postId}/comments`, data)
  },

  // 回复评论
  replyComment(commentId: number, data: ReplyCommentRequest) {
    return post<CommentVO>(`/api/community/comments/${commentId}/reply`, data)
  },

  // 关注用户
  followUser(userId: number) {
    return post(`/api/community/users/${userId}/follow`)
  },

  // 取消关注
  unfollowUser(userId: number) {
    return del(`/api/community/users/${userId}/follow`)
  },

  // 获取关注列表
  getFollowing(userId: number, params?: GetFollowingParams) {
    return get<PageResult<UserVO>>(`/api/community/users/${userId}/following`, params)
  },

  // 获取粉丝列表
  getFollowers(userId: number, params?: GetFollowersParams) {
    return get<PageResult<UserVO>>(`/api/community/users/${userId}/followers`, params)
  },

  // 获取话题列表
  getTopics(params?: GetTopicsParams) {
    return get<PageResult<TopicVO>>('/api/community/topics', params)
  },

  // 举报内容
  reportContent(data: ReportRequest) {
    return post('/api/community/reports', data, { showLoading: true })
  },
}

// ==================== 健身数据模块 API ====================

export const fitnessApi = {
  // 获取训练记录列表
  getTrainingRecords(params?: GetTrainingRecordsParams) {
    return get<PageResult<TrainingRecordVO>>('/api/fitness-data/training-records', params)
  },

  // 创建训练记录
  createTrainingRecord(data: CreateTrainingRecordRequest) {
    return post<TrainingRecordVO>('/api/fitness-data/training-records', data, { showLoading: true })
  },

  // 获取训练记录详情
  getTrainingRecordDetail(recordId: number) {
    return get<TrainingRecordVO>(`/api/fitness-data/training-records/${recordId}`)
  },

  // 更新训练记录
  updateTrainingRecord(recordId: number, data: UpdateTrainingRecordRequest) {
    return put<TrainingRecordVO>(`/api/fitness-data/training-records/${recordId}`, data, {
      showLoading: true,
    })
  },

  // 删除训练记录
  deleteTrainingRecord(recordId: number) {
    return del(`/api/fitness-data/training-records/${recordId}`, undefined, { showLoading: true })
  },

  // 获取身体数据记录
  getBodyMetrics(params?: GetBodyMetricsParams) {
    return get<PageResult<BodyMetricVO>>('/api/fitness-data/body-metrics', params)
  },

  // 记录身体数据
  createBodyMetric(data: CreateBodyMetricRequest) {
    return post<BodyMetricVO>('/api/fitness-data/body-metrics', data, { showLoading: true })
  },

  // 获取身体数据趋势
  getBodyMetricsTrend(params: GetBodyMetricsTrendParams) {
    return get<TrendDataVO>('/api/fitness-data/body-metrics/trend', params)
  },

  // 获取运动目标列表
  getFitnessGoals(params?: GetFitnessGoalsParams) {
    return get<PageResult<FitnessGoalVO>>('/api/fitness-data/goals', params)
  },

  // 创建运动目标
  createFitnessGoal(data: CreateFitnessGoalRequest) {
    return post<FitnessGoalVO>('/api/fitness-data/goals', data, { showLoading: true })
  },

  // 获取目标详情
  getFitnessGoalDetail(goalId: number) {
    return get<FitnessGoalVO>(`/api/fitness-data/goals/${goalId}`)
  },

  // 更新运动目标
  updateFitnessGoal(goalId: number, data: UpdateFitnessGoalRequest) {
    return put<FitnessGoalVO>(`/api/fitness-data/goals/${goalId}`, data, { showLoading: true })
  },

  // 删除运动目标
  deleteFitnessGoal(goalId: number) {
    return del(`/api/fitness-data/goals/${goalId}`, undefined, { showLoading: true })
  },

  // 获取运动统计报表
  getFitnessStatistics(params: GetFitnessStatisticsParams) {
    return get<FitnessStatisticsVO>('/api/fitness-data/statistics', params)
  },
}
