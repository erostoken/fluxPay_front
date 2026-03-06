<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/modules/auth';
import { useRouter } from 'vue-router';
import { LogIn, Lock, User } from 'lucide-vue-next';

const auth = useAuthStore();
const router = useRouter();

const username = ref('admin');
const password = ref('123456');
const loading = ref(false);
const errorMsg = ref('');

const handleLogin = async () => {
  loading.value = true;
  errorMsg.value = '';
  const success = await auth.login({ username: username.value, password: password.value });
  loading.value = false;
  
  if (success) {
    router.push('/');
  } else {
    errorMsg.value = 'Invalid credentials. Please try again.';
  }
};
</script>

<template>
  <div class="login-container">
    <div class="premium-card login-card animate-fade-in">
      <div class="login-header">
        <div class="logo-box">
          <LogIn :size="32" class="icon-gradient" />
        </div>
        <h1>FluxPay Admin</h1>
        <p>Login to manage your financial ecosystem</p>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="input-group">
          <label class="input-label">Username</label>
          <div class="input-wrapper">
            <User :size="18" class="input-icon" />
            <input 
              v-model="username" 
              type="text" 
              class="premium-input with-icon" 
              placeholder="Enter username" 
              required
            />
          </div>
        </div>

        <div class="input-group">
          <label class="input-label">Password</label>
          <div class="input-wrapper">
            <Lock :size="18" class="input-icon" />
            <input 
              v-model="password" 
              type="password" 
              class="premium-input with-icon" 
              placeholder="Enter password" 
              required
            />
          </div>
        </div>

        <div v-if="errorMsg" class="error-text">{{ errorMsg }}</div>

        <button type="submit" class="btn btn-primary login-btn" :disabled="loading">
          {{ loading ? 'Authenticating...' : 'Sign In' }}
        </button>
      </form>
      
      <div class="login-footer">
        <a href="#">Forgot password?</a>
      </div>
    </div>
    
    <!-- Decorative background elements -->
    <div class="blob-1"></div>
    <div class="blob-2"></div>
  </div>
</template>

<style scoped>
.login-container {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-main);
  position: relative;
  overflow: hidden;
}

.login-card {
  width: 100%;
  max-width: 440px;
  z-index: 10;
  border-radius: 24px;
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.logo-box {
  width: 64px;
  height: 64px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  border: 1px solid var(--glass-border);
}

.icon-gradient {
  color: var(--secondary);
}

h1 {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 8px;
  background: linear-gradient(to right, #fff, #94a3b8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 14px;
  color: var(--text-muted);
}

.premium-input.with-icon {
  padding-left: 44px;
}

.error-text {
  color: #ef4444;
  font-size: 0.85rem;
  margin-bottom: 16px;
  text-align: center;
}

.login-btn {
  width: 100%;
  height: 48px;
  font-size: 1rem;
  margin-top: 8px;
}

.login-footer {
  margin-top: 24px;
  text-align: center;
}

.login-footer a {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s;
}

.login-footer a:hover {
  color: var(--primary);
}

/* Background blobs */
.blob-1 {
  position: absolute;
  top: -100px;
  right: -100px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
  filter: blur(40px);
}

.blob-2 {
  position: absolute;
  bottom: -100px;
  left: -100px;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%);
  filter: blur(50px);
}
</style>
