/**
 * 微文案管理
 * 
 * 设计目标:
 * - 像一位冷静、可靠的教练
 * - 不鸡血、不说教、不营销
 * - 简短、有力量感、克制而专业
 * 
 * 为什么这样设计:
 * - 文案集中管理,不散落在组件中
 * - 健身是长期行为,需要稳定的陪伴感
 * - 避免过度激励,保持专业克制
 */

// ==================== 按钮文案 ====================

export const ButtonCopy = {
  // 主操作
  startTraining: '开始训练',
  continueRecord: '继续记录',
  saveAndContinue: '保存并继续',
  finish: '完成训练',
  backHome: '返回首页',
  viewRecords: '查看记录',
  
  // 次要操作
  cancel: '取消',
  confirm: '确认',
  delete: '删除',
  edit: '编辑',
  save: '保存',
  
  // 功能操作
  useLastData: '一键复用',
  moreSettings: '更多设置',
  viewAll: '查看全部',
}

// ==================== 成功提示文案 ====================

export const SuccessCopy = {
  // 训练相关
  trainingComplete: '训练完成',
  recordSaved: '已保存',
  dataUpdated: '已更新',
  
  // 操作反馈
  deleted: '已删除',
  copied: '已复制',
  shared: '已分享',
  
  // 设置相关
  settingsSaved: '设置已保存',
  profileUpdated: '资料已更新',
}

// ==================== 失败提示文案 ====================

export const ErrorCopy = {
  // 网络错误
  networkError: '网络连接失败',
  timeout: '请求超时',
  serverError: '服务暂时不可用',
  
  // 数据错误
  loadFailed: '加载失败',
  saveFailed: '保存失败',
  dataIncomplete: '请填写完整',
  
  // 权限错误
  unauthorized: '请先登录',
  forbidden: '无权访问',
  
  // 操作错误
  operationFailed: '操作失败',
  invalidInput: '输入有误',
}

// ==================== 空状态文案 ====================

export const EmptyCopy = {
  // 训练记录
  noTrainingRecords: {
    title: '还没有训练记录',
    desc: '开始第一次训练',
    action: '开始训练',
  },
  
  // 身体数据
  noBodyMetrics: {
    title: '还没有身体数据',
    desc: '记录你的身体变化',
    action: '添加数据',
  },
  
  // 运动目标
  noGoals: {
    title: '还没有设定目标',
    desc: '设定目标,保持专注',
    action: '设定目标',
  },
  
  // 社区动态
  noPosts: {
    title: '还没有动态',
    desc: '分享你的健身日常',
    action: '发布动态',
  },
  
  // 搜索结果
  noSearchResults: {
    title: '没有找到相关内容',
    desc: '试试其他关键词',
    action: '',
  },
}

// ==================== 训练完成文案 ====================

export const TrainingCompleteCopy = {
  title: '训练完成',
  subtitle: '又完成了一次',
  
  // 数据标签
  duration: '分钟',
  exercises: '动作',
  sets: '组',
  totalWeight: '总重量',
  consecutiveDays: '连续训练',
  days: '天',
  
  // 激励文案(克制,不鸡血)
  encouragement: [
    '保持节奏',
    '稳定前进',
    '又进步了',
    '坚持下去',
  ],
}

// ==================== 首页文案 ====================

export const HomeCopy = {
  // 今日状态
  todayTrained: '今日训练已完成',
  todayNotTrained: '准备好了吗',
  todayRest: '今日休息',
  
  // 状态标签
  trained: '已训练',
  notTrained: '未训练',
  rest: '休息日',
  
  // 区块标题
  lastTraining: '上次训练',
  recentRecords: '最近记录',
  bodyMetrics: '身体数据',
  goals: '运动目标',
  
  // 连续天数
  consecutiveDays: (days: number) => `连续训练 ${days} 天`,
}

// ==================== 快速记录文案 ====================

export const QuickRecordCopy = {
  title: '快速记录',
  selectExercise: '选择动作',
  trainingData: '训练数据',
  
  // 数据标签
  sets: '组数',
  weight: '重量',
  reps: '次数',
  duration: '时长',
  notes: '备注',
  
  // 单位
  unitSets: '组',
  unitKg: 'kg',
  unitReps: '次',
  unitMinutes: '分钟',
  
  // 提示
  lastData: (weight: number, reps: number, sets: number) => 
    `上次: ${weight}kg × ${reps} × ${sets}组`,
  placeholder: {
    notes: '可选填写',
    exercise: '搜索动作',
  },
}

// ==================== 个人中心文案 ====================

export const ProfileCopy = {
  // 统计标签
  following: '关注',
  followers: '粉丝',
  likes: '获赞',
  trainings: '训练',
  
  // 菜单项
  statistics: '训练统计',
  settings: '设置',
  about: '关于',
  logout: '退出登录',
  
  // 签名占位
  signaturePlaceholder: '这个人很懒,什么都没写',
}

// ==================== 社区文案 ====================

export const CommunityCopy = {
  title: '社区',
  
  // 操作
  like: '点赞',
  comment: '评论',
  share: '分享',
  follow: '关注',
  following: '已关注',
  
  // 发布
  createPost: '发布动态',
  postPlaceholder: '分享你的健身日常...',
  
  // 评论
  commentPlaceholder: '说点什么...',
  reply: '回复',
}

// ==================== 设置文案 ====================

export const SettingsCopy = {
  title: '设置',
  
  // 账号
  account: '账号设置',
  profile: '个人资料',
  privacy: '隐私设置',
  
  // 通知
  notifications: '通知设置',
  pushNotifications: '推送通知',
  
  // 其他
  language: '语言',
  theme: '主题',
  clearCache: '清除缓存',
  about: '关于',
  version: '版本',
}

// ==================== 通用文案 ====================

export const CommonCopy = {
  // 时间
  today: '今天',
  yesterday: '昨天',
  daysAgo: (days: number) => `${days} 天前`,
  hoursAgo: (hours: number) => `${hours} 小时前`,
  minutesAgo: (minutes: number) => `${minutes} 分钟前`,
  justNow: '刚刚',
  
  // 加载
  loading: '加载中...',
  loadingMore: '加载更多',
  noMore: '没有更多了',
  pullToRefresh: '下拉刷新',
  releaseToRefresh: '松开刷新',
  refreshing: '刷新中...',
  
  // 操作确认
  confirmDelete: '确认删除?',
  confirmLogout: '确认退出登录?',
  cannotUndo: '此操作无法撤销',
  
  // 网络状态
  offline: '网络已断开',
  reconnecting: '重新连接中...',
  reconnected: '已重新连接',
}

// ==================== 导出所有文案 ====================

export const Copy = {
  Button: ButtonCopy,
  Success: SuccessCopy,
  Error: ErrorCopy,
  Empty: EmptyCopy,
  TrainingComplete: TrainingCompleteCopy,
  Home: HomeCopy,
  QuickRecord: QuickRecordCopy,
  Profile: ProfileCopy,
  Community: CommunityCopy,
  Settings: SettingsCopy,
  Common: CommonCopy,
}

export default Copy
