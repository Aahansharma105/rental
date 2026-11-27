'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, Property, VisitRequest, Booking, NotificationItem, 
  VerificationRequest, UserRole, PropertyStatus, VisitStatus, BookingStatus 
} from '@/types';
import { 
  INITIAL_USERS, INITIAL_PROPERTIES, INITIAL_VISITS, 
  INITIAL_BOOKINGS, INITIAL_NOTIFICATIONS, INITIAL_VERIFICATIONS 
} from '@/data/mockData';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  users: User[];
  switchUserRole: (role: UserRole) => void;
  loginDemoUser: (email: string) => void;
  logout: () => void;

  properties: Property[];
  addProperty: (newProp: Omit<Property, 'id' | 'createdAt' | 'viewsCount' | 'rating' | 'reviewsCount'>) => Property;
  updateProperty: (id: string, updatedFields: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  togglePropertyStatus: (id: string) => void;
  incrementViews: (id: string) => void;

  wishlist: string[]; // Property IDs
  toggleWishlist: (propertyId: string) => void;

  visitRequests: VisitRequest[];
  createVisitRequest: (propertyId: string, visitDate: string, visitTime: string, notes?: string) => void;
  updateVisitStatus: (visitId: string, status: VisitStatus) => void;

  bookings: Booking[];
  createBooking: (propertyId: string, moveInDate: string) => void;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;

  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;

  verifications: VerificationRequest[];
  submitVerification: (aadhaarNo: string, panNo: string, documentUrl?: string) => void;
  updateVerificationStatus: (id: string, status: 'Verified' | 'Rejected') => void;
  
  // Search & Filter State
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'rental_platform_state_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(INITIAL_USERS[0]); // Default Renter
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [wishlist, setWishlist] = useState<string[]>(['prop-1', 'prop-3']);
  const [visitRequests, setVisitRequests] = useState<VisitRequest[]>(INITIAL_VISITS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [verifications, setVerifications] = useState<VerificationRequest[]>(INITIAL_VERIFICATIONS);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedType, setSelectedType] = useState('');

  // Load from local storage on mount
  useEffect(() => {
    try {
      const savedState = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedState) {
        const parsed = JSON.parse(savedState);
        if (parsed.currentUser) setCurrentUser(parsed.currentUser);
        if (parsed.users) setUsers(parsed.users);
        if (parsed.properties) setProperties(parsed.properties);
        if (parsed.wishlist) setWishlist(parsed.wishlist);
        if (parsed.visitRequests) setVisitRequests(parsed.visitRequests);
        if (parsed.bookings) setBookings(parsed.bookings);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.verifications) setVerifications(parsed.verifications);
      }
    } catch (e) {
      console.error('Failed to load local storage state:', e);
    }
  }, []);

  // Save to local storage on changes
  useEffect(() => {
    try {
      const stateToSave = {
        currentUser,
        users,
        properties,
        wishlist,
        visitRequests,
        bookings,
        notifications,
        verifications,
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.error('Failed to save to local storage:', e);
    }
  }, [currentUser, users, properties, wishlist, visitRequests, bookings, notifications, verifications]);

  // Auth actions
  const switchUserRole = (role: UserRole) => {
    const targetUser = users.find(u => u.role === role) || {
      id: `user-${role.toLowerCase()}-${Date.now()}`,
      name: `${role.charAt(0) + role.slice(1).toLowerCase()} User`,
      email: `${role.toLowerCase()}@demo.com`,
      phone: '+91 99887 76655',
      role: role,
      verificationStatus: role === 'OWNER' ? 'Pending' : 'Verified',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300',
      createdAt: new Date().toISOString().split('T')[0],
    };

    if (!users.some(u => u.id === targetUser.id)) {
      setUsers(prev => [...prev, targetUser]);
    }
    setCurrentUser(targetUser);
  };

  const loginDemoUser = (email: string) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: email.split('@')[0],
        email: email,
        phone: '+91 90000 00000',
        role: 'RENTER',
        verificationStatus: 'Verified',
        createdAt: new Date().toISOString().split('T')[0],
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  // Property actions
  const addProperty = (newPropData: Omit<Property, 'id' | 'createdAt' | 'viewsCount' | 'rating' | 'reviewsCount'>): Property => {
    const newId = `prop-${Date.now()}`;
    const newProperty: Property = {
      ...newPropData,
      id: newId,
      viewsCount: 1,
      createdAt: new Date().toISOString().split('T')[0],
      rating: 5.0,
      reviewsCount: 0,
    };
    setProperties(prev => [newProperty, ...prev]);

    // Notify owner
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      userId: newProperty.ownerId,
      title: 'Property Listed Successfully',
      message: `Your property "${newProperty.title}" is now live and searchable!`,
      type: 'PROPERTY',
      read: false,
      createdAt: new Date().toLocaleString(),
    };
    setNotifications(prev => [newNotif, ...prev]);

    return newProperty;
  };

  const updateProperty = (id: string, updatedFields: Partial<Property>) => {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields } : p));
  };

  const deleteProperty = (id: string) => {
    setProperties(prev => prev.filter(p => p.id !== id));
  };

  const togglePropertyStatus = (id: string) => {
    setProperties(prev => prev.map(p => {
      if (p.id === id) {
        const nextStatus: PropertyStatus = p.status === 'Available' ? 'Rented' : 'Available';
        return { ...p, status: nextStatus };
      }
      return p;
    }));
  };

  const incrementViews = (id: string) => {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, viewsCount: p.viewsCount + 1 } : p));
  };

  // Wishlist actions
  const toggleWishlist = (propertyId: string) => {
    setWishlist(prev => 
      prev.includes(propertyId) ? prev.filter(id => id !== propertyId) : [...prev, propertyId]
    );
  };

  // Visit Requests
  const createVisitRequest = (propertyId: string, visitDate: string, visitTime: string, notes?: string) => {
    if (!currentUser) return;
    const targetProp = properties.find(p => p.id === propertyId);
    if (!targetProp) return;

    const newVisit: VisitRequest = {
      id: `visit-${Date.now()}`,
      propertyId,
      propertyTitle: targetProp.title,
      propertyImage: targetProp.images[0] || '',
      location: `${targetProp.location}, ${targetProp.city}`,
      renterId: currentUser.id,
      renterName: currentUser.name,
      renterPhone: currentUser.phone,
      renterEmail: currentUser.email,
      ownerId: targetProp.ownerId,
      visitDate,
      visitTime,
      status: 'Pending',
      notes,
      createdAt: new Date().toISOString().split('T')[0],
    };

    setVisitRequests(prev => [newVisit, ...prev]);

    // Send notification to Owner
    const ownerNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      userId: targetProp.ownerId,
      title: 'New Visit Request',
      message: `${currentUser.name} requested a visit for "${targetProp.title}" on ${visitDate} at ${visitTime}.`,
      type: 'VISIT',
      read: false,
      createdAt: new Date().toLocaleString(),
    };

    // Send notification to Renter
    const renterNotif: NotificationItem = {
      id: `notif-${Date.now() + 1}`,
      userId: currentUser.id,
      title: 'Visit Request Submitted',
      message: `Your visit request for "${targetProp.title}" on ${visitDate} has been sent to the owner.`,
      type: 'VISIT',
      read: false,
      createdAt: new Date().toLocaleString(),
    };

    setNotifications(prev => [ownerNotif, renterNotif, ...prev]);
  };

  const updateVisitStatus = (visitId: string, status: VisitStatus) => {
    setVisitRequests(prev => prev.map(v => {
      if (v.id === visitId) {
        const updated = { ...v, status };
        // Notify renter
        const notif: NotificationItem = {
          id: `notif-${Date.now()}`,
          userId: v.renterId,
          title: `Visit Request ${status}`,
          message: `Your visit request for "${v.propertyTitle}" on ${v.visitDate} is now ${status}.`,
          type: 'VISIT',
          read: false,
          createdAt: new Date().toLocaleString(),
        };
        setNotifications(n => [notif, ...n]);
        return updated;
      }
      return v;
    }));
  };

  // Bookings
  const createBooking = (propertyId: string, moveInDate: string) => {
    if (!currentUser) return;
    const targetProp = properties.find(p => p.id === propertyId);
    if (!targetProp) return;

    const newBooking: Booking = {
      id: `book-${Date.now()}`,
      propertyId,
      propertyTitle: targetProp.title,
      propertyImage: targetProp.images[0] || '',
      location: `${targetProp.location}, ${targetProp.city}`,
      rentPrice: targetProp.rentPrice,
      securityDeposit: targetProp.securityDeposit,
      renterId: currentUser.id,
      renterName: currentUser.name,
      renterPhone: currentUser.phone,
      renterEmail: currentUser.email,
      ownerId: targetProp.ownerId,
      moveInDate,
      totalPaid: targetProp.rentPrice,
      status: 'Pending',
      createdAt: new Date().toISOString().split('T')[0],
    };

    setBookings(prev => [newBooking, ...prev]);

    // Send notifications
    const ownerNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      userId: targetProp.ownerId,
      title: 'New Booking Request',
      message: `${currentUser.name} submitted a booking request for "${targetProp.title}".`,
      type: 'BOOKING',
      read: false,
      createdAt: new Date().toLocaleString(),
    };

    const renterNotif: NotificationItem = {
      id: `notif-${Date.now() + 1}`,
      userId: currentUser.id,
      title: 'Booking Request Sent',
      message: `Your booking request for "${targetProp.title}" is pending owner confirmation.`,
      type: 'BOOKING',
      read: false,
      createdAt: new Date().toLocaleString(),
    };

    setNotifications(prev => [ownerNotif, renterNotif, ...prev]);
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        const updated = { ...b, status };
        // Notify renter
        const notif: NotificationItem = {
          id: `notif-${Date.now()}`,
          userId: b.renterId,
          title: `Booking ${status}`,
          message: `Your booking request for "${b.propertyTitle}" has been ${status.toLowerCase()}.`,
          type: 'BOOKING',
          read: false,
          createdAt: new Date().toLocaleString(),
        };
        setNotifications(n => [notif, ...n]);

        // If confirmed, update property status to Rented
        if (status === 'Confirmed') {
          updateProperty(b.propertyId, { status: 'Rented' });
        }

        return updated;
      }
      return b;
    }));
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    if (!currentUser) return;
    setNotifications(prev => prev.filter(n => n.userId !== currentUser.id));
  };

  // Verification
  const submitVerification = (aadhaarNo: string, panNo: string, documentUrl?: string) => {
    if (!currentUser) return;

    const newReq: VerificationRequest = {
      id: `ver-${Date.now()}`,
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerEmail: currentUser.email,
      aadhaarNo,
      panNo,
      documentUrl: documentUrl || 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=400',
      status: 'Pending',
      submittedAt: new Date().toISOString().split('T')[0],
    };

    setVerifications(prev => [newReq, ...prev]);

    // Update user status to Pending
    setCurrentUser({ ...currentUser, verificationStatus: 'Pending' });
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, verificationStatus: 'Pending' } : u));
  };

  const updateVerificationStatus = (id: string, status: 'Verified' | 'Rejected') => {
    setVerifications(prev => prev.map(v => {
      if (v.id === id) {
        // Update user status
        setUsers(uList => uList.map(u => {
          if (u.id === v.ownerId) {
            return { ...u, verificationStatus: status };
          }
          return u;
        }));

        if (currentUser && currentUser.id === v.ownerId) {
          setCurrentUser({ ...currentUser, verificationStatus: status });
        }

        // If verified, update all owner properties to verified=true
        if (status === 'Verified') {
          setProperties(pList => pList.map(p => p.ownerId === v.ownerId ? { ...p, verified: true } : p));
        }

        // Send notification
        const notif: NotificationItem = {
          id: `notif-${Date.now()}`,
          userId: v.ownerId,
          title: `Owner Verification ${status}`,
          message: status === 'Verified' 
            ? 'Congratulations! Your identity is verified and your listings now feature the Verified Owner badge.'
            : 'Your verification document was rejected. Please resubmit valid identity details.',
          type: 'VERIFICATION',
          read: false,
          createdAt: new Date().toLocaleString(),
        };
        setNotifications(n => [notif, ...n]);

        return { ...v, status };
      }
      return v;
    }));
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      users,
      switchUserRole,
      loginDemoUser,
      logout,
      properties,
      addProperty,
      updateProperty,
      deleteProperty,
      togglePropertyStatus,
      incrementViews,
      wishlist,
      toggleWishlist,
      visitRequests,
      createVisitRequest,
      updateVisitStatus,
      bookings,
      createBooking,
      updateBookingStatus,
      notifications,
      markNotificationRead,
      clearAllNotifications,
      verifications,
      submitVerification,
      updateVerificationStatus,
      searchQuery,
      setSearchQuery,
      selectedCity,
      setSelectedCity,
      selectedType,
      setSelectedType,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
