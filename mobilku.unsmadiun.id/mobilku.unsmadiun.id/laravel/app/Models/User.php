<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'master_user_id',
        'name',
        'username',
        'password',
        'role',
        'avatar_url',
        'no_wa',
        'email',
        'tipe_user',
        'status'
    ];
    protected $perPage=99999999999999999999;

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $appends = ['permissions'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'password' => 'hashed',
        ];
    }

    public function getPermissionsAttribute()
    {
        return $this->permissions();
    }

    
    public function data_role()
    {
        return $this->belongsTo(RoleModel::class, "role", "role");
    }

    public function is_admin()
    {
        return $this->role=="admin";
    }

    public function hasPermission($permission)
    {
        $permissions=$this->permissions();
        
        if((collect($permissions))->contains($permission)){
            return true;
        }
        return false;
    }

    public function permissions()
    {
        $permissions=[
            "role_add",
            "role_update",
            "role_delete",
            "user_sync",
            "user_update",
            "user_role_update",
            "pengaturan",
            'pinjam_mobil_add',
            'pinjam_mobil_update',
            'pinjam_mobil_update_status',
            'pinjam_mobil_delete',
            'pinjam_mobil_all',
            // 'pinjam_mobil_specific_user', option
        ];
        if($this->is_admin()){
            return $permissions;
        }

        $role = RoleModel::where('role', $this->role)->first();
        
        if (!isset($role)) {
            return [];
        }
        
        return $role->permissions;
    }
    
}
