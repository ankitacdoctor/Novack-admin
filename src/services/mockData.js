// // Generate initial mock data
// export const generateMockData = () => {
//     return {
//       users: Array.from({ length: 50 }, (_, i) => ({
//         id: `user_${i + 1}`,
//         name: `User ${i + 1}`,
//         email: `user${i + 1}@example.com`,
//         phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
//         role: i === 0 ? 'admin' : 'user',
//         status: Math.random() > 0.2 ? 'active' : 'inactive',
//         createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
//         bookings: Math.floor(Math.random() * 20),
//       })),
      
//       technicians: Array.from({ length: 15 }, (_, i) => ({
//         id: `tech_${i + 1}`,
//         name: `Technician ${i + 1}`,
//         email: `tech${i + 1}@novac.com`,
//         phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
//         specialization: ['AC Repair', 'Refrigerator', 'Washing Machine', 'RO Service', 'TV Repair'][i % 5],
//         experience: Math.floor(Math.random() * 10) + 1,
//         rating: (Math.random() * 2 + 3).toFixed(1),
//         status: Math.random() > 0.1 ? 'active' : 'inactive',
//         completedJobs: Math.floor(Math.random() * 200),
//         location: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'][i % 5],
//       })),
      
//       services: [
//         {
//           id: 'service_1',
//           name: 'AC Repair',
//           description: 'Complete AC repair and maintenance',
//           category: 'Air Conditioning',
//           price: 999,
//           duration: '2-3 hours',
//           isActive: true,
//           image: '/mock-images/service1.jpg',
//         },
//         {
//           id: 'service_2',
//           name: 'Refrigerator Repair',
//           description: 'Refrigerator gas filling and repair',
//           category: 'Appliances',
//           price: 799,
//           duration: '1-2 hours',
//           isActive: true,
//           image: '/mock-images/service2.jpg',
//         },
//       ],
      
//       bookings: Array.from({ length: 100 }, (_, i) => ({
//         id: `booking_${i + 1}`,
//         userId: `user_${Math.floor(Math.random() * 50) + 1}`,
//         userName: `User ${Math.floor(Math.random() * 50) + 1}`,
//         serviceId: `service_${Math.floor(Math.random() * 5) + 1}`,
//         serviceName: ['AC Repair', 'Refrigerator Repair', 'Washing Machine Service', 'RO Service', 'TV Repair'][Math.floor(Math.random() * 5)],
//         technicianId: `tech_${Math.floor(Math.random() * 15) + 1}`,
//         technicianName: `Technician ${Math.floor(Math.random() * 15) + 1}`,
//         date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
//         timeSlot: ['9-11 AM', '11-1 PM', '1-3 PM', '3-5 PM', '5-7 PM'][i % 5],
//         address: `Address ${i + 1}, City ${i % 10 + 1}`,
//         amount: Math.floor(Math.random() * 2000) + 500,
//         status: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'][Math.floor(Math.random() * 5)],
//         paymentStatus: Math.random() > 0.3 ? 'paid' : 'pending',
//         createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
//       })),
      
//       enquiries: Array.from({ length: 75 }, (_, i) => ({
//         id: `enquiry_${i + 1}`,
//         name: `Enquirer ${i + 1}`,
//         email: `enquiry${i + 1}@example.com`,
//         phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
//         service: ['AC Repair', 'Refrigerator Repair', 'Washing Machine Service', 'RO Service', 'TV Repair'][Math.floor(Math.random() * 5)],
//         message: `Looking for service`,
//         status: ['new', 'in_progress', 'completed', 'closed'][Math.floor(Math.random() * 4)],
//         assignedTo: `Technician ${Math.floor(Math.random() * 15) + 1}`,
//         createdAt: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toISOString(),
//       })),
      
//       coupons: Array.from({ length: 10 }, (_, i) => ({
//         id: `coupon_${i + 1}`,
//         code: `NOVAC${(i + 1) * 100}`,
//         description: `Discount coupon for ${(i + 1) * 10}% off`,
//         discountType: i % 2 === 0 ? 'percentage' : 'fixed',
//         discountValue: i % 2 === 0 ? (i + 1) * 10 : (i + 1) * 100,
//         minOrder: (i + 1) * 500,
//         validFrom: new Date().toISOString(),
//         validUntil: new Date(Date.now() + (i + 1) * 30 * 24 * 60 * 60 * 1000).toISOString(),
//         usageLimit: (i + 1) * 10,
//         usedCount: Math.floor(Math.random() * (i + 1) * 5),
//         isActive: Math.random() > 0.2,
//       })),
      
//       errorCodes: [
//         { id: 'err_1', code: 'E001', description: 'AC Not Cooling', solution: 'Check gas levels, clean filters' },
//         { id: 'err_2', code: 'E002', description: 'AC Water Leakage', solution: 'Clear drainage pipe, check installation' },
//         { id: 'err_3', code: 'E003', description: 'Refrigerator Not Cooling', solution: 'Check compressor, defrost system' },
//       ],
      
//       banners: [
//         { id: 'banner_1', name: 'Summer Sale', type: 'banner', image: '/mock-images/banner1.jpg', isActive: true },
//         { id: 'banner_2', name: 'AC Service', type: 'poster', image: '/mock-images/service1.jpg', isActive: true },
//       ],
//     };
//   };
  
//   export const initialData = generateMockData();


// Generate initial mock data
export const generateMockData = () => {
  return {
    // ==================== ADMINS ====================
    admins: [
      {
        id: 'admin_1',
        name: 'Admin User',
        mobile: '9876543210', // ✅ Mobile number for login
        email: 'admin@novac.com',
        password: 'admin123', // In real app, this would be hashed
        role: 'admin',
        createdAt: '2024-01-01T00:00:00.000Z',
        status: 'active',
        avatar: '/mock-images/admin-avatar.jpg'
      },
      {
        id: 'admin_2',
        name: 'Super Admin',
        mobile: '9876543211',
        email: 'superadmin@novac.com',
        password: 'admin123',
        role: 'super_admin',
        createdAt: '2024-01-02T00:00:00.000Z',
        status: 'active'
      }
    ],
    
    // ==================== USERS ====================
    users: Array.from({ length: 50 }, (_, i) => ({
      id: `user_${i + 1}`,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      phone: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      mobile: `${Math.floor(Math.random() * 9000000000) + 1000000000}`, // ✅ Mobile field for consistency
      role: i === 0 ? 'admin' : 'user',
      status: Math.random() > 0.2 ? 'active' : 'inactive',
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toISOString(),
      bookings: Math.floor(Math.random() * 20),
      totalSpent: Math.floor(Math.random() * 20000) + 1000,
      city: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune'][i % 7],
      address: `Address ${i + 1}, ${['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'][i % 5]}`,
      profileImage: `https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${(i % 50) + 1}.jpg`,
      isVerified: Math.random() > 0.3,
      lastLogin: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
    })),
    
    // ==================== TECHNICIANS ====================
    technicians: Array.from({ length: 15 }, (_, i) => ({
      id: `tech_${i + 1}`,
      name: `Technician ${i + 1}`,
      email: `tech${i + 1}@novac.com`,
      phone: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      mobile: `${Math.floor(Math.random() * 9000000000) + 1000000000}`, // ✅ Mobile field
      specialization: ['AC Repair', 'Refrigerator', 'Washing Machine', 'RO Service', 'TV Repair'][i % 5],
      experience: Math.floor(Math.random() * 10) + 1,
      rating: (Math.random() * 2 + 3).toFixed(1),
      totalRatings: Math.floor(Math.random() * 100) + 10,
      status: Math.random() > 0.1 ? 'active' : 'inactive',
      completedJobs: Math.floor(Math.random() * 200),
      pendingJobs: Math.floor(Math.random() * 10),
      location: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'][i % 5],
      city: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'][i % 5],
      pincode: `${Math.floor(Math.random() * 900000) + 100000}`,
      aadharNumber: `${Math.floor(Math.random() * 900000000000) + 100000000000}`,
      panNumber: `ABCDE${Math.floor(Math.random() * 9000) + 1000}F`,
      joinedDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
      profileImage: `https://randomuser.me/api/portraits/men/${(i % 50) + 1}.jpg`,
      isVerified: Math.random() > 0.2,
      averageRating: (Math.random() * 2 + 3).toFixed(1),
      serviceAreas: [
        `${['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'][i % 5]}`,
        'Neighbouring Areas'
      ],
      languages: ['Hindi', 'English', 'Local Language'],
      available: Math.random() > 0.3,
      hourlyRate: Math.floor(Math.random() * 300) + 200,
      vehicle: ['Bike', 'Scooter', 'Car'][i % 3],
      tools: ['Basic Tool Kit', 'Specialized Tools', 'Testing Equipment']
    })),
    
    // ==================== SERVICES ====================
    services: [
      {
        id: 'service_1',
        name: 'AC Repair',
        description: 'Complete AC repair and maintenance including gas refilling, cleaning, and servicing',
        category: 'Air Conditioning',
        price: 999,
        duration: '2-3 hours',
        isActive: true,
        image: '/mock-images/service1.jpg',
        rating: 4.5,
        totalBookings: 234,
        features: [
          'Gas Refilling',
          'Coil Cleaning',
          'Filter Replacement',
          'Electrical Checkup'
        ],
        warranty: '30 days service warranty',
        popular: true
      },
      {
        id: 'service_2',
        name: 'Refrigerator Repair',
        description: 'Refrigerator gas filling, compressor repair and complete maintenance',
        category: 'Appliances',
        price: 799,
        duration: '1-2 hours',
        isActive: true,
        image: '/mock-images/service2.jpg',
        rating: 4.3,
        totalBookings: 187,
        features: [
          'Gas Refilling',
          'Compressor Repair',
          'Thermostat Replacement',
          'Defrost System Check'
        ],
        warranty: '45 days service warranty',
        popular: true
      },
      {
        id: 'service_3',
        name: 'Washing Machine Service',
        description: 'Washing machine repair, motor servicing and complete maintenance',
        category: 'Appliances',
        price: 699,
        duration: '2-3 hours',
        isActive: true,
        image: '/mock-images/service3.jpg',
        rating: 4.4,
        totalBookings: 156,
        features: [
          'Motor Repair',
          'Drum Cleaning',
          'Water Pump Service',
          'Electronic Board Check'
        ],
        warranty: '30 days service warranty'
      },
      {
        id: 'service_4',
        name: 'RO Service',
        description: 'RO water purifier service, filter replacement and maintenance',
        category: 'Water Purifier',
        price: 599,
        duration: '1-2 hours',
        isActive: true,
        image: '/mock-images/service4.jpg',
        rating: 4.6,
        totalBookings: 198,
        features: [
          'Filter Replacement',
          'UV Lamp Change',
          'Membrane Cleaning',
          'Tank Sanitization'
        ],
        warranty: '60 days service warranty',
        popular: true
      },
      {
        id: 'service_5',
        name: 'TV Repair',
        description: 'LED/LCD TV repair, panel replacement and electronic servicing',
        category: 'Electronics',
        price: 899,
        duration: '2-4 hours',
        isActive: true,
        image: '/mock-images/service5.jpg',
        rating: 4.2,
        totalBookings: 123,
        features: [
          'Panel Repair',
          'Power Supply Service',
          'Backlight Replacement',
          'Board Level Repair'
        ],
        warranty: '90 days service warranty'
      }
    ],
    
    // ==================== BOOKINGS ====================
    bookings: Array.from({ length: 100 }, (_, i) => ({
      id: `booking_${i + 1}`,
      bookingId: `NOV${String(i + 1).padStart(5, '0')}`,
      userId: `user_${Math.floor(Math.random() * 50) + 1}`,
      userName: `User ${Math.floor(Math.random() * 50) + 1}`,
      userMobile: `${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      serviceId: `service_${Math.floor(Math.random() * 5) + 1}`,
      serviceName: ['AC Repair', 'Refrigerator Repair', 'Washing Machine Service', 'RO Service', 'TV Repair'][Math.floor(Math.random() * 5)],
      technicianId: `tech_${Math.floor(Math.random() * 15) + 1}`,
      technicianName: `Technician ${Math.floor(Math.random() * 15) + 1}`,
      date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      scheduledDate: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      timeSlot: ['9-11 AM', '11-1 PM', '1-3 PM', '3-5 PM', '5-7 PM'][i % 5],
      address: `House No. ${i + 1}, ${['Sector', 'Street', 'Road', 'Lane'][i % 4]} ${Math.floor(Math.random() * 100) + 1}, ${['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'][i % 5]}`,
      city: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'][i % 5],
      pincode: `${Math.floor(Math.random() * 900000) + 100000}`,
      amount: Math.floor(Math.random() * 2000) + 500,
      gstAmount: Math.floor(Math.random() * 200) + 50,
      totalAmount: Math.floor(Math.random() * 2200) + 550,
      status: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'][Math.floor(Math.random() * 5)],
      paymentStatus: Math.random() > 0.3 ? 'paid' : 'pending',
      paymentMethod: ['credit_card', 'debit_card', 'upi', 'cash'][Math.floor(Math.random() * 4)],
      transactionId: Math.random() > 0.5 ? `TXN${Math.floor(Math.random() * 1000000)}` : null,
      problemDescription: `Issue with ${['cooling', 'heating', 'display', 'sound', 'water flow'][Math.floor(Math.random() * 5)]}`,
      priority: Math.random() > 0.7 ? 'high' : 'normal',
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      completedAt: Math.random() > 0.6 ? new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000).toISOString() : null,
      feedback: Math.random() > 0.5 ? 'Good service' : null,
      rating: Math.random() > 0.5 ? Math.floor(Math.random() * 3) + 3 : null,
      cancellationReason: Math.random() > 0.8 ? 'Customer cancelled' : null
    })),
    
    // ==================== ENQUIRIES ====================
    enquiries: Array.from({ length: 75 }, (_, i) => ({
      id: `enquiry_${i + 1}`,
      enquiryId: `ENQ${String(i + 1).padStart(4, '0')}`,
      name: `Enquirer ${i + 1}`,
      email: `enquiry${i + 1}@example.com`,
      phone: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      mobile: `${Math.floor(Math.random() * 9000000000) + 1000000000}`, // ✅ Mobile field
      service: ['AC Repair', 'Refrigerator Repair', 'Washing Machine Service', 'RO Service', 'TV Repair'][Math.floor(Math.random() * 5)],
      message: `Looking for ${['urgent', 'regular', 'premium'][Math.floor(Math.random() * 3)]} service for my ${['AC', 'Refrigerator', 'Washing Machine', 'RO', 'TV'][Math.floor(Math.random() * 5)]}. ${['Not working properly', 'Making noise', 'Water leakage', 'Display issue', 'Cooling problem'][Math.floor(Math.random() * 5)]}.`,
      status: ['new', 'in_progress', 'completed', 'closed'][Math.floor(Math.random() * 4)],
      assignedTo: Math.random() > 0.4 ? `Technician ${Math.floor(Math.random() * 15) + 1}` : null,
      assignedToId: Math.random() > 0.4 ? `tech_${Math.floor(Math.random() * 15) + 1}` : null,
      source: ['website', 'app', 'phone_call', 'whatsapp'][Math.floor(Math.random() * 4)],
      city: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'][i % 5],
      priority: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
      followupDate: Math.random() > 0.5 ? new Date(Date.now() + Math.random() * 3 * 24 * 60 * 60 * 1000).toISOString() : null,
      notes: Math.random() > 0.5 ? 'Customer requested callback in evening' : null,
      createdAt: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000).toISOString(),
      convertedToBooking: Math.random() > 0.7,
      bookingId: Math.random() > 0.7 ? `booking_${Math.floor(Math.random() * 100) + 1}` : null
    })),
    
    // ==================== COUPONS ====================
    coupons: Array.from({ length: 10 }, (_, i) => ({
      id: `coupon_${i + 1}`,
      code: `NOVAC${(i + 1) * 100}`,
      name: `Summer Discount ${i + 1}`,
      description: `Get ${(i + 1) * 10}% off on all ${['AC', 'Refrigerator', 'Washing Machine', 'RO', 'TV'][i % 5]} services`,
      discountType: i % 2 === 0 ? 'percentage' : 'fixed',
      discountValue: i % 2 === 0 ? (i + 1) * 10 : (i + 1) * 100,
      minOrder: (i + 1) * 500,
      maxDiscount: i % 2 === 0 ? (i + 1) * 200 : null,
      validFrom: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toISOString(),
      validUntil: new Date(Date.now() + (i + 1) * 30 * 24 * 60 * 60 * 1000).toISOString(),
      usageLimit: (i + 1) * 10,
      usedCount: Math.floor(Math.random() * (i + 1) * 5),
      isActive: Math.random() > 0.2,
      applicableServices: ['service_1', 'service_2', 'service_3', 'service_4', 'service_5'].slice(0, i % 5 + 1),
      applicableCities: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'].slice(0, i % 5 + 1),
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdBy: 'admin_1'
    })),
    
    // ==================== ERROR CODES ====================
    errorCodes: [
      { 
        id: 'err_1', 
        code: 'E001', 
        title: 'AC Not Cooling',
        description: 'Air conditioner not cooling properly or not cooling at all',
        solution: '1. Check gas levels\n2. Clean filters\n3. Check compressor\n4. Verify thermostat settings',
        severity: 'high',
        category: 'Air Conditioning',
        common: true,
        createdAt: '2024-01-01T00:00:00.000Z'
      },
      { 
        id: 'err_2', 
        code: 'E002', 
        title: 'AC Water Leakage',
        description: 'Water dripping from AC indoor unit',
        solution: '1. Clear drainage pipe\n2. Check installation level\n3. Clean evaporator coil\n4. Check drain pan',
        severity: 'medium',
        category: 'Air Conditioning',
        common: true,
        createdAt: '2024-01-02T00:00:00.000Z'
      },
      { 
        id: 'err_3', 
        code: 'E003', 
        title: 'Refrigerator Not Cooling',
        description: 'Refrigerator not cooling or not maintaining temperature',
        solution: '1. Check compressor\n2. Defrost system\n3. Check door seal\n4. Verify thermostat',
        severity: 'high',
        category: 'Appliances',
        common: true,
        createdAt: '2024-01-03T00:00:00.000Z'
      },
      { 
        id: 'err_4', 
        code: 'E004', 
        title: 'Washing Machine Not Draining',
        description: 'Water not draining from washing machine',
        solution: '1. Check drain hose\n2. Clean filter\n3. Check pump\n4. Verify drain settings',
        severity: 'medium',
        category: 'Appliances',
        common: true,
        createdAt: '2024-01-04T00:00:00.000Z'
      },
      { 
        id: 'err_5', 
        code: 'E005', 
        title: 'RO No Water Flow',
        description: 'RO water purifier not producing water',
        solution: '1. Check water supply\n2. Replace filters\n3. Check membrane\n4. Verify storage tank',
        severity: 'medium',
        category: 'Water Purifier',
        common: true,
        createdAt: '2024-01-05T00:00:00.000Z'
      }
    ],
    
    // ==================== BANNERS ====================
    banners: [
      { 
        id: 'banner_1', 
        name: 'Summer Sale', 
        type: 'banner', 
        image: '/mock-images/banner1.jpg', 
        isActive: true,
        position: 'home_top',
        link: '/services?category=ac',
        startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        priority: 1,
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
      },
      { 
        id: 'banner_2', 
        name: 'AC Service', 
        type: 'poster', 
        image: '/mock-images/service1.jpg', 
        isActive: true,
        position: 'service_page',
        link: '/services/service_1',
        startDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
        priority: 2,
        createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
      },
      { 
        id: 'banner_3', 
        name: 'Refrigerator Repair', 
        type: 'banner', 
        image: '/mock-images/service2.jpg', 
        isActive: true,
        position: 'home_middle',
        link: '/services/service_2',
        startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        priority: 3,
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
      }
    ],
  };
};

export const initialData = generateMockData();