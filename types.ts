import React from 'react';

export type RoomStatus = 'clean' | 'dirty' | 'occupied' | 'maintenance';
export type BookingStatus = 'active' | 'upcoming' | 'completed' | 'cancelled';
export type EmployeeStatus = 'active' | 'on_leave' | 'terminated';

export interface Room {
  id: number;
  name: string;
  type: string;
  status: RoomStatus;
  price: number;
  guest: string | null;
  checkOut: string | null;
}

export interface Booking {
  id: number;
  guestName: string;
  room: string;
  checkIn: string;
  checkOut: string;
  status: BookingStatus;
  source: string;
  avatar: string;
  specialReq: string;
}

export interface Employee {
  id: number;
  name: string;
  role: string;
  email: string;
  phone: string;
  status: EmployeeStatus;
  avatar: string;
  joinDate: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  occupancy: number;
}

export interface SidebarItem {
  id: string;
  path: string;
  icon: React.ElementType;
  label: string;
  badge?: number;
}