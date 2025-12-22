/**
 * 请求封装
 * 支持 Bearer Token 认证、错误拦截、登录失效处理
 */

import Taro from '@tarojs/taro'
import type { Result } from '../types/api'

// API 基础地址 - 需要根据实际环境配置
const BASE_URL = process.env.TARO_APP_API_BASE_URL || 'https://api.example.com'

// Token 存储键
const TOKEN_KEY = 'auth_token'

// 错误码定义
export enum ErrorCode {
  SUCCESS = 0,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  BAD_REQUEST = 400,
  INTERNAL_SERVER_ERROR = 500,
}

// 请求配置接口
interface RequestConfig {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  params?: Record<string, any>
  header?: Record<string, string>
  showLoading?: boolean
  loadingText?: string
  showError?: boolean
}

// 获取 Token
export function getToken(): string | null {
  return Taro.getStorageSync(TOKEN_KEY)
}

// 设置 Token
export function setToken(token: string): void {
  Taro.setStorageSync(TOKEN_KEY, token)
}

// 清除 Token
export function clearToken(): void {
  Taro.removeStorageSync(TOKEN_KEY)
}

// 处理登录失效
function handleUnauthorized() {
  clearToken()
  Taro.showToast({
    title: '登录已失效,请重新登录',
    icon: 'none',
    duration: 2000,
  })
  
  // 延迟跳转到登录页
  setTimeout(() => {
    Taro.reLaunch({
      url: '/pages/login/index',
    })
  }, 2000)
}

// 处理错误响应
function handleError(code: number, message: string, showError: boolean = true) {
  if (code === ErrorCode.UNAUTHORIZED) {
    handleUnauthorized()
    return
  }
  
  if (showError) {
    Taro.showToast({
      title: message || '请求失败',
      icon: 'none',
      duration: 2000,
    })
  }
}

// 构建完整 URL
function buildUrl(url: string, params?: Record<string, any>): string {
  const fullUrl = url.startsWith('http') ? url : `${BASE_URL}${url}`
  
  if (!params || Object.keys(params).length === 0) {
    return fullUrl
  }
  
  const queryString = Object.entries(params)
    .filter(([_, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&')
  
  return queryString ? `${fullUrl}?${queryString}` : fullUrl
}

// 请求拦截器
function requestInterceptor(config: RequestConfig): RequestConfig {
  const token = getToken()
  
  // 添加 Authorization header
  if (token) {
    config.header = {
      ...config.header,
      Authorization: `Bearer ${token}`,
    }
  }
  
  // 添加 Content-Type
  if (!config.header?.['Content-Type']) {
    config.header = {
      ...config.header,
      'Content-Type': 'application/json',
    }
  }
  
  return config
}

// 通用请求方法
export async function request<T = any>(config: RequestConfig): Promise<Result<T>> {
  const {
    url,
    method = 'GET',
    data,
    params,
    header,
    showLoading = false,
    loadingText = '加载中...',
    showError = true,
  } = requestInterceptor(config)
  
  // 显示加载提示
  if (showLoading) {
    Taro.showLoading({
      title: loadingText,
      mask: true,
    })
  }
  
  try {
    const response = await Taro.request({
      url: buildUrl(url, method === 'GET' ? params : undefined),
      method,
      data: method !== 'GET' ? data : undefined,
      header,
      timeout: 30000,
    })
    
    // 隐藏加载提示
    if (showLoading) {
      Taro.hideLoading()
    }
    
    const result = response.data as Result<T>
    
    // 处理业务错误
    if (result.code !== ErrorCode.SUCCESS) {
      handleError(result.code, result.message, showError)
    }
    
    return result
  } catch (error: any) {
    // 隐藏加载提示
    if (showLoading) {
      Taro.hideLoading()
    }
    
    // 处理网络错误
    const errorMessage = error.errMsg || '网络请求失败'
    if (showError) {
      Taro.showToast({
        title: errorMessage,
        icon: 'none',
        duration: 2000,
      })
    }
    
    throw error
  }
}

// GET 请求
export function get<T = any>(
  url: string,
  params?: Record<string, any>,
  config?: Partial<RequestConfig>
): Promise<Result<T>> {
  return request<T>({
    url,
    method: 'GET',
    params,
    ...config,
  })
}

// POST 请求
export function post<T = any>(
  url: string,
  data?: any,
  config?: Partial<RequestConfig>
): Promise<Result<T>> {
  return request<T>({
    url,
    method: 'POST',
    data,
    ...config,
  })
}

// PUT 请求
export function put<T = any>(
  url: string,
  data?: any,
  config?: Partial<RequestConfig>
): Promise<Result<T>> {
  return request<T>({
    url,
    method: 'PUT',
    data,
    ...config,
  })
}

// DELETE 请求
export function del<T = any>(
  url: string,
  params?: Record<string, any>,
  config?: Partial<RequestConfig>
): Promise<Result<T>> {
  return request<T>({
    url,
    method: 'DELETE',
    params,
    ...config,
  })
}

// 文件上传
export async function uploadFile(filePath: string, name: string = 'file'): Promise<string> {
  const token = getToken()
  
  Taro.showLoading({
    title: '上传中...',
    mask: true,
  })
  
  try {
    const response = await Taro.uploadFile({
      url: `${BASE_URL}/api/upload`,
      filePath,
      name,
      header: {
        Authorization: token ? `Bearer ${token}` : '',
      },
    })
    
    Taro.hideLoading()
    
    const result = JSON.parse(response.data) as Result<{ url: string }>
    
    if (result.code !== ErrorCode.SUCCESS) {
      throw new Error(result.message)
    }
    
    return result.data.url
  } catch (error: any) {
    Taro.hideLoading()
    Taro.showToast({
      title: error.message || '上传失败',
      icon: 'none',
      duration: 2000,
    })
    throw error
  }
}
