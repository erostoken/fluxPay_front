import { defineStore } from 'pinia';
import { ref } from 'vue';
import { loginApi, getUserInfoApi, logoutApi } from '@/api/auth';

/**
 * 身份验证状态管理 Store
 */
export const useAuthStore = defineStore('auth', () => {
  // 从本地存储读取初始 Token
  const token = ref(localStorage.getItem('token') || '');
  const user = ref(null);
  const menus = ref([]);

  /**
   * 登录处理流程
   * @param credentials 包含用户名和密码的对象
   */
  const login = async (credentials: any) => {
    try {
      // 1. 调用登录接口 (加密已在 API 层配合拦截器自动完成)
      const res: any = await loginApi(credentials);
      
      // 假设后端返回结构为: { code: 200, data: { token: '...' }, message: '...' }
      // 由于 axios 拦截器返回了 response.data，这里的 res 就是后端的统一返回体
      if (res && (res.code === 200 || res.token)) {
        const loginToken = res.token || (res.data && res.data.token);
        
        token.value = loginToken;
        localStorage.setItem('token', loginToken);
        
        // 2. 登录成功后获取用户信息及菜单权限
        await fetchUserInfo();
        return true;
      }
      return false;
    } catch (error) {
      console.error('登录失败:', error);
      return false;
    }
  };

  /**
   * 登出处理流程
   */
  const logout = async () => {
    try {
      await logoutApi().catch(() => {}); // 尝试调用登出接口
    } finally {
      // 无论接口是否成功，都清理前端状态
      token.value = '';
      user.value = null;
      menus.value = [];
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
  };

  /**
   * 获取当前登录用户的信息及可查询的菜单权限
   */
  const fetchUserInfo = async () => {
    try {
      const res: any = await getUserInfoApi();
      
      // 假设后端返回结构类似: { code: 200, data: { userInfo: {...}, menus: [...] } }
      if (res && res.code === 200) {
        user.value = res.data.userInfo;
        menus.value = res.data.menus;
      } else {
        // 如果后端直接返回数据对象而非统一包装
        user.value = res.userInfo || res;
        menus.value = res.menus || [];
      }
    } catch (error) {
      console.error('获取用户信息失败:', error);
      // 如果获取失败且已登录，可能需要重试或登出
    }
  };

  return { token, user, menus, login, logout, fetchUserInfo };
});
