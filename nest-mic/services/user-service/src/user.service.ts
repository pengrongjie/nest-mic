import { Injectable } from '@nestjs/common';

export interface User {
  id: number;
  username: string;
  email: string;
  phone: string;
  address: string;
  created_at: string;
  updated_at: string;
}

@Injectable()
export class UserService {
  private users: User[] = [];
  private nextId = 1;

  createUser(userData: any): User {
    const user: User = {
      id: this.nextId++,
      username: userData.username,
      email: userData.email,
      phone: userData.phone,
      address: userData.address,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    this.users.push(user);
    return user;
  }

  getUser(id: number): User | null {
    return this.users.find(user => user.id === id) || null;
  }

  updateUser(id: number, userData: any): User | null {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...userData,
      id,
      updated_at: new Date().toISOString(),
    };
    return this.users[userIndex];
  }

  deleteUser(id: number): boolean {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) return false;

    this.users.splice(userIndex, 1);
    return true;
  }

  listUsers(page: number = 1, limit: number = 10): { users: User[]; total: number } {
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedUsers = this.users.slice(startIndex, endIndex);
    
    return {
      users: paginatedUsers,
      total: this.users.length,
    };
  }
}
