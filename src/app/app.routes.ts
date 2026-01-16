  // src/app/app.routes.ts

  import { Routes } from '@angular/router';

  // ============================================
  // GUARDS
  // ============================================
  import { authGuard } from './core/guards/auth.guard';
  import { roleGuard } from './core/guards/role.guard';

  // ============================================
  // AUTH COMPONENTS
  // ============================================
  import { Login } from './auth/pages/login/login';
  import { RegistrarCliente } from './auth/pages/registrar-cliente/registrar-cliente';
  import { OblivionPassword } from './auth/pages/oblivion-password/oblivion-password';

  import { Admin } from './admin/pages/admin';
  import { DashboardAdmin } from './admin/pages/dashboard-admin/dashboard-admin';


  import { Cajero } from './cajero/pages/cajero';
  import { DashboardCajero } from './cajero/pages/dashboard-cajero/dashboard-cajero';


  import { Cliente } from './cliente/pages/cliente';
  import { HomeCliente } from './cliente/pages/home-cliente/home-cliente';


  export const routes: Routes = [

    { path: '', redirectTo: '/auth/login', pathMatch: 'full' },


    {
      path: 'auth',
      children: [
        { path: 'login', component: Login },
        { path: 'register', component: RegistrarCliente },
        { path: 'oblivion-password', component: OblivionPassword }
      ]
    },


    {
      path: 'admin',
      component: Admin,
      canActivate: [authGuard, roleGuard([1])],
      children: [
        { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
        { path: 'dashboard', component: DashboardAdmin }
        /*{ path: 'platillos', component: PlatillosComponent },
        { path: 'categorias', component: CategoriaComponent },
        { path: 'mesas', component: MesasComponent },
        { path: 'reservaciones', component: ReservasComponent },
        { path: 'pedidos', component: AdminPedidosComponent },
        { path: 'promociones', component: PromocionesComponent },
        { path: 'gestion-clientes', component: GestionClientesComponent },
        { path: 'gestion-cajeros', component: GestionCajerosComponent },
        { path: 'gestion-admin', component: GestionAdminComponent },
        { path: 'turnos', component: TurnosComponent },
        { path: 'pagos-empleados', component: PagosEmpleadosComponent },
        { path: 'ventas', component: ReportesComponent },
        { path: 'configuracion-admin', component: ConfiguracionAdminComponent }*/
      ]
    },

    // ============================================
    // CAJERO - Solo Rol 2 (Cajero)
    // ============================================
    {
      path: 'cajero',
      component: Cajero,
      canActivate: [authGuard, roleGuard([2])],
      children: [
        { path: '', redirectTo: 'home', pathMatch: 'full' },
        { path: 'home', component: DashboardCajero }
        /*{ path: 'caja', component: CajaComponent },
        //{ path: 'pedidos', component: CajeroPedidosComponent },
        //{ path: 'productos', component: CajeroProductosComponent }
        { path: 'configuracion-cajero', component: ConfiguracionCajeroComponent }*/
      ]
    },

    // ============================================
    // CLIENTE - Solo Rol 3 (Cliente)
    // ============================================
    {
      path: 'cliente',
      component: Cliente,
      canActivate: [authGuard, roleGuard([3])],
      children: [
        { path: '', redirectTo: 'home', pathMatch: 'full' },
        { path: 'home', component: HomeCliente },
        /*{ path: 'menu', component: MenuComponent },
        { path: 'carrito', component: CarritoComponent },
        //{ path: 'pedidos', component: ClientePedidosComponent },
        { path: 'perfil', component: PerfilComponent }*/
      ]
    },

    { path: 'login', redirectTo: '/auth/login', pathMatch: 'full' },
    { path: 'registrar', redirectTo: '/auth/registrar', pathMatch: 'full' },
    { path: '**', redirectTo: '/auth/login' }
  ];
