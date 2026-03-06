<script setup lang="ts">
import { computed } from 'vue';
import { useAuthStore } from '@/stores/modules/auth';
import { useRouter, useRoute } from 'vue-router';
import * as Icons from 'lucide-vue-next';
import { LogOut, ChevronRight } from 'lucide-vue-next';

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const handleLogout = () => {
  auth.logout();
};

const getIcon = (name: string) => {
  return (Icons as any)[name];
};

const activePath = computed(() => route.path);
</script>

<template>
  <div class="layout-container">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo-small">
          <Icons.Zap :size="20" class="text-secondary" />
        </div>
        <span class="brand-name">FluxPay</span>
      </div>

      <nav class="sidebar-nav">
        <div 
          v-for="item in auth.menus" 
          :key="item.id"
          class="nav-item-wrapper"
        >
          <router-link 
            :to="item.path" 
            class="nav-item"
            :class="{ active: activePath === item.path }"
          >
            <component :is="getIcon(item.icon)" :size="20" class="nav-icon" />
            <span class="nav-label">{{ item.name }}</span>
            <ChevronRight v-if="activePath === item.path" :size="16" class="active-indicator" />
          </router-link>
        </div>
      </nav>

      <div class="sidebar-footer">
        <div class="user-profile">
          <div class="avatar">{{ auth.user?.name?.charAt(0) || 'U' }}</div>
          <div class="user-info">
            <span class="user-name">{{ auth.user?.name }}</span>
            <span class="user-role">{{ auth.user?.role }}</span>
          </div>
        </div>
        <button @click="handleLogout" class="logout-minimal" title="Logout">
          <LogOut :size="18" />
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="main-body">
      <header class="top-nav">
        <div class="breadcrumb">
          <span class="text-muted">Pages</span>
          <span class="separator">/</span>
          <span class="current-page">{{ route.name }}</span>
        </div>
        <div class="top-actions">
          <!-- Add notifications or search if needed -->
          <div class="glass-search">
            <Icons.Search :size="16" class="text-muted" />
            <input type="text" placeholder="Global search..." />
          </div>
        </div>
      </header>

      <div class="content-scroll">
        <router-view v-slot="{ Component }">
          <transition name="fade-slide" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<style scoped>
.layout-container {
  display: flex;
  height: 100vh;
  background-color: var(--bg-main);
}

/* Sidebar Styling */
.sidebar {
  width: 260px;
  background: var(--bg-sidebar);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  z-index: 20;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 40px;
  padding-left: 8px;
}

.logo-small {
  width: 32px;
  height: 32px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-name {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.sidebar-nav {
  flex: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  color: var(--text-muted);
  text-decoration: none;
  margin-bottom: 4px;
  transition: all 0.2s;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.03);
  color: white;
}

.nav-item.active {
  background: var(--glass-bg);
  color: white;
  border: 1px solid var(--glass-border);
}

.nav-icon {
  flex-shrink: 0;
}

.active-indicator {
  margin-left: auto;
  opacity: 0.5;
}

.sidebar-footer {
  margin-top: auto;
  padding: 16px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.875rem;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 0.875rem;
  font-weight: 600;
}

.user-role {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.logout-minimal {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  transition: all 0.2s;
}

.logout-minimal:hover {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
}

/* Main Body Styling */
.main-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.top-nav {
  height: 72px;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border-color);
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(8px);
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
}

.separator {
  color: var(--text-muted);
  opacity: 0.5;
}

.current-page {
  font-weight: 500;
}

.glass-search {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 10px;
  width: 300px;
}

.glass-search input {
  background: transparent;
  border: none;
  color: white;
  outline: none;
  font-size: 0.875rem;
  width: 100%;
}

.content-scroll {
  flex: 1;
  padding: 32px;
  overflow-y: auto;
}

/* Transitions */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(10px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}
</style>
