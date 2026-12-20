const configuredApiUrl = import.meta.env.VITE_API_URL;

if (import.meta.env.PROD && (!configuredApiUrl || !configuredApiUrl.startsWith('https://'))) {
  console.error('[xobiya] VITE_API_URL must be an https:// URL in production. Falling back to localhost is disabled by policy.');
}

const API_BASE = configuredApiUrl || 'http://localhost:4000/api';

function getToken() {
  return localStorage.getItem('xobiya_token');
}

export function setToken(token) {
  if (token) localStorage.setItem('xobiya_token', token);
  else localStorage.removeItem('xobiya_token');
}

// Feature modules call generic endpoints with a leading "/api", while API_BASE
// already ends in "/api". Strip the duplicate prefix so paths are correct.
function normalizePath(path) {
  if (path.startsWith('/api/')) return path.slice(4);
  if (path === '/api') return '/';
  return path;
}

// Simple hook-style accessor so feature modules can share the same client.
export function useApi() {
  return { api };
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });

  if (res.status === 401) {
    setToken(null);
    window.location.reload();
    throw new Error('Session expired');
  }

  if (res.status === 204) return null;

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const api = {
  login: (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (email, password, displayName) => request('/auth/register', { method: 'POST', body: JSON.stringify({ email, password, displayName }) }),
  getMe: () => request('/auth/me'),

  getWorkers: () => request('/workers'),
  getWorker: (id) => request(`/workers/${id}`),
  createWorker: (data) => request('/workers', { method: 'POST', body: JSON.stringify(data) }),
  updateWorker: (id, data) => request(`/workers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteWorker: (id) => request(`/workers/${id}`, { method: 'DELETE' }),

  getDepartments: () => request('/departments'),
  createDepartment: (data) => request('/departments', { method: 'POST', body: JSON.stringify(data) }),
  updateDepartment: (id, data) => request(`/departments/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  getPositions: () => request('/positions'),
  getPosition: (id) => request(`/positions/${id}`),
  createPosition: (data) => request('/positions', { method: 'POST', body: JSON.stringify(data) }),
  updatePosition: (id, data) => request(`/positions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deletePosition: (id) => request(`/positions/${id}`, { method: 'DELETE' }),

  getAssignments: () => request('/assignments'),
  createAssignment: (data) => request('/assignments', { method: 'POST', body: JSON.stringify(data) }),
  updateAssignment: (id, data) => request(`/assignments/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  getAbsences: () => request('/absences'),
  getAbsenceTypes: () => request('/absences/types'),
  getLeaveBalances: () => request('/absences/balances'),
  createAbsence: (data) => request('/absences', { method: 'POST', body: JSON.stringify(data) }),
  updateAbsenceStatus: (id, status) => request(`/absences/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),
  cancelAbsence: (id) => request(`/absences/${id}/cancel`, { method: 'PUT' }),

  getRequisitions: () => request('/requisitions'),
  createRequisition: (data) => request('/requisitions', { method: 'POST', body: JSON.stringify(data) }),
  updateRequisitionStatus: (id, status) => request(`/requisitions/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),

  getTimesheets: (params) => request(`/timesheets${params ? '?' + new URLSearchParams(params).toString() : ''}`),
  createTimesheet: (data) => request('/timesheets', { method: 'POST', body: JSON.stringify(data) }),
  updateTimesheet: (id, data) => request(`/timesheets/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteTimesheet: (id) => request(`/timesheets/${id}`, { method: 'DELETE' }),
  submitTimesheet: (id) => request(`/timesheets/${id}/submit`, { method: 'PUT' }),
  approveTimesheet: (id) => request(`/timesheets/${id}/approve`, { method: 'PUT' }),

  getGoals: (params) => request(`/goals${params ? '?' + new URLSearchParams(params).toString() : ''}`),
  createGoal: (data) => request('/goals', { method: 'POST', body: JSON.stringify(data) }),
  updateGoal: (id, data) => request(`/goals/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteGoal: (id) => request(`/goals/${id}`, { method: 'DELETE' }),

  getCourses: () => request('/courses'),
  createCourse: (data) => request('/courses', { method: 'POST', body: JSON.stringify(data) }),
  getEnrollments: () => request('/courses/enrollments'),
  enrollCourse: (courseId) => request('/courses/enroll', { method: 'POST', body: JSON.stringify({ courseId }) }),
  updateEnrollment: (id, data) => request(`/courses/enrollments/${id}/progress`, { method: 'PUT', body: JSON.stringify(data) }),

  getPayrollPeriods: () => request('/payroll/periods'),
  getPayrollResults: () => request('/payroll/results'),
  getPayrollJournal: () => request('/payroll/journal'),

  getPerformanceReviews: () => request('/performance'),
  createPerformanceReview: (data) => request('/performance', { method: 'POST', body: JSON.stringify(data) }),
  updatePerformanceReview: (id, data) => request(`/performance/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  getDashboardStats: () => request('/dashboard/stats'),
  getErpBridge: () => request('/dashboard/erp-bridge'),

  getNotifications: () => request('/notifications'),
  getUnreadCount: () => request('/notifications/unread-count'),
  markNotificationRead: (id) => request(`/notifications/${id}/read`, { method: 'PUT' }),
  markAllNotificationsRead: () => request('/notifications/read-all', { method: 'PUT' }),

  getProducts: () => request('/inventory/products'),
  getWarehouses: () => request('/inventory/warehouses'),

  getSuppliers: () => request('/procurement/suppliers'),
  getPurchaseRequests: () => request('/procurement/purchase-requests'),
  createPurchaseRequest: (data) => request('/procurement/purchase-requests', { method: 'POST', body: JSON.stringify(data) }),
  submitPurchaseRequest: (id) => request(`/procurement/purchase-requests/${id}/submit`, { method: 'PUT' }),
  approvePurchaseRequest: (id) => request(`/procurement/purchase-requests/${id}/approve`, { method: 'PUT' }),
  rejectPurchaseRequest: (id) => request(`/procurement/purchase-requests/${id}/reject`, { method: 'PUT' }),
  getPurchaseOrders: () => request('/procurement/purchase-orders'),
  getPurchaseOrderLines: (id) => request(`/procurement/purchase-orders/${id}/lines`),
  createPurchaseOrder: (data) => request('/procurement/purchase-orders', { method: 'POST', body: JSON.stringify(data) }),
  approvePurchaseOrder: (id) => request(`/procurement/purchase-orders/${id}/approve`, { method: 'PUT' }),
  orderPurchaseOrder: (id) => request(`/procurement/purchase-orders/${id}/order`, { method: 'PUT' }),
  cancelPurchaseOrder: (id) => request(`/procurement/purchase-orders/${id}/cancel`, { method: 'PUT' }),
  createGoodsReceipt: (data) => request('/procurement/goods-receipts', { method: 'POST', body: JSON.stringify(data) }),

  getCustomers: () => request('/sales/customers'),
  getSalesOrders: () => request('/sales/orders'),
  createSalesOrder: (data) => request('/sales/orders', { method: 'POST', body: JSON.stringify(data) }),
  confirmSalesOrder: (id, warehouseId) => request(`/sales/orders/${id}/confirm`, { method: 'POST', body: JSON.stringify({ warehouseId }) }),
  fulfillSalesOrder: (id) => request(`/sales/orders/${id}/fulfill`, { method: 'POST' }),
  cancelSalesOrder: (id) => request(`/sales/orders/${id}/cancel`, { method: 'POST' }),
  createInvoiceFromOrder: (id, dueDate) => request(`/sales/orders/${id}/invoice`, { method: 'POST', body: JSON.stringify({ dueDate }) }),
  getInvoices: () => request('/sales/invoices'),
  payInvoice: (id, method) => request(`/sales/invoices/${id}/pay`, { method: 'POST', body: JSON.stringify({ method }) }),
  cancelInvoice: (id) => request(`/sales/invoices/${id}/cancel`, { method: 'POST' }),

  // Accounting module APIs
  getAccounts: (params) => request(`/accounts${params ? '?' + new URLSearchParams(params).toString() : ''}`),
  getAccount: (id) => request(`/accounts/${id}`),
  createAccount: (data) => request('/accounts', { method: 'POST', body: JSON.stringify(data) }),
  updateAccount: (id, data) => request(`/accounts/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteAccount: (id) => request(`/accounts/${id}`, { method: 'DELETE' }),

  getJournals: (params) => request(`/journals${params ? '?' + new URLSearchParams(params).toString() : ''}`),
  getJournal: (id) => request(`/journals/${id}`),
  createJournal: (data) => request('/journals', { method: 'POST', body: JSON.stringify(data) }),
  updateJournal: (id, data) => request(`/journals/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteJournal: (id) => request(`/journals/${id}`, { method: 'DELETE' }),

  getTaxes: (params) => request(`/taxes${params ? '?' + new URLSearchParams(params).toString() : ''}`),
  getTax: (id) => request(`/taxes/${id}`),
  createTax: (data) => request('/taxes', { method: 'POST', body: JSON.stringify(data) }),
  updateTax: (id, data) => request(`/taxes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteTax: (id) => request(`/taxes/${id}`, { method: 'DELETE' }),

  getPaymentTerms: (params) => request(`/payment-terms${params ? '?' + new URLSearchParams(params).toString() : ''}`),
  getPaymentTerm: (id) => request(`/payment-terms/${id}`),
  createPaymentTerm: (data) => request('/payment-terms', { method: 'POST', body: JSON.stringify(data) }),
  updatePaymentTerm: (id, data) => request(`/payment-terms/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deletePaymentTerm: (id) => request(`/payment-terms/${id}`, { method: 'DELETE' }),

  getCurrencyRates: (params) => request(`/currency-rates${params ? '?' + new URLSearchParams(params).toString() : ''}`),
  getCurrencyRate: (id) => request(`/currency-rates/${id}`),
  createCurrencyRate: (data) => request('/currency-rates', { method: 'POST', body: JSON.stringify(data) }),
  updateCurrencyRate: (id, data) => request(`/currency-rates/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCurrencyRate: (id) => request(`/currency-rates/${id}`, { method: 'DELETE' }),

  // Generic helpers used by feature modules such as CRM.
  get: (path, params) => {
    const query = params && Object.keys(params).length
      ? '?' + new URLSearchParams(
          Object.entries(params)
            .filter(([, value]) => value !== undefined && value !== null && value !== '')
            .map(([key, value]) => [key, String(value)])
        ).toString()
      : '';
    return request(normalizePath(path) + query);
  },
  post: (path, body) => request(normalizePath(path), {
    method: 'POST',
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  }),
  put: (path, body) => request(normalizePath(path), {
    method: 'PUT',
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  }),
  patch: (path, body) => request(normalizePath(path), {
    method: 'PATCH',
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  }),
  delete: (path) => request(normalizePath(path), { method: 'DELETE' }),
};
