// import { initialData } from './mockData';

// // Simulate API delay
// const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// class MockAPI {
//   constructor() {
//     this.data = { ...initialData };
//     this.loadFromStorage();
//   }

//   loadFromStorage() {
//     Object.keys(this.data).forEach(key => {
//       const stored = localStorage.getItem(`novac_${key}`);
//       if (stored) {
//         this.data[key] = JSON.parse(stored);
//       }
//     });
//   }

//   saveToStorage(key, data) {
//     this.data[key] = data;
//     localStorage.setItem(`novac_${key}`, JSON.stringify(data));
//   }

//   // Dashboard
//   async getDashboardStats() {
//     await delay(500);
//     const stats = {
//       totalUsers: this.data.users.length,
//       totalTechnicians: this.data.technicians.length,
//       totalBookings: this.data.bookings.length,
//       totalEnquiries: this.data.enquiries.length,
//       totalRevenue: this.data.bookings.reduce((sum, booking) => sum + (booking.paymentStatus === 'paid' ? booking.amount : 0), 0),
//       weeklyStats: {
//         users: '+12%',
//         technicians: '+5%',
//         bookings: '+18%',
//         enquiries: '+8%',
//         revenue: '+15%',
//       },
//       chartData: {
//         enquiriesByStatus: [
//           { name: 'New', value: this.data.enquiries.filter(e => e.status === 'new').length },
//           { name: 'In Progress', value: this.data.enquiries.filter(e => e.status === 'in_progress').length },
//           { name: 'Completed', value: this.data.enquiries.filter(e => e.status === 'completed').length },
//         ],
//         weeklyTasks: [
//           { day: 'Mon', pending: 12, completed: 8 },
//           { day: 'Tue', pending: 10, completed: 9 },
//           { day: 'Wed', pending: 8, completed: 11 },
//           { day: 'Thu', pending: 14, completed: 7 },
//           { day: 'Fri', pending: 9, completed: 12 },
//           { day: 'Sat', pending: 6, completed: 5 },
//           { day: 'Sun', pending: 4, completed: 3 },
//         ],
//         revenueByService: [
//           { name: 'AC Repair', value: 45000 },
//           { name: 'Refrigerator', value: 32000 },
//           { name: 'Washing Machine', value: 28000 },
//           { name: 'RO Service', value: 15000 },
//           { name: 'TV Repair', value: 12000 },
//         ],
//         performance: [
//           { name: 'Delhi', value: 35 },
//           { name: 'Mumbai', value: 25 },
//           { name: 'Bangalore', value: 20 },
//           { name: 'Chennai', value: 12 },
//           { name: 'Kolkata', value: 8 },
//         ],
//       },
//     };
//     return { success: true, data: stats };
//   }

//   // Users
//   async getUsers() {
//     await delay(300);
//     return {
//       success: true,
//       data: this.data.users,
//       total: this.data.users.length,
//     };
//   }

//   async createUser(userData) {
//     await delay(300);
//     const newUser = {
//       id: `user_${Date.now()}`,
//       ...userData,
//       createdAt: new Date().toISOString(),
//       bookings: 0,
//     };
//     this.data.users.unshift(newUser);
//     this.saveToStorage('users', this.data.users);
//     return { success: true, data: newUser };
//   }

//   async updateUser(id, userData) {
//     await delay(300);
//     const index = this.data.users.findIndex(u => u.id === id);
//     if (index === -1) return { success: false, message: 'User not found' };
//     this.data.users[index] = { ...this.data.users[index], ...userData };
//     this.saveToStorage('users', this.data.users);
//     return { success: true, data: this.data.users[index] };
//   }

//   async deleteUser(id) {
//     await delay(300);
//     const index = this.data.users.findIndex(u => u.id === id);
//     if (index === -1) return { success: false, message: 'User not found' };
//     this.data.users.splice(index, 1);
//     this.saveToStorage('users', this.data.users);
//     return { success: true };
//   }

//   // Technicians
//   async getTechnicians() {
//     await delay(300);
//     return {
//       success: true,
//       data: this.data.technicians,
//     };
//   }

//   async createTechnician(techData) {
//     await delay(300);
//     const newTech = {
//       id: `tech_${Date.now()}`,
//       ...techData,
//       completedJobs: 0,
//       rating: '0.0',
//       status: 'active',
//     };
//     this.data.technicians.unshift(newTech);
//     this.saveToStorage('technicians', this.data.technicians);
//     return { success: true, data: newTech };
//   }

//   async updateTechnician(id, techData) {
//     await delay(300);
//     const index = this.data.technicians.findIndex(t => t.id === id);
//     if (index === -1) return { success: false, message: 'Technician not found' };
//     this.data.technicians[index] = { ...this.data.technicians[index], ...techData };
//     this.saveToStorage('technicians', this.data.technicians);
//     return { success: true, data: this.data.technicians[index] };
//   }

//   async deleteTechnician(id) {
//     await delay(300);
//     const index = this.data.technicians.findIndex(t => t.id === id);
//     if (index === -1) return { success: false, message: 'Technician not found' };
//     this.data.technicians.splice(index, 1);
//     this.saveToStorage('technicians', this.data.technicians);
//     return { success: true };
//   }

//   // Services
//   async getServices() {
//     await delay(300);
//     return { success: true, data: this.data.services };
//   }

//   async createService(serviceData) {
//     await delay(300);
//     const newService = {
//       id: `service_${Date.now()}`,
//       ...serviceData,
//       isActive: true,
//     };
//     this.data.services.unshift(newService);
//     this.saveToStorage('services', this.data.services);
//     return { success: true, data: newService };
//   }

//   async updateService(id, serviceData) {
//     await delay(300);
//     const index = this.data.services.findIndex(s => s.id === id);
//     if (index === -1) return { success: false, message: 'Service not found' };
//     this.data.services[index] = { ...this.data.services[index], ...serviceData };
//     this.saveToStorage('services', this.data.services);
//     return { success: true, data: this.data.services[index] };
//   }

//   async deleteService(id) {
//     await delay(300);
//     const index = this.data.services.findIndex(s => s.id === id);
//     if (index === -1) return { success: false, message: 'Service not found' };
//     this.data.services.splice(index, 1);
//     this.saveToStorage('services', this.data.services);
//     return { success: true };
//   }

//   // Bookings
//   async getBookings() {
//     await delay(300);
//     return { success: true, data: this.data.bookings };
//   }

//   // Enquiries
//   async getEnquiries() {
//     await delay(300);
//     return { success: true, data: this.data.enquiries };
//   }

//   // Coupons
//   async getCoupons() {
//     await delay(300);
//     return { success: true, data: this.data.coupons };
//   }

//   // Error Codes
//   async getErrorCodes() {
//     await delay(300);
//     return { success: true, data: this.data.errorCodes };
//   }

//   // Banners
//   async getBanners() {
//     await delay(300);
//     return { success: true, data: this.data.banners };
//   }

//   async uploadBanner(bannerData) {
//     await delay(300);
//     const newBanner = {
//       id: `banner_${Date.now()}`,
//       ...bannerData,
//       uploadedAt: new Date().toISOString(),
//     };
//     this.data.banners.unshift(newBanner);
//     this.saveToStorage('banners', this.data.banners);
//     return { success: true, data: newBanner };
//   }

//   async deleteBanner(id) {
//     await delay(300);
//     const index = this.data.banners.findIndex(b => b.id === id);
//     if (index === -1) return { success: false, message: 'Banner not found' };
//     this.data.banners.splice(index, 1);
//     this.saveToStorage('banners', this.data.banners);
//     return { success: true };
//   }
// }

// export const api = new MockAPI();


import { initialData } from './mockData';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Backend API base URL (if using real backend)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class MockAPI {
  constructor() {
    this.data = { ...initialData };
    this.loadFromStorage();
  }

  loadFromStorage() {
    Object.keys(this.data).forEach(key => {
      const stored = localStorage.getItem(`novac_${key}`);
      if (stored) {
        this.data[key] = JSON.parse(stored);
      }
    });
  }

  saveToStorage(key, data) {
    this.data[key] = data;
    localStorage.setItem(`novac_${key}`, JSON.stringify(data));
  }

  // ==================== AUTHENTICATION ====================
  
  async login(credentials) {
    await delay(500);
    
    // ✅ Mock mobile number login
    const { mobile, password } = credentials;
    
    // Find admin user with matching mobile (remove +91 if present)
    const cleanMobile = mobile.replace('+91', '');
    const adminUser = this.data.admins?.find(
      admin => admin.mobile === cleanMobile || admin.mobile === mobile
    );
    
    if (!adminUser) {
      return { 
        success: false, 
        message: 'Invalid mobile number or password' 
      };
    }
    
    // Check password (in real app, this would be hashed)
    if (adminUser.password !== password) {
      return { 
        success: false, 
        message: 'Invalid mobile number or password' 
      };
    }
    
    // Generate mock token
    const mockToken = `mock_token_${Date.now()}_${Math.random().toString(36).substr(2)}`;
    
    // Store auth data
    localStorage.setItem('authToken', mockToken);
    localStorage.setItem('userData', JSON.stringify({
      id: adminUser.id,
      name: adminUser.name,
      mobile: adminUser.mobile,
      email: adminUser.email,
      role: adminUser.role || 'admin'
    }));
    
    return {
      success: true,
      data: {
        token: mockToken,
        user: {
          id: adminUser.id,
          name: adminUser.name,
          mobile: adminUser.mobile,
          email: adminUser.email,
          role: adminUser.role || 'admin'
        }
      }
    };
  }
  
  async verifyToken() {
    await delay(200);
    
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    if (!token || !userData) {
      return { success: false };
    }
    
    // Simple token validation
    if (!token.startsWith('mock_token_')) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      return { success: false };
    }
    
    return {
      success: true,
      data: {
        user: JSON.parse(userData)
      }
    };
  }
  
  async logout() {
    await delay(200);
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    return { success: true };
  }
  
  // ==================== DASHBOARD ====================
  
  async getDashboardStats() {
    await delay(500);
    const stats = {
      totalUsers: this.data.users.length,
      totalTechnicians: this.data.technicians.length,
      totalBookings: this.data.bookings.length,
      totalEnquiries: this.data.enquiries.length,
      totalRevenue: this.data.bookings.reduce((sum, booking) => sum + (booking.paymentStatus === 'paid' ? booking.amount : 0), 0),
      weeklyStats: {
        users: '+12%',
        technicians: '+5%',
        bookings: '+18%',
        enquiries: '+8%',
        revenue: '+15%',
      },
      chartData: {
        enquiriesByStatus: [
          { name: 'New', value: this.data.enquiries.filter(e => e.status === 'new').length },
          { name: 'In Progress', value: this.data.enquiries.filter(e => e.status === 'in_progress').length },
          { name: 'Completed', value: this.data.enquiries.filter(e => e.status === 'completed').length },
        ],
        weeklyTasks: [
          { day: 'Mon', pending: 12, completed: 8 },
          { day: 'Tue', pending: 10, completed: 9 },
          { day: 'Wed', pending: 8, completed: 11 },
          { day: 'Thu', pending: 14, completed: 7 },
          { day: 'Fri', pending: 9, completed: 12 },
          { day: 'Sat', pending: 6, completed: 5 },
          { day: 'Sun', pending: 4, completed: 3 },
        ],
        revenueByService: [
          { name: 'AC Repair', value: 45000 },
          { name: 'Refrigerator', value: 32000 },
          { name: 'Washing Machine', value: 28000 },
          { name: 'RO Service', value: 15000 },
          { name: 'TV Repair', value: 12000 },
        ],
        performance: [
          { name: 'Delhi', value: 35 },
          { name: 'Mumbai', value: 25 },
          { name: 'Bangalore', value: 20 },
          { name: 'Chennai', value: 12 },
          { name: 'Kolkata', value: 8 },
        ],
      },
    };
    return { success: true, data: stats };
  }

  // ==================== USERS ====================
  
  async getUsers() {
    await delay(300);
    return {
      success: true,
      data: this.data.users,
      total: this.data.users.length,
    };
  }

  async createUser(userData) {
    await delay(300);
    const newUser = {
      id: `user_${Date.now()}`,
      ...userData,
      createdAt: new Date().toISOString(),
      bookings: 0,
    };
    this.data.users.unshift(newUser);
    this.saveToStorage('users', this.data.users);
    return { success: true, data: newUser };
  }

  async updateUser(id, userData) {
    await delay(300);
    const index = this.data.users.findIndex(u => u.id === id);
    if (index === -1) return { success: false, message: 'User not found' };
    this.data.users[index] = { ...this.data.users[index], ...userData };
    this.saveToStorage('users', this.data.users);
    return { success: true, data: this.data.users[index] };
  }

  async deleteUser(id) {
    await delay(300);
    const index = this.data.users.findIndex(u => u.id === id);
    if (index === -1) return { success: false, message: 'User not found' };
    this.data.users.splice(index, 1);
    this.saveToStorage('users', this.data.users);
    return { success: true };
  }

  // ==================== TECHNICIANS ====================
  
  async getTechnicians() {
    await delay(300);
    return {
      success: true,
      data: this.data.technicians,
    };
  }

  async createTechnician(techData) {
    await delay(300);
    const newTech = {
      id: `tech_${Date.now()}`,
      ...techData,
      completedJobs: 0,
      rating: '0.0',
      status: 'active',
    };
    this.data.technicians.unshift(newTech);
    this.saveToStorage('technicians', this.data.technicians);
    return { success: true, data: newTech };
  }

  async updateTechnician(id, techData) {
    await delay(300);
    const index = this.data.technicians.findIndex(t => t.id === id);
    if (index === -1) return { success: false, message: 'Technician not found' };
    this.data.technicians[index] = { ...this.data.technicians[index], ...techData };
    this.saveToStorage('technicians', this.data.technicians);
    return { success: true, data: this.data.technicians[index] };
  }

  async deleteTechnician(id) {
    await delay(300);
    const index = this.data.technicians.findIndex(t => t.id === id);
    if (index === -1) return { success: false, message: 'Technician not found' };
    this.data.technicians.splice(index, 1);
    this.saveToStorage('technicians', this.data.technicians);
    return { success: true };
  }

  // ==================== SERVICES ====================
  
  async getServices() {
    await delay(300);
    return { success: true, data: this.data.services };
  }

  async createService(serviceData) {
    await delay(300);
    const newService = {
      id: `service_${Date.now()}`,
      ...serviceData,
      isActive: true,
    };
    this.data.services.unshift(newService);
    this.saveToStorage('services', this.data.services);
    return { success: true, data: newService };
  }

  async updateService(id, serviceData) {
    await delay(300);
    const index = this.data.services.findIndex(s => s.id === id);
    if (index === -1) return { success: false, message: 'Service not found' };
    this.data.services[index] = { ...this.data.services[index], ...serviceData };
    this.saveToStorage('services', this.data.services);
    return { success: true, data: this.data.services[index] };
  }

  async deleteService(id) {
    await delay(300);
    const index = this.data.services.findIndex(s => s.id === id);
    if (index === -1) return { success: false, message: 'Service not found' };
    this.data.services.splice(index, 1);
    this.saveToStorage('services', this.data.services);
    return { success: true };
  }

  // ==================== BOOKINGS ====================
  
  async getBookings() {
    await delay(300);
    return { success: true, data: this.data.bookings };
  }

  // ==================== ENQUIRIES ====================
  
  async getEnquiries() {
    await delay(300);
    return { success: true, data: this.data.enquiries };
  }

  // ==================== COUPONS ====================
  
  async getCoupons() {
    await delay(300);
    return { success: true, data: this.data.coupons };
  }

  // ==================== ERROR CODES ====================
  
  async getErrorCodes() {
    await delay(300);
    return { success: true, data: this.data.errorCodes };
  }

  // ==================== BANNERS ====================
  
  async getBanners() {
    await delay(300);
    return { success: true, data: this.data.banners };
  }

  async uploadBanner(bannerData) {
    await delay(300);
    const newBanner = {
      id: `banner_${Date.now()}`,
      ...bannerData,
      uploadedAt: new Date().toISOString(),
    };
    this.data.banners.unshift(newBanner);
    this.saveToStorage('banners', this.data.banners);
    return { success: true, data: newBanner };
  }

  async deleteBanner(id) {
    await delay(300);
    const index = this.data.banners.findIndex(b => b.id === id);
    if (index === -1) return { success: false, message: 'Banner not found' };
    this.data.banners.splice(index, 1);
    this.saveToStorage('banners', this.data.banners);
    return { success: true };
  }

  // ==================== REAL BACKEND FALLBACK ====================
  
  // If you want to switch to real backend later, use these methods
  async realBackendLogin(credentials) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  }
  
  async realBackendVerifyToken() {
    const token = localStorage.getItem('authToken');
    
    if (!token) {
      return { success: false };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  }
}

export const api = new MockAPI();