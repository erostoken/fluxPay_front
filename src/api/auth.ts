import request from '@/utils/request';

/**
 * 认证模块相关接口
 */

// 登录接口
export const loginApi = (data: any) => {
  return request.post('/admin/auth/login', data, { 
    encrypt: ['password'] // 自动对 password 字段进行 RSA 加密
  } as any);
};

// 登出接口
export const logoutApi = () => {
  return request.post('/admin/auth/logout');
};

// 刷新 Access Token 接口
export const refreshTokenApi = () => {
  return request.post('/admin/auth/refresh');
};

// 获取当前用户信息及菜单
export const getUserInfoApi = () => {
  return request.get('/admin/auth/info');
};
