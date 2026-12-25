<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use App\Models\User as UserModel;
use App\Repositories\UserRepo;
use App\Models\RoleModel;


class UserController extends Controller
{
    
    /**
     * tambah user
     *
     * @authenticated
     * @group Users
     */
    public function add(Request $request)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        if(Gate::denies('user_add', $login_data)) {
            return response('Not Allowed.', 403);
        }

        //VALIDATION
        $validation=Validator::make($req, [
            'username'  =>"required|unique:App\Models\User",
            'password'  =>"required",
            'role'      =>"required|in:admin,prodi,pic_kegiatan,bmn,pramu,teknisi,kaprodi,dosen,koordinator",
            'name'      =>"required",
            'avatar_url'=>"present",
            'no_wa'     =>"required|numeric",
            'email'     =>"required|email"
        ]);
        if($validation->fails()){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>$validation->errors()->first()
            ], 400);
        }

        //SUCCESS
        DB::transaction(function()use($req, $id){
            UserModel::create([
                'username'      =>$req['username'],
                'password'      =>$req['password'],
                'role'          =>$req['role'],
                'name'          =>$req['name'],
                'avatar_url'    =>$req['avatar_url'],
                'no_wa'         =>$req['no_wa'],
                'email'         =>$req['email']
            ]);
        });

        return response()->json([
            'status'=>"ok"
        ]);
    }

    public function update(Request $request, $id)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        if(Gate::denies('user_update', $login_data)) {
            return response('Not Allowed.', 403);
        }

        //VALIDATION ID
        $id_data=UserModel::find($id);
        if(!isset($id_data)){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>"Bad request."
            ], 400);
        }

        //VALIDATION
        $validation=Validator::make($req, [
            'username'  =>"required|unique:App\Models\User,username,{$id},id",
            'password'  =>"present",
            'name'      =>"required",
            'avatar_url'=>"present",
            'no_wa'     =>"required|numeric",
            'email'     =>"required|email"
        ]);
        if($validation->fails()){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>$validation->errors()->first()
            ], 400);
        }

        //SUCCESS
        DB::transaction(function()use($req, $id){
            $data_update=[
                'username'  =>$req['username'],
                'name'      =>$req['name'],
                'avatar_url'=>$req['avatar_url'],
                'no_wa'     =>$req['no_wa'],
                'email'     =>$req['email']
            ];
            if(trim($req['password'])!=""){
                $data_update['password']=Hash::make($req['password']);
            }

            UserModel::where("id", $id)->update($data_update);
        });

        return response()->json([
            'status'=>"ok"
        ]);
    }

    public function update_role(Request $request, $id)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        if(Gate::denies('user_role_update', $login_data)) {
            return response('Not Allowed.', 403);
        }

        //VALIDATION ID
        $id_data=UserModel::where("id", $id)->where("role", "!=", "admin")->first();
        if(!isset($id_data)){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>"Bad request."
            ], 400);
        }

        //VALIDATION
        $validation=Validator::make($req, [
            'role'      =>"required|exists:App\Models\RoleModel,role"
        ]);
        if($validation->fails()){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>$validation->errors()->first()
            ], 400);
        }

        //SUCCESS
        DB::transaction(function()use($req, $id){
            $data_update=[
                'role'  =>$req['role']
            ];

            UserModel::where("id", $id)->update($data_update);
        });

        return response()->json([
            'status'=>"ok"
        ]);
    }
    

    /**
     * hapus user
     *
     * @authenticated
     * @bodyParam id diambil dari id(abaikan ini). No-example
     * @group Users
     */
    public function delete(Request $request, $id)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        if(Gate::denies('user_delete', $login_data)) {
            return response('Not Allowed.', 403);
        }

        //VALIDATION ID
        $id_data=UserModel::find($id);
        if(!isset($id_data)){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>"Bad request."
            ], 400);
        }

        //SUCCESS
        DB::transaction(function()use($req, $id){
            UserModel::where("id", $id)->delete();
        });

        return response()->json([
            'status'=>"ok"
        ]);
    }

    public function sync_master_data(Request $request)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        if(Gate::denies('user_sync', $login_data)) {
            return response('Not Allowed.', 403);
        }

        //SUCCESS
        $response=Http::withHeaders(['Content-Type'=>"application/json"])->get(env("MASTER_DATA_URL").'/api/unauth/users');
        $res_data=$response->json()['data'];

        $res_data=array_filter($res_data, function($data){
            return $data['role']!="admin";
        });

        $success_count=0;
        $fail=[];
        DB::transaction(function()use($req, $res_data, &$success_count, &$fail){
            $admin_user=UserModel::where("role", "admin")->get()->toArray();
            $data_admin_user=[];
            foreach($admin_user as $list){
                $data_admin_user[]=$list['username'];
            }

            foreach($res_data as $list){
                if(!in_array($list['username'], $data_admin_user)){
                    $user=UserModel::where("master_user_id", $list['id'])->first();
                    if(isset($user)){
                        UserModel::where("master_user_id", $list['id'])->update([
                            'username'  =>$list['username'],
                            'name'  => $list['name'],
                            'avatar_url'=> $list['avatar_url'],
                            'no_wa' =>$list['no_wa'],
                            'email' =>$list['email'],
                            'tipe_user' =>$list['tipe_user'],
                            'status'    =>$list['status']
                        ]);
                    }
                    else{
                        UserModel::create([
                            'master_user_id'=>$list['id'],
                            'username'  =>$list['username'],
                            'name'  => $list['name'],
                            'password'  =>"",
                            'role'      =>"",
                            'avatar_url'=> $list['avatar_url'],
                            'no_wa' =>$list['no_wa'],
                            'email' =>$list['email'],
                            'tipe_user' =>$list['tipe_user'],
                            'status'    =>$list['status']
                        ]);
                    }
                    $success_count++;
                }
                else{
                    $fail[]=$list['username'];
                }
            }
        });

        return response()->json([
            'status'=>"ok",
            'data'  =>[
                'total_data'    =>count($res_data),
                'success_count' =>$success_count,
                'fail'          =>$fail
            ]
        ]);
    }

    public function get(Request $request, $id)
    {
        $login_data=$request->user();
        $req=$request->all();

        //ROLE AUTHENTICATION
        

        //VALIDATION ID
        $id_data=UserModel::find($id);
        if(!isset($id_data)){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>"Bad request."
            ], 400);
        }

        //SUCCESS
        $data=UserRepo::get($id);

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
            'q'         =>"nullable",
            'role'      =>"nullable",
            'status'    =>"nullable",
            'tipe_user' =>"nullable"
        ]);
        if($validation->fails()){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>$validation->errors()->first()
            ], 400);
        }

        //SUCCESS
        $user=UserRepo::gets($req);

        return response()->json([
            'first_page'    =>1,
            'current_page'  =>$user['current_page'],
            'last_page'     =>$user['last_page'],
            'total'         =>$user['total'],
            'data'          =>$user['data']
        ]);
    }
}