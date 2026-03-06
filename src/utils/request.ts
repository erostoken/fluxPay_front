import axios, { type InternalAxiosRequestConfig } from 'axios';
import { CryptoUtils } from './crypto';

/**
 * 扩展 Axios 请求配置以支持自动化加密
 */
interface ExtendedConfig extends InternalAxiosRequestConfig {
  encrypt?: string[]; // 需要加密的字段列表
}

const request = axios.create({
  // 基础 URL，可以从环境变量中读取
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
});

/**
 * 请求拦截器
 */
request.interceptors.request.use(
  async (config: ExtendedConfig) => {
    // 1. 处理身份验证 Token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 2. 处理字段自动化加密
    // 如果配置了 encrypt 字段且有请求体数据，则进行加密处理
    if (config.encrypt && config.data) {
      try {
        await CryptoUtils.ensureInitialized(); // 确保 RSA 公钥已就绪
        config.data = await CryptoUtils.encryptFields(config.data, config.encrypt);
      } catch (e) {
        console.error('自动化加密失败:', e);
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * 响应拦截器
 */
request.interceptors.response.use(
  (response) => {
    // 后端接口通常返回统一的数据结构，这里直接返回 data 部分
    return response.data;
  },
  (error) => {
    // 处理特定的 HTTP 错误状态
    if (error.response && error.response.status === 401) {
      // 401 说明 Token 失效或未登录，清理本地缓存并跳转
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default request;
