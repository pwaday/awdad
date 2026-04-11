// Mock users for the admin panel and impersonation. In a real app these
// would come from a backend; for the prototype they're hardcoded.

import type { AuthUser } from '../store/useAuthStore';

export interface UserPotSnapshot {
  potName: string;
  plantName: string;
  plantType: string;
  moisture: number;
  pH: number;
  waterQuality: number;
  waterLevel: number;
  bacteriaDetected: boolean;
  isConnected: boolean;
  connectionType: 'wifi' | 'bluetooth';
  lastWateredHoursAgo: number | null;
}

export interface MockUser extends AuthUser {
  avatarColor: string; // tailwind bg class
  joinedDaysAgo: number;
  lastActiveMinutesAgo: number;
  status: 'active' | 'idle' | 'offline';
  pot: UserPotSnapshot;
}

export const mockUsers: MockUser[] = [
  {
    id: 'usr-001',
    email: 'jane.doe@example.com',
    name: 'Jane Doe',
    role: 'user',
    avatarColor: 'bg-emerald-500',
    joinedDaysAgo: 42,
    lastActiveMinutesAgo: 3,
    status: 'active',
    pot: {
      potName: 'Jane\u2019s Living Room',
      plantName: 'Bella',
      plantType: 'fern',
      moisture: 68,
      pH: 6.7,
      waterQuality: 88,
      waterLevel: 74,
      bacteriaDetected: false,
      isConnected: true,
      connectionType: 'wifi',
      lastWateredHoursAgo: 6,
    },
  },
  {
    id: 'usr-002',
    email: 'marcus.lee@example.com',
    name: 'Marcus Lee',
    role: 'user',
    avatarColor: 'bg-sky-500',
    joinedDaysAgo: 18,
    lastActiveMinutesAgo: 12,
    status: 'active',
    pot: {
      potName: 'Office Monstera',
      plantName: 'Monty',
      plantType: 'monstera',
      moisture: 32,
      pH: 6.4,
      waterQuality: 71,
      waterLevel: 22,
      bacteriaDetected: false,
      isConnected: true,
      connectionType: 'bluetooth',
      lastWateredHoursAgo: 56,
    },
  },
  {
    id: 'usr-003',
    email: 'sara.kim@example.com',
    name: 'Sara Kim',
    role: 'user',
    avatarColor: 'bg-purple-500',
    joinedDaysAgo: 91,
    lastActiveMinutesAgo: 47,
    status: 'idle',
    pot: {
      potName: 'Kitchen Basil',
      plantName: 'Pesto',
      plantType: 'basil',
      moisture: 55,
      pH: 6.9,
      waterQuality: 92,
      waterLevel: 61,
      bacteriaDetected: false,
      isConnected: true,
      connectionType: 'wifi',
      lastWateredHoursAgo: 14,
    },
  },
  {
    id: 'usr-004',
    email: 'david.osei@example.com',
    name: 'David Osei',
    role: 'user',
    avatarColor: 'bg-amber-500',
    joinedDaysAgo: 7,
    lastActiveMinutesAgo: 1,
    status: 'active',
    pot: {
      potName: 'Bedroom Cactus',
      plantName: 'Spike',
      plantType: 'cactus',
      moisture: 24,
      pH: 7.1,
      waterQuality: 84,
      waterLevel: 45,
      bacteriaDetected: false,
      isConnected: true,
      connectionType: 'wifi',
      lastWateredHoursAgo: 168,
    },
  },
  {
    id: 'usr-005',
    email: 'lena.rivera@example.com',
    name: 'Lena Rivera',
    role: 'user',
    avatarColor: 'bg-rose-500',
    joinedDaysAgo: 134,
    lastActiveMinutesAgo: 220,
    status: 'idle',
    pot: {
      potName: 'Hallway Pothos',
      plantName: 'Trailing Tom',
      plantType: 'pothos',
      moisture: 48,
      pH: 5.9,
      waterQuality: 58,
      waterLevel: 12,
      bacteriaDetected: true,
      isConnected: true,
      connectionType: 'wifi',
      lastWateredHoursAgo: 22,
    },
  },
  {
    id: 'usr-006',
    email: 'tom.nakamura@example.com',
    name: 'Tom Nakamura',
    role: 'user',
    avatarColor: 'bg-indigo-500',
    joinedDaysAgo: 60,
    lastActiveMinutesAgo: 1440,
    status: 'offline',
    pot: {
      potName: 'Studio Snake Plant',
      plantName: 'Slither',
      plantType: 'snake-plant',
      moisture: 41,
      pH: 6.6,
      waterQuality: 79,
      waterLevel: 38,
      bacteriaDetected: false,
      isConnected: false,
      connectionType: 'wifi',
      lastWateredHoursAgo: 96,
    },
  },
  {
    id: 'usr-007',
    email: 'ava.chen@example.com',
    name: 'Ava Chen',
    role: 'user',
    avatarColor: 'bg-teal-500',
    joinedDaysAgo: 25,
    lastActiveMinutesAgo: 5,
    status: 'active',
    pot: {
      potName: 'Greenhouse Orchid',
      plantName: 'Iris',
      plantType: 'orchid',
      moisture: 62,
      pH: 6.2,
      waterQuality: 95,
      waterLevel: 80,
      bacteriaDetected: false,
      isConnected: true,
      connectionType: 'wifi',
      lastWateredHoursAgo: 9,
    },
  },
  {
    id: 'usr-008',
    email: 'noah.brown@example.com',
    name: 'Noah Brown',
    role: 'user',
    avatarColor: 'bg-orange-500',
    joinedDaysAgo: 12,
    lastActiveMinutesAgo: 28,
    status: 'idle',
    pot: {
      potName: 'Patio Succulent',
      plantName: 'Echo',
      plantType: 'succulent',
      moisture: 36,
      pH: 6.8,
      waterQuality: 86,
      waterLevel: 52,
      bacteriaDetected: false,
      isConnected: true,
      connectionType: 'bluetooth',
      lastWateredHoursAgo: 72,
    },
  },
];

export function getMockUserById(id: string): MockUser | undefined {
  return mockUsers.find((u) => u.id === id);
}

export function getUserAvatarInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
