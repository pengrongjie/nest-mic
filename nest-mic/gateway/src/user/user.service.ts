import { Injectable, OnModuleInit, Inject } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

interface IUserService {
  createUser(data: any): Observable<any>;
  getUser(data: { id: number }): Observable<any>;
  updateUser(data: any): Observable<any>;
  deleteUser(data: { id: number }): Observable<any>;
  listUsers(data: { page: number; limit: number }): Observable<any>;
}

@Injectable()
export class UserService implements OnModuleInit {
  private userService: IUserService;

  constructor(@Inject('USER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.userService = this.client.getService<IUserService>('UserService');
  }

  createUser(data: any) {
    return this.userService.createUser(data);
  }

  getUser(id: number) {
    return this.userService.getUser({ id });
  }

  updateUser(data: any) {
    return this.userService.updateUser(data);
  }

  deleteUser(id: number) {
    return this.userService.deleteUser({ id });
  }

  listUsers(page: number, limit: number) {
    return this.userService.listUsers({ page, limit });
  }
}
