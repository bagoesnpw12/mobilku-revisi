<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Arr;
use Illuminate\Support\Str;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;
use App\Repositories\PinjamMobilRepo;
use App\Repositories\PengaturanRepo;

class LandingController extends Controller
{

    public function index(Request $request)
    {
        //pinjam mobil
        $pinjam_mobil_10=PinjamMobilRepo::gets_last_10();

        $new_pinjam_mobil_10=[];
        foreach($pinjam_mobil_10 as $list){

            //status booking
            $now=Carbon::now();
            $jam_mulai=$now
                ->copy()
                ->setHour((int)substr($list['jam_mulai'], 0, 2))
                ->setMinute((int)substr($list['jam_mulai'], 3, 2))
                ->setSecond(0);
            $jam_selesai=$now
                ->copy()
                ->setHour((int)substr($list['jam_selesai'], 0, 2))
                ->setMinute((int)substr($list['jam_selesai'], 3, 2))
                ->setSecond(0);

            $status_booking="pending";

            switch($list['status']){
                case "approved":
                    $status_booking="booked";

                    if($list['tgl_pinjam']==$now->toDateString() && ($now->timestamp>=$jam_mulai->timestamp && $now->timestamp<=$jam_selesai->timestamp)){
                        $status_booking="on_the_way";
                    }
                    if(Carbon::createFromFormat("Y-m-d H:i:s", $list['tgl_pinjam']." ".$list['jam_selesai'])->timestamp<$now->timestamp){
                        $status_booking="complete";
                    }
                break;
                case "rejected":
                    $status_booking="rejected";
                break;
            }

            //set data
            $new_pinjam_mobil_10[]=array_merge($list, [
                'status_booking'=>$status_booking
            ]);
        }

        //pengaturan
        $pengaturan=PengaturanRepo::gets();

        $logo_url = $pengaturan['logo_url'] ?? '';
        if(empty($logo_url)){
            $pengaturan['logo_url'] = '/logo.svg';
        }
        elseif(
            substr($logo_url, 0, 7)=="http://" || 
            substr($logo_url, 0, 8)=="https://" ||
            Str::contains($logo_url, "/"))
        {
            $pengaturan['logo_url']=$logo_url;
        }
        else{
            $pengaturan['logo_url']="/storage/".$logo_url;
        }

        $hero_image_url = $pengaturan['hero_image_url'] ?? '';
        if(empty($hero_image_url)){
            $pengaturan['hero_image_url'] = '/placeholder.svg';
        }
        elseif(
            substr($hero_image_url, 0, 7)=="http://" || 
            substr($hero_image_url, 0, 8)=="https://" ||
            Str::contains($hero_image_url, "/"))
        {
            $pengaturan['hero_image_url']=$hero_image_url;
        }
        else{
            $pengaturan['hero_image_url']="/storage/".$hero_image_url;
        }

        $pengaturan['hero_title'] = $pengaturan['hero_title'] ?? 'Sistem Monitoring & Peminjaman Mobil Dinas UNS Madiun';

        
        //return
        return view('landing', [
            'pinjam_mobils' =>$new_pinjam_mobil_10,
            'pengaturan'    =>$pengaturan
        ]);
    }
}
