<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PinjamMobilModel extends Model
{
    //
    protected $table="pinjam_mobils";
    protected $primaryKey="id";
    protected $perPage=99999999999999999999;
    protected $fillable = [
        'user_id',
        'nama_kendaraan',
        'tgl_pinjam',
        'jam_mulai',
        'jam_selesai',
        'kegiatan',
        'sumber_dana_kegiatan',
        'usulan_surat_tugas',
        'surat_tugas',
        'status',
        'km_awal',
        'foto_odometer_awal',
        'kondisi_awal',
        'foto_kondisi_awal',
        'foto_bersih_awal',
        'dokumentasi_awal',
        'koordinat_awal',
        'waktu_mulai_pinjam',
        'km_akhir',
        'foto_odometer_akhir',
        'kondisi_akhir',
        'foto_kondisi_akhir',
        'foto_bersih_akhir',
        'checklist_kebersihan',
        'koordinat_akhir',
        'waktu_selesai_pinjam',
        'jarak_perjalanan',
        'estimasi_bbm',
    ];

    protected $casts = [
        'km_awal' => 'integer',
        'km_akhir' => 'integer',
        'jarak_perjalanan' => 'integer',
        'estimasi_bbm' => 'float',
        'checklist_kebersihan' => 'array',
    ];


    public function user(){
        return $this->belongsTo(User::class, "user_id", "id");
    }
}
