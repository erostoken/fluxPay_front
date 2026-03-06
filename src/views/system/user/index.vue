<script setup lang="ts">
import { ref } from 'vue';
import { 
  Plus, Search, MoreHorizontal, Edit2, Trash2, Shield, UserCheck, UserMinus 
} from 'lucide-vue-next';

// Simulated data
const users = ref([
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', lastLogin: '2024-03-05' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'Inactive', lastLogin: '2024-03-01' },
  { id: 3, name: 'Mike Ross', email: 'mike@example.com', role: 'User', status: 'Active', lastLogin: '2024-03-06' },
]);

const searchQuery = ref('');
</script>

<template>
  <div class="page-container animate-fade-in">
    <div class="page-header">
      <div>
        <h2>User Management</h2>
        <p class="text-muted">Manage your system users and their permissions</p>
      </div>
      <button class="btn btn-primary">
        <Plus :size="18" style="margin-right: 8px" />
        Add New User
      </button>
    </div>

    <div class="premium-card table-card">
      <div class="table-actions">
        <div class="search-box">
          <Search :size="18" class="text-muted" />
          <input v-model="searchQuery" type="text" placeholder="Search by name or email..." />
        </div>
        <div class="filters">
          <!-- Filter dropdowns would go here -->
        </div>
      </div>

      <table class="premium-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Role</th>
            <th>Status</th>
            <th>Last Login</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>
              <div class="user-cell">
                <div class="user-avatar">{{ user.name.charAt(0) }}</div>
                <div class="user-meta">
                  <span class="name">{{ user.name }}</span>
                  <span class="email">{{ user.email }}</span>
                </div>
              </div>
            </td>
            <td>
              <span class="badge badge-role">
                <Shield :size="12" style="margin-right: 4px" />
                {{ user.role }}
              </span>
            </td>
            <td>
              <span :class="['badge', user.status === 'Active' ? 'badge-success' : 'badge-error']">
                {{ user.status }}
              </span>
            </td>
            <td><span class="text-muted">{{ user.lastLogin }}</span></td>
            <td>
              <div class="action-buttons">
                <button class="icon-btn" title="Edit"><Edit2 :size="16" /></button>
                <button class="icon-btn" title="Permissions"><UserCheck :size="16" /></button>
                <button class="icon-btn text-error" title="Delete"><Trash2 :size="16" /></button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="table-footer">
        <span class="text-muted">Showing 1 to 3 of 3 results</span>
        <div class="pagination">
          <button class="page-btn disabled">Prev</button>
          <button class="page-btn active">1</button>
          <button class="page-btn">Next</button>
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

.table-card {
  padding: 0;
  overflow: hidden;
}

.table-actions {
  padding: 24px;
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid var(--border-color);
}

.search-box {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 10px;
  padding: 8px 16px;
  width: 320px;
}

.search-box input {
  background: transparent;
  border: none;
  color: white;
  outline: none;
  font-size: 0.875rem;
}

.premium-table {
  width: 100%;
  border-collapse: collapse;
}

.premium-table th {
  text-align: left;
  padding: 16px 24px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  border-bottom: 1px solid var(--border-color);
}

.premium-table td {
  padding: 16px 24px;
  vertical-align: middle;
  border-bottom: 1px solid var(--border-color);
  font-size: 0.875rem;
}

.user-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 32px;
  height: 32px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: var(--secondary);
}

.user-meta {
  display: flex;
  flex-direction: column;
}

.user-meta .name {
  font-weight: 500;
}

.user-meta .email {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 30px;
  font-size: 0.75rem;
  font-weight: 500;
}

.badge-role {
  background: rgba(99, 102, 241, 0.1);
  color: var(--primary);
  border: 1px solid rgba(99, 102, 241, 0.2);
}

.badge-success {
  background: rgba(34, 197, 94, 0.1);
  color: #22c55e;
  border: 1px solid rgba(34, 197, 94, 0.2);
}

.badge-error {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.icon-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 6px;
  border-radius: 8px;
  transition: all 0.2s;
}

.icon-btn:hover {
  background: var(--glass-bg);
  color: white;
}

.icon-btn.text-error:hover {
  color: #ef4444;
}

.table-footer {
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pagination {
  display: flex;
  gap: 4px;
}

.page-btn {
  background: transparent;
  border: 1px solid var(--glass-border);
  color: var(--text-muted);
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
}

.page-btn.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.page-btn:hover:not(.disabled):not(.active) {
  background: var(--glass-bg);
  color: white;
}

.page-btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
