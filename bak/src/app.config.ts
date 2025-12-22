export default defineAppConfig({
  pages: [
    'pages/splash/index-ink',
    'pages/index/index-ink',
    'pages/community/index',
    'pages/profile/index',
    'pages/training-complete/index',
    'pages/quick-record/index',
    'pages/training-prepare/index',
    'pages/training-session/index'
  ],
  subPackages: [
    {
      root: 'pages/fitness',
      pages: [
        'training-records/index',
        'training-records/add',
        'body-metrics/index',
        'goals/index'
      ]
    },
    {
      root: 'pages/community',
      pages: [
        'post-detail/index',
        'create-post/index'
      ]
    },
    {
      root: 'pages/profile',
      pages: [
        'statistics/index',
        'settings/index'
      ]
    }
  ],
  tabBar: {
    color: '#6B7280',
    selectedColor: '#E5E7EB',
    backgroundColor: '#1A1F2E',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/index/index-ink',
        text: '训练',
        iconPath: 'https://img.icons8.com/ios/50/6B7280/dumbbell.png',
        selectedIconPath: 'https://img.icons8.com/ios-filled/50/E5E7EB/dumbbell.png'
      },
      {
        pagePath: 'pages/community/index',
        text: '社区',
        iconPath: 'assets/icons/community.png',
        selectedIconPath: 'assets/icons/community-active.png'
      },
      {
        pagePath: 'pages/profile/index',
        text: '我的',
        iconPath: 'assets/icons/profile.png',
        selectedIconPath: 'assets/icons/profile-active.png'
      }
    ]
  },
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#0F1419',
    navigationBarTitleText: '健身记录',
    navigationBarTextStyle: 'white',
    backgroundColor: '#0F1419'
  }
})
