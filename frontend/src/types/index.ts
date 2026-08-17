export interface User {
  id: number;
  username: string;
  email: string;
  role: 'ROLE_USER' | 'ROLE_ADMIN';
  avatar: string;
  level: number;
  xp: number;
  coins: number;
  totalScore?: number;
  missionsCompleted?: number;
  achievementsUnlocked?: number;
  status: 'ACTIVE' | 'DISABLED';
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  id: number;
  username: string;
  email: string;
  role: 'ROLE_USER' | 'ROLE_ADMIN';
  avatar: string;
  level: number;
  xp: number;
  coins: number;
}

export interface Mission {
  id: number;
  gameId: number;
  title: string;
  description: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD' | 'EXTREME';
  xpReward: number;
  coinReward: number;
  status: string;
  userProgress?: number;
  completed?: boolean;
  userHighScore?: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: number;
  username: string;
  avatar: string;
  level: number;
  score: number;
  missionsCompleted: number;
  xp: number;
}

export interface Review {
  id: number;
  userId: number;
  username: string;
  avatar: string;
  gameId: number;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  unlockedAt?: string;
}

export interface NotificationItem {
  id: number;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface AdminDashboardData {
  totalUsers: number;
  activeUsers: number;
  totalMissions: number;
  completedMissions: number;
  totalReviews: number;
  totalScores: number;
  recentUsers: User[];
}

export interface GameSettings {
  musicVolume: number;
  sfxVolume: number;
  sensitivity: number;
  graphicsQuality: 'LOW' | 'MEDIUM' | 'HIGH' | 'ULTRA';
}
