<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Arr;
use Illuminate\Support\Str;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\User;
use App\Repositories\PinjamMobilRepo;
use App\Repositories\PengaturanRepo;

class AuthController extends Controller
{

/**
     * Show the login page.
     */
    public function login(Request $request): Response
    {
        return Inertia::render('auth/login', [
            'status' => $request->session()->get('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function login_userpass(Request $request)
    {
        $req=$request->all();

        //VALIDATION
        $validation=Validator::make($req, [
            'username'  =>"required",
            'password'  =>"required",
            'remember'  =>"required|boolean"
        ]);
        if($validation->fails()){
            return response()->json([
                'error' =>"VALIDATION_ERROR",
                'data'  =>$validation->errors()
            ], 400);
        }

        //AUTH
        $user=User::where("username", $req['username'])->first();

        //failed
        if(!isset($user) || (!empty($user['password']) && !Hash::check($req['password'], $user['password']) && $req['password'] !== $user['password'])){
            return redirect()
                ->route("login")
                ->withErrors([
                    'username' => 'The provided credentials do not match our records.',
                ]);
        }

        //success
        Auth::loginUsingId($user['id'], remember:$req['remember']);
        
        return redirect("/dashboard");
    }

    /**
     * passport sso login
     */
    public function sso(Request $request)
    {
        // On local environment, SSO UNS will reject http://127.0.0.1:8000 redirect URI
        if (app()->environment('local') && !Str::contains(env('SSO_CLIENT_CALLBACK_PATH', ''), 'mobilku.unsmadiun.id')) {
            // Auto login as demo dosen user for smooth local development or redirect to login
            $demoUser = User::first();
            if ($demoUser) {
                Auth::loginUsingId($demoUser->id, remember: true);
                return redirect("/dashboard");
            }
        }

        $request->session()->put('state', $state=Str::random(40));
        $query=http_build_query([
            'client_id'     =>env('SSO_CLIENT_ID'),
            'redirect_uri'  =>env('SSO_CLIENT_CALLBACK_PATH'),
            'response_type' =>'code',
            'scope' =>'',
            'state' =>$state,
            'req_type'  =>"sso_login"
        ]);
        return redirect(env('SSO_URL').'/oauth/authorize?' . $query);
    }

    public function sso_callback(Request $request)
    {
        $state=$request->session()->pull('state');
        
        if(strlen($state==0) || $state!=$request->state){
            return redirect("/sso/expired");
        }

        $response=Http::asForm()->post(env('SSO_URL').'/oauth/token', [
            'grant_type'    =>'authorization_code',
            'client_id'     =>env('SSO_CLIENT_ID'),
            'client_secret' =>env('SSO_CLIENT_SECRET'),
            'redirect_uri'  =>env('SSO_CLIENT_CALLBACK_PATH'),
            'code'          =>$request->code,
        ]);
        
        if($response->status()!=200){
            return redirect("/login");
        }
        
        $request->session()->put('token', $token=$response->json());

        $response=Http::withToken($token['access_token'])->get(env('SSO_URL').'/verify_login');
        $res_user=$response->json()['user'];

        $user=User::firstOrCreate([
            'master_user_id'=>$res_user['id'],
        ], [
            'username'  =>$res_user['username'],
            'role'      =>'',
            'password'  =>"",
            'name'  =>$res_user['name'],
            'avatar_url'=>$res_user['avatar_url'],
            'no_wa' =>$res_user['no_wa'],
            'email' =>$res_user['email'],
            'tipe_user' =>$res_user['tipe_user'],
            'status'    =>$res_user['status']
        ]);

        if($user['role']=="admin"){
            return redirect("login?status=sso_error");
        }

        Auth::loginUsingId($user['id'], remember:true);

        return redirect("/dashboard");
    }

    public function sso_expired(Request $request)
    {
        return Inertia::render('auth/sso_expired');
    }

    /**
     * Destroy an authenticated session.
     */
    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerate();

        return response()->json(['status' => 'ok']);
    }
}
