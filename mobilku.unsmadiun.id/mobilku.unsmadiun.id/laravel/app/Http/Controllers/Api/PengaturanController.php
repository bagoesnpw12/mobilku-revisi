<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use App\Models\PengaturanModel;
use App\Repositories\PengaturanRepo;


class PengaturanController extends Controller
{
    

    /**
     * update pengaturan
     *
     * @authenticated
     * @bodyParam id diambil dari id(abaikan ini). No-example
     * @group Pengaturan
     */
    public function update(Request $request)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        if(Gate::denies('pengaturan', $login_data)) {
            return response('Not Allowed.', 403);
        }

        //VALIDATION
        $validation=Validator::make($req, [
            'data'          =>"required|array|min:1",
            'data.*.type'   =>"required|distinct",
            'data.*.content'=>"present"
            
        ]);
        if($validation->fails()){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>$validation->errors()->first()
            ], 400);
        }

        //SUCCESS
        DB::transaction(function()use($req){
            foreach($req['data'] as $list){
                PengaturanModel::updateOrCreate(['type' => $list['type']], ['content' => $list['content'] ?? '']);
            }
        });

        return response()->json([
            'status'=>"ok"
        ]);
    }

    /**
     * list pengaturan
     *
     * @authenticated
     * @group Pengaturan
     */
    public function get(Request $request)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        if(Gate::denies('pengaturan', $login_data)) {
            return response('Not Allowed.', 403);
        }

        //SUCCESS
        $data=PengaturanRepo::gets();

        return response()->json([
            'data'  =>$data
        ]);
    }

    public function test_wa(Request $request)
    {
        $login_data = $request->user();
        if (Gate::denies('pengaturan', $login_data)) {
            return response('Not Allowed.', 403);
        }

        $targetInput = $request->input('phone', '');
        $settings = \App\Services\WhatsAppService::getSettings();
        $targets = !empty($targetInput)
            ? \App\Services\WhatsAppService::parsePhones($targetInput)
            : (!empty($settings['test_numbers']) ? $settings['test_numbers'] : $settings['admin_numbers']);

        if (empty($targets)) {
            return response()->json([
                'sent' => false,
                'reason' => 'Nomor tujuan tes WA kosong atau tidak valid (hanya nomor personal, bukan grup).',
            ], 400);
        }

        $message = $request->input('message') ?: (
            "*[Mobilku UNS] TES KONEKSI WHATSAPP (PERSONAL)*\n\n"
            . "Halo Developer,\n"
            . "Gateway Wablas Mobilku UNS Madiun berhasil terhubung!\n"
            . "Mode: " . ($settings['test_mode'] ? 'TESTING' : 'LIVE (Sinkron Akun)') . "\n"
            . "Waktu: " . now()->format('d/m/Y H:i:s') . " WIB\n"
            . "Portal: https://mobilku.unsmadiun.id"
        );

        $result = \App\Services\WhatsAppService::sendToNumbers($targets, $message);
        return response()->json($result, $result['sent'] ? 200 : 500);
    }
}