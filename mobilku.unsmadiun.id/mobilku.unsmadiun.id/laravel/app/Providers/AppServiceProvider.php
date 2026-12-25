<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Gate;
use App\Models\User;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
        //GATE
        //list gate dapat dilihat di table permissions (PrivilegeSeeder)
        // Gate::before(function ($user, $ability) {
        //     if($user->is_admin()){
        //         return true;
        //     }
        // });

        #role
        Gate::define('role_add', function (User $user) {
            return $user->hasPermission("role_add");
        });
        Gate::define('role_update', function (User $user) {
            return $user->hasPermission("role_update");
        });
        Gate::define('role_delete', function (User $user) {
            return $user->hasPermission("role_delete");
        });

        #user
        Gate::define('user_sync', function (User $user) {
            return $user->hasPermission("user_sync");
        });
        Gate::define('user_update', function (User $user) {
            return $user->hasPermission("user_update");
        });
        Gate::define('user_role_update', function (User $user) {
            return $user->hasPermission("user_role_update");
        });

        #pengaturan
        Gate::define('pengaturan', function (User $user) {
            return $user->hasPermission("pengaturan");
        });

        //--pinjam_mobil
        Gate::define('pinjam_mobil_add', function (User $user) {
            return $user->hasPermission("pinjam_mobil_add");
        });
        Gate::define('pinjam_mobil_update', function (User $user) {
            return $user->hasPermission("pinjam_mobil_update");
        });
        Gate::define('pinjam_mobil_update_status', function (User $user) {
            return $user->hasPermission("pinjam_mobil_update_status");
        });
        Gate::define('pinjam_mobil_delete', function (User $user) {
            return $user->hasPermission("pinjam_mobil_delete");
        });
        Gate::define('pinjam_mobil_all', function (User $user) {
            return $user->hasPermission("pinjam_mobil_all");
        });
        Gate::define('pinjam_mobil_specific_user', function (User $user) {
            return $user->hasPermission("pinjam_mobil_specific_user");
        });
    }
}
