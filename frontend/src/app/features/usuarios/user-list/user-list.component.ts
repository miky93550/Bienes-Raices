import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../core/services/user.service';
import { RoleService } from '../../../core/services/role.service';
import { User, Role } from '../../../core/models/user.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-list.component.html',
})
export class UserListComponent implements OnInit {
  public users: User[] = [];

  // <-- ¡CORRECCIÓN 1: El tipo debe ser Role[]!
  public allRoles: Role[] = [];

  public selectedUser: User | null = null;
  public userRolesMap: { [key: string]: boolean } = {};
  public isLoading = true;

  constructor(
    private userService: UserService,
    private roleService: RoleService
  ) {}

  ngOnInit(): void {
    this.loadInitialData();
  }

  loadInitialData(): void {
    this.isLoading = true;
    Promise.all([
      this.userService.getUsers().toPromise(),
      this.roleService.getRoles().toPromise(),
    ]).then(([usersResponse, rolesResponse]) => {

      this.users = usersResponse?.data || [];
      // Esta línea ahora funciona porque 'rolesResponse' (Role[])
      // coincide con 'allRoles' (Role[])
      this.allRoles = rolesResponse || [];

      this.isLoading = false;
    }).catch(err => {
      this.isLoading = false;
      Swal.fire('Error', 'No se pudieron cargar los datos iniciales.', 'error');
      console.error(err);
    });
  }

  openRoleModal(user: User): void {
    this.selectedUser = { ...user };
    this.userRolesMap = {};

    // <-- ¡CORRECCIÓN 2: Usar 'role.name' como clave!
    // Iteramos el array de objetos Role
    this.allRoles.forEach(role => (this.userRolesMap[role.name] = false));

    // Marcamos los roles que el usuario ya tiene
    this.selectedUser.roles.forEach((role: Role) => (this.userRolesMap[role.name] = true));
  }

  saveRoles(): void {
    if (!this.selectedUser) return;

    // Filtra solo los NOMBRES de roles (strings) que están marcados
    const selectedRoles = Object.keys(this.userRolesMap)
                                  .filter(roleName => this.userRolesMap[roleName]);

    Swal.fire({ title: 'Guardando...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });

    // <-- ¡CORRECCIÓN 3: Convertir el ID a string!
    this.userService.assignRoles(this.selectedUser.id.toString(), selectedRoles).subscribe({
      next: () => {
        Swal.fire('¡Éxito!', 'Los roles han sido actualizados.', 'success');
        this.loadInitialData();
        this.selectedUser = null;
      },
      error: (err: any) => {
        Swal.fire('Error', 'No se pudo actualizar los roles.', 'error');
        console.error(err);
      }
    });
  }
}
