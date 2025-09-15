import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UserService } from './user.service';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @GrpcMethod('UserService', 'CreateUser')
  createUser(data: any) {
    try {
      const user = this.userService.createUser(data);
      return {
        success: true,
        message: 'User created successfully',
        data: user,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to create user',
        data: null,
      };
    }
  }

  @GrpcMethod('UserService', 'GetUser')
  getUser(data: { id: number }) {
    try {
      const user = this.userService.getUser(data.id);
      if (!user) {
        return {
          success: false,
          message: 'User not found',
          data: null,
        };
      }
      return {
        success: true,
        message: 'User retrieved successfully',
        data: user,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve user',
        data: null,
      };
    }
  }

  @GrpcMethod('UserService', 'UpdateUser')
  updateUser(data: any) {
    try {
      const { id, ...updateData } = data;
      const user = this.userService.updateUser(id, updateData);
      if (!user) {
        return {
          success: false,
          message: 'User not found',
          data: null,
        };
      }
      return {
        success: true,
        message: 'User updated successfully',
        data: user,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to update user',
        data: null,
      };
    }
  }

  @GrpcMethod('UserService', 'DeleteUser')
  deleteUser(data: { id: number }) {
    try {
      const deleted = this.userService.deleteUser(data.id);
      return {
        success: deleted,
        message: deleted ? 'User deleted successfully' : 'User not found',
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to delete user',
      };
    }
  }

  @GrpcMethod('UserService', 'ListUsers')
  listUsers(data: { page: number; limit: number }) {
    try {
      const { users, total } = this.userService.listUsers(data.page, data.limit);
      return {
        success: true,
        message: 'Users retrieved successfully',
        data: users,
        total,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve users',
        data: [],
        total: 0,
      };
    }
  }
}
