<script setup lang="ts">
import { ref } from 'vue';
import { 
  Plus, ChevronDown, ChevronRight, Folder, File, Edit3, Trash2, Eye, EyeOff 
} from 'lucide-vue-next';

// Simulated tree data
const menus = ref([
  {
    id: 1,
    name: 'Dashboard',
    type: 'Page',
    path: '/dashboard',
    status: 'Enabled',
    children: []
  },
  {
    id: 2,
    name: 'User Center',
    type: 'Directory',
    path: '/users',
    status: 'Enabled',
    children: [
      { id: 21, name: 'User List', type: 'Page', path: '/users/list', status: 'Enabled' },
      { id: 22, name: 'Role Management', type: 'Page', path: '/users/roles', status: 'Enabled' }
    ]
  },
  {
    id: 3,
    name: 'System Settings',
    type: 'Directory',
    path: '/system',
    status: 'Enabled',
    children: [
      { id: 31, name: 'Menu Config', type: 'Page', path: '/menus', status: 'Enabled' },
      { id: 32, name: 'Logs', type: 'Page', path: '/system/logs', status: 'Disabled' }
    ]
  }
]);

const expanded = ref<number[]>([2, 3]);

const toggleExpand = (id: number) => {
  const index = expanded.value.indexOf(id);
  if (index > -1) {
    expanded.value.splice(index, 1);
  } else {
    expanded.value.push(id);
  }
};

const isExpanded = (id: number) => expanded.value.includes(id);
</script>

<template>
  <div class="page-container animate-fade-in">
    <div class="page-header">
      <div>
        <h2>Menu Management</h2>
        <p class="text-muted">Configure your system navigation and access control</p>
      </div>
      <button class="btn btn-primary">
        <Plus :size="18" style="margin-right: 8px" />
        Create Menu
      </button>
    </div>

    <div class="premium-card">
      <div class="tree-header">
        <div class="col-name">Menu Name</div>
        <div class="col-type">Type</div>
        <div class="col-path">Path</div>
        <div class="col-status">Status</div>
        <div class="col-actions">Actions</div>
      </div>

      <div class="tree-body">
        <div v-for="menu in menus" :key="menu.id" class="tree-row-wrapper">
          <!-- Parent Row -->
          <div class="tree-row" :class="{ 'has-children': menu.children?.length > 0 }">
            <div class="col-name" :style="{ paddingLeft: '0px' }">
              <span class="expander" @click="toggleExpand(menu.id)">
                <template v-if="menu.children?.length > 0">
                  <ChevronDown v-if="isExpanded(menu.id)" :size="16" />
                  <ChevronRight v-else :size="16" />
                </template>
              </span>
              <Folder v-if="menu.type === 'Directory'" :size="18" class="text-primary icon-gap" />
              <File v-else :size="18" class="text-secondary icon-gap" />
              <span class="menu-label">{{ menu.name }}</span>
            </div>
            <div class="col-type"><span class="type-tag">{{ menu.type }}</span></div>
            <div class="col-path"><code>{{ menu.path }}</code></div>
            <div class="col-status">
              <span :class="['dot-status', menu.status === 'Enabled' ? 'bg-success' : 'bg-error']"></span>
              {{ menu.status }}
            </div>
            <div class="col-actions">
              <button class="mini-btn" title="Add Sub-menu"><Plus :size="14" /></button>
              <button class="mini-btn" title="Edit"><Edit3 :size="14" /></button>
              <button class="mini-btn" title="Delete"><Trash2 :size="14" /></button>
            </div>
          </div>

          <!-- Children -->
          <template v-if="menu.children?.length > 0 && isExpanded(menu.id)">
            <div v-for="child in menu.children" :key="child.id" class="tree-row child-row">
              <div class="col-name" :style="{ paddingLeft: '32px' }">
                <span class="expander"></span>
                <File :size="16" class="text-secondary icon-gap" style="opacity: 0.7" />
                <span class="menu-label">{{ child.name }}</span>
              </div>
              <div class="col-type"><span class="type-tag">{{ child.type }}</span></div>
              <div class="col-path"><code>{{ child.path }}</code></div>
              <div class="col-status">
                <span :class="['dot-status', child.status === 'Enabled' ? 'bg-success' : 'bg-error']"></span>
                {{ child.status }}
              </div>
              <div class="col-actions">
                <button class="mini-btn" title="Edit"><Edit3 :size="14" /></button>
                <button class="mini-btn" title="Delete"><Trash2 :size="14" /></button>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;
}

h2 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.tree-header {
  display: flex;
  padding: 12px 24px;
  border-bottom: 1px solid var(--border-color);
  font-size: 0.75rem;
  text-transform: uppercase;
  color: var(--text-muted);
  font-weight: 600;
  letter-spacing: 0.05em;
}

.tree-row {
  display: flex;
  align-items: center;
  padding: 12px 24px;
  border-bottom: 1px solid var(--border-color);
  transition: background 0.2s;
  font-size: 0.875rem;
}

.tree-row:hover {
  background: rgba(255, 255, 255, 0.02);
}

.col-name { flex: 2; display: flex; align-items: center; }
.col-type { flex: 0.8; }
.col-path { flex: 1.5; }
.col-status { flex: 1; display: flex; align-items: center; gap: 8px; }
.col-actions { flex: 1; display: flex; gap: 8px; justify-content: flex-end; }

.expander {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 4px;
  margin-right: 4px;
  color: var(--text-muted);
}

.expander:hover {
  background: var(--glass-bg);
  color: white;
}

.icon-gap { margin-right: 10px; }

.type-tag {
  background: rgba(255, 255, 255, 0.05);
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  border: 1px solid var(--glass-border);
}

code {
  color: var(--secondary);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  background: rgba(6, 182, 212, 0.05);
  padding: 2px 6px;
  border-radius: 4px;
}

.dot-status {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.bg-success { background: #22c55e; box-shadow: 0 0 10px rgba(34, 197, 94, 0.4); }
.bg-error { background: #ef4444; box-shadow: 0 0 10px rgba(239, 68, 68, 0.4); }

.mini-btn {
  background: transparent;
  border: 1px solid var(--glass-border);
  color: var(--text-muted);
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.mini-btn:hover {
  background: var(--glass-bg);
  color: white;
  border-color: white;
}

.child-row {
  background: rgba(255, 255, 255, 0.01);
}

.text-primary { color: var(--primary); }
.text-secondary { color: var(--secondary); }
</style>
