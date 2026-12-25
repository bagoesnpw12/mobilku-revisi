<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Carbon;
use Illuminate\Validation\Rule;
use App\Models\PinjamMobilModel;
use App\Repositories\PinjamMobilRepo;


class PinjamMobilController extends Controller
{
    
    public function add(Request $request)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        if(Gate::denies('pinjam_mobil_add', $login_data)) {
            return response('Not Allowed.', 403);
        }

        //BOOKING TGL JAM
        if(isset($req['tgl_pinjam']) && isset($req['jam_mulai']) && isset($req['jam_selesai'])){
            $query=PinjamMobilModel::query()
                ->where("tgl_pinjam", $req['tgl_pinjam'])
                ->where(function($q)use($req){
                    $q->whereBetween("jam_mulai", [$req['jam_mulai'], $req['jam_selesai']])
                        ->orWhereBetween("jam_selesai", [$req['jam_mulai'], $req['jam_selesai']]);
                });
            
            if($query->count()>0){
                return response()->json([
                    'error' =>"VALIDATION_ERROR",
                    'data'  =>"Peminjaman pada jam ".$req['jam_mulai']." - ".$req['jam_selesai']." sudah digunakan! silahkan coba pada jam lainnya."
                ], 400);
            }
        }

        //VALIDATION
        $validation=Validator::make($req, [
            'user_id'   =>[
                "required",
                function ($attr, $value, $fail)use($req, $login_data){
                    if(Gate::allows("pinjam_mobil_specific_user", $login_data) && $req['user_id']!=$login_data['id']){
                        $fail(":attribute must yourself.");
                    }
                }
            ],
            'tgl_pinjam'=>"required|date_format:Y-m-d",
            'jam_mulai' =>"required|date_format:H:i",
            'jam_selesai'       =>"required|date_format:H:i|after:jam_mulai",
            'kegiatan' =>"required",
            'sumber_dana_kegiatan'  =>"required",
            'usulan_surat_tugas'=>"required",
            'surat_tugas'       =>"present"
        ]);
        if($validation->fails()){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>$validation->errors()->first(),
                'sd'    =>$login_data
            ], 400);
        }

        //SUCCESS
        $created = DB::transaction(function()use($req){
            return PinjamMobilModel::create([
                'user_id'   =>$req['user_id'],
                'tgl_pinjam'=>$req['tgl_pinjam'],
                'jam_mulai' =>$req['jam_mulai'],
                'jam_selesai'       =>$req['jam_selesai'],
                'kegiatan' =>$req['kegiatan'],
                'sumber_dana_kegiatan'  =>$req['sumber_dana_kegiatan'],
                'usulan_surat_tugas'=>$req['usulan_surat_tugas'],
                'surat_tugas'       =>$req['surat_tugas']
            ]);
        });

        $created->loadMissing('user');
        $peminjam = $created->user->name ?? ('User #' . $created->user_id);
        $waMsg = \App\Services\WhatsAppService::renderTemplate('submit', [
            'id' => $created->id,
            'nama_peminjam' => $peminjam,
            'kegiatan' => $created->kegiatan,
            'tgl_pinjam' => $created->tgl_pinjam,
            'jam_mulai' => substr((string) $created->jam_mulai, 0, 5),
            'jam_selesai' => substr((string) $created->jam_selesai, 0, 5),
            'link_sistem' => url('/dashboard/pinjam_mobils'),
        ]);
        $waResult = \App\Services\WhatsAppService::sendToAdmin($waMsg);

        return response()->json([
            'status'=>"ok",
            'whatsapp' => $waResult,
        ]);
    }

    public function update(Request $request, $id)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        if(Gate::denies('pinjam_mobil_update', $login_data)) {
            return response('Not Allowed.', 403);
        }

        //VALIDATION ID
        $id_data=PinjamMobilModel::find($id);
        if(!isset($id_data)){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>"Bad request."
            ], 400);
        }
        else{
            if(
                (Gate::allows("pinjam_mobil_specific_user", $login_data) && $id_data['user_id']!=$login_data['id']) ||
                $id_data['status']!="pending"
            ){
                return response()->json([
                    'error' =>"VALIDATION_ERROR",
                    'data'  =>"No Allowed to Change."
                ], 400);
            }
        }

        //BOOKING TGL JAM
        if(isset($req['tgl_pinjam']) && isset($req['jam_mulai']) && isset($req['jam_selesai'])){
            $query=PinjamMobilModel::query()
                ->where("tgl_pinjam", $req['tgl_pinjam'])
                ->where(function($q)use($req){
                    $q->whereBetween("jam_mulai", [$req['jam_mulai'], $req['jam_selesai']])
                        ->orWhereBetween("jam_selesai", [$req['jam_mulai'], $req['jam_selesai']]);
                })
                ->whereNot("id", $id);
            
            if($query->count()>0){
                return response()->json([
                    'error' =>"VALIDATION_ERROR",
                    'data'  =>"Peminjaman pada jam ".$req['jam_mulai']." - ".$req['jam_selesai']." sudah digunakan! silahkan coba pada jam lainnya."
                ], 400);
            }
        }

        //VALIDATION
        $validation=Validator::make($req, [
            'tgl_pinjam'=>"required|date_format:Y-m-d",
            'jam_mulai' =>"required|date_format:H:i",
            'jam_selesai'       =>"required|date_format:H:i|after:jam_mulai",
            'kegiatan' =>"required",
            'sumber_dana_kegiatan'  =>"required",
            'usulan_surat_tugas'=>"required",
            'surat_tugas'       =>"present"
            
        ]);
        if($validation->fails()){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>$validation->errors()->first()
            ], 400);
        }

        //SUCCESS
        DB::transaction(function()use($req){
            $data_update=[
                'tgl_pinjam'=>$req['tgl_pinjam'],
                'jam_mulai' =>$req['jam_mulai'],
                'jam_selesai'       =>$req['jam_selesai'],
                'kegiatan' =>$req['kegiatan'],
                'sumber_dana_kegiatan'  =>$req['sumber_dana_kegiatan'],
                'usulan_surat_tugas'=>$req['usulan_surat_tugas'],
                'surat_tugas'       =>$req['surat_tugas']
            ];

            PinjamMobilModel::where("id", $req['id'])->update($data_update);
        });

        return response()->json([
            'status'=>"ok"
        ]);
    }

    /**
     * update status
     *
     * @authenticated
     * @bodyParam id diambil dari id(abaikan ini). No-example
     * @group Pinjam Mobil
     */
    public function update_status(Request $request, $id)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        if(Gate::denies('pinjam_mobil_update_status', $login_data)) {
            return response('Not Allowed.', 403);
        }

        //VALIDATION ID
        $id_data=PinjamMobilModel::find($id);
        if(!isset($id_data)){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>"Bad request."
            ], 400);
        }
        else{
            if(
                (Gate::allows("pinjam_mobil_specific_user", $login_data) && $id_data['user_id']!=$login_data['id']) ||
                $id_data['status']!="pending"
            ){
                return response()->json([
                    'error' =>"VALIDATION_ERROR",
                    'data'  =>"No Allowed to Change."
                ], 400);
            }
        }

        //VALIDATION
        $validation=Validator::make($req, [
            'status'    =>"required"
            
        ]);
        if($validation->fails()){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>$validation->errors()->first()
            ], 400);
        }

        //SUCCESS
        DB::transaction(function()use($req){
            $data_update=[
                'status'    =>$req['status']
            ];

            PinjamMobilModel::where("id", $req['id'])->update($data_update);
        });

        $fresh = PinjamMobilModel::with('user')->find($id);
        $waResult = null;
        if ($fresh) {
            $peminjam = $fresh->user->name ?? ('User #' . $fresh->user_id);
            $vars = [
                'id' => $fresh->id,
                'nama_peminjam' => $peminjam,
                'nama_kendaraan' => $fresh->nama_kendaraan ?: 'Belum ditentukan',
                'kegiatan' => $fresh->kegiatan,
                'tgl_pinjam' => $fresh->tgl_pinjam,
                'jam_mulai' => substr((string) $fresh->jam_mulai, 0, 5),
                'jam_selesai' => substr((string) $fresh->jam_selesai, 0, 5),
                'km_awal' => $fresh->km_awal !== null ? number_format((int) $fresh->km_awal) : '-',
                'link_sistem' => url('/dashboard/pinjam_mobils'),
            ];
            if ($fresh->status === 'ditolak' || $fresh->status === 'reject') {
                $msg = \App\Services\WhatsAppService::renderTemplate('reject', $vars);
                $waResult = \App\Services\WhatsAppService::sendToBorrower($fresh, $msg);
            } elseif (in_array($fresh->status, ['disetujui', 'approved', 'proses_peminjaman', 'dipinjam'], true)) {
                $msg = \App\Services\WhatsAppService::renderTemplate('approve', $vars);
                $waResult = \App\Services\WhatsAppService::sendToBorrower($fresh, $msg);
            }
        }

        return response()->json([
            'status'=>"ok",
            'whatsapp' => $waResult,
        ]);
    }


    public function delete(Request $request, $id)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        if(Gate::denies('pinjam_mobil_delete', $login_data)) {
            return response('Not Allowed.', 403);
        }

        //VALIDATION ID
        $id_data=PinjamMobilModel::find($id);
        if(!isset($id_data)){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>"Bad request."
            ], 400);
        }
        else{
            if(
                (Gate::allows("pinjam_mobil_specific_user", $login_data) && $id_data['user_id']!=$login_data['id']) ||
                $id_data['status']!="pending"
            ){
                return response()->json([
                    'error' =>"VALIDATION_ERROR",
                    'data'  =>"No Allowed to Change."
                ], 400);
            }
        }

        //SUCCESS
        DB::transaction(function()use($req, $id){
            PinjamMobilModel::where("id", $id)->delete();
        });

        return response()->json([
            'status'=>"ok"
        ]);
    }

    public function get(Request $request, $id)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION

        //VALIDATION ID
        $id_data=PinjamMobilModel::find($id);
        if(!isset($id_data)){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>"Bad request."
            ], 400);
        }

        //SUCCESS
        $data=PinjamMobilRepo::get($req['id']);

        return response()->json([
            'data'      =>$data
        ]);
    }

    public function gets(Request $request)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION

        //VALIDATION
        //Query parameters
        $validation=Validator::make($req, [
            'per_page'  =>"nullable|integer|min:1",
            'user_id'   =>"nullable",
            'status'    =>"nullable",
            'sumber_dana_kegiatan'  =>"nullable",
            'q'                     =>"nullable|string"
        ]);
        if($validation->fails()){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>$validation->errors()->first()
            ], 400);
        }

        //SUCCESS
        $data=PinjamMobilRepo::gets($req);

        return response()->json([
            'first_page'    =>1,
            'current_page'  =>$data['current_page'],
            'last_page'     =>$data['last_page'],
            'total'         =>$data['total'],
            'data'          =>$data['data']
        ]);
    }

    public function pilih_mobil(Request $request, $id)
    {
        $login_data = $request->user();
        $req = $request->all();

        $pinjam = PinjamMobilModel::find($id);
        if (!$pinjam) {
            return response()->json([
                'error' => 'VALIDATION_ERROR',
                'data' => 'Data peminjaman tidak ditemukan.'
            ], 404);
        }

        if (
            Gate::denies('pinjam_mobil_update', $login_data) &&
            Gate::denies('pinjam_mobil_update_status', $login_data) &&
            $pinjam->user_id != $login_data['id']
        ) {
            return response('Not Allowed.', 403);
        }

        $validation = Validator::make($req, [
            'nama_kendaraan' => 'required|string|max:255',
        ]);

        if ($validation->fails()) {
            return response()->json([
                'error' => 'VALIDATION_ERROR',
                'data' => $validation->errors()->first(),
            ], 400);
        }

        $sedangDipinjam = PinjamMobilModel::where('nama_kendaraan', $req['nama_kendaraan'])
            ->where('status', 'dipinjam')
            ->where('id', '!=', $pinjam->id)
            ->exists();

        if ($sedangDipinjam) {
            return response()->json([
                'error' => 'VALIDATION_ERROR',
                'data' => 'Kendaraan ' . $req['nama_kendaraan'] . ' sedang dipinjam pengguna lain dan belum dikembalikan.',
            ], 400);
        }

        DB::transaction(function () use ($pinjam, $req) {
            $pinjam->update([
                'nama_kendaraan' => $req['nama_kendaraan'],
                'status' => in_array($pinjam->status, ['pending', 'approved', 'disetujui']) ? 'proses_peminjaman' : $pinjam->status,
            ]);
        });

        return response()->json([
            'status' => 'ok',
            'data' => $pinjam->fresh('user'),
        ]);
    }

    public function update_kondisi_awal(Request $request, $id)
    {
        $login_data = $request->user();
        $req = $request->all();

        $pinjam = PinjamMobilModel::find($id);
        if (!$pinjam) {
            return response()->json([
                'error' => 'VALIDATION_ERROR',
                'data' => 'Data peminjaman tidak ditemukan.'
            ], 404);
        }

        if (
            Gate::denies('pinjam_mobil_update', $login_data) &&
            Gate::denies('pinjam_mobil_update_status', $login_data) &&
            $pinjam->user_id != $login_data['id']
        ) {
            return response('Not Allowed.', 403);
        }

        $validation = Validator::make($req, [
            'nama_kendaraan' => 'nullable|string|max:255',
            'km_awal' => 'required|integer|min:0',
            'kondisi_awal' => 'required|string',
            'foto_odometer_awal' => 'required|string',
            'foto_kondisi_awal' => 'required|string',
            'foto_bersih_awal' => 'required|string',
            'koordinat_awal' => 'required|string',
            'dokumentasi_awal' => 'nullable|string',
        ]);

        if ($validation->fails()) {
            return response()->json([
                'error' => 'VALIDATION_ERROR',
                'data' => $validation->errors()->first(),
            ], 400);
        }

        $updateData = [
            'km_awal' => (int) $req['km_awal'],
            'kondisi_awal' => $req['kondisi_awal'],
            'foto_odometer_awal' => $req['foto_odometer_awal'],
            'foto_kondisi_awal' => $req['foto_kondisi_awal'],
            'foto_bersih_awal' => $req['foto_bersih_awal'],
            'koordinat_awal' => $req['koordinat_awal'],
            'dokumentasi_awal' => $req['dokumentasi_awal'] ?? $pinjam->dokumentasi_awal,
            'waktu_mulai_pinjam' => now(),
            'status' => 'dipinjam',
        ];

        if (!empty($req['nama_kendaraan'])) {
            $updateData['nama_kendaraan'] = $req['nama_kendaraan'];
        }

        DB::transaction(function () use ($pinjam, $updateData) {
            $pinjam->update($updateData);
        });

        $fresh = $pinjam->fresh('user');
        $peminjam = $fresh->user->nama_lengkap ?? $fresh->user->name ?? ('User #' . $fresh->user_id);
        $waResult = \App\Services\WhatsAppService::sendToAdmin(
            "🚗 *MOBILKU - Peminjaman Dimulai*\nID: #{$fresh->id}\nPeminjam: {$peminjam}\nKendaraan: {$fresh->nama_kendaraan}\nKM Awal: {$fresh->km_awal}\nKoordinat: {$fresh->koordinat_awal}"
        );

        return response()->json([
            'status' => 'ok',
            'data' => $fresh,
            'whatsapp' => $waResult,
        ]);
    }

    public function selesai(Request $request, $id)
    {
        $login_data = $request->user();
        $req = $request->all();

        $pinjam = PinjamMobilModel::find($id);
        if (!$pinjam) {
            return response()->json([
                'error' => 'VALIDATION_ERROR',
                'data' => 'Data peminjaman tidak ditemukan.'
            ], 404);
        }

        if (
            Gate::denies('pinjam_mobil_update', $login_data) &&
            Gate::denies('pinjam_mobil_update_status', $login_data) &&
            $pinjam->user_id != $login_data['id']
        ) {
            return response('Not Allowed.', 403);
        }

        $validation = Validator::make($req, [
            'km_akhir' => 'required|integer|min:0',
            'kondisi_akhir' => 'required|string',
            'foto_odometer_akhir' => 'required|string',
            'foto_kondisi_akhir' => 'required|string',
            'foto_bersih_akhir' => 'required|string',
            'checklist_kebersihan' => 'required|array|min:1',
            'koordinat_akhir' => 'required|string',
        ]);

        if ($validation->fails()) {
            return response()->json([
                'error' => 'VALIDATION_ERROR',
                'data' => $validation->errors()->first(),
            ], 400);
        }

        if ($pinjam->km_awal === null) {
            return response()->json([
                'error' => 'VALIDATION_ERROR',
                'data' => 'KM awal belum diisi. Lengkapi proses peminjaman terlebih dahulu.',
            ], 400);
        }

        $kmAwal = (int) $pinjam->km_awal;
        $kmAkhir = (int) $req['km_akhir'];

        if ($kmAkhir < $kmAwal) {
            return response()->json([
                'error' => 'VALIDATION_ERROR',
                'data' => 'KM akhir tidak boleh lebih kecil daripada KM awal (' . number_format($kmAwal) . ').',
            ], 400);
        }

        $jarak = $kmAkhir - $kmAwal;
        $estimasiBbm = round($jarak / 10, 2);

        DB::transaction(function () use ($pinjam, $req, $kmAkhir, $jarak, $estimasiBbm) {
            $pinjam->update([
                'km_akhir' => $kmAkhir,
                'kondisi_akhir' => $req['kondisi_akhir'],
                'foto_odometer_akhir' => $req['foto_odometer_akhir'],
                'foto_kondisi_akhir' => $req['foto_kondisi_akhir'],
                'foto_bersih_akhir' => $req['foto_bersih_akhir'],
                'checklist_kebersihan' => $req['checklist_kebersihan'],
                'koordinat_akhir' => $req['koordinat_akhir'],
                'waktu_selesai_pinjam' => now(),
                'jarak_perjalanan' => $jarak,
                'estimasi_bbm' => $estimasiBbm,
                'status' => 'selesai',
            ]);
        });

        $fresh = $pinjam->fresh('user');
        $peminjam = $fresh->user->nama_lengkap ?? $fresh->user->name ?? ('User #' . $fresh->user_id);
        $waFinishMsg = \App\Services\WhatsAppService::renderTemplate('finish', [
            'id' => $fresh->id,
            'nama_peminjam' => $peminjam,
            'nama_kendaraan' => $fresh->nama_kendaraan ?: '-',
            'km_awal' => number_format($kmAwal),
            'km_akhir' => number_format($kmAkhir),
            'jarak' => $jarak,
            'estimasi_bbm' => $estimasiBbm,
            'koordinat_akhir' => $fresh->koordinat_akhir ?: '-',
            'link_sistem' => url('/dashboard/riwayat_peminjaman'),
        ]);
        $waResult = \App\Services\WhatsAppService::sendToBorrower($fresh, $waFinishMsg);
        if (!\App\Services\WhatsAppService::getSettings()['test_mode']) {
            \App\Services\WhatsAppService::sendToAdmin($waFinishMsg);
        }

        return response()->json([
            'status' => 'ok',
            'data' => $fresh,
            'whatsapp' => $waResult,
        ]);
    }
}