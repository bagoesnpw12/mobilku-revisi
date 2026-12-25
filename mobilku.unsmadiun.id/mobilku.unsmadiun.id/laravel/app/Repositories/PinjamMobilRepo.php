<?php

namespace App\Repositories;

use App\Models\PinjamMobilModel;

class PinjamMobilRepo{

    public static function get($id)
    {
        //query
        $query=PinjamMobilModel::where('id', $id);

        return $query->first()->toArray();
    }
    public static function gets($params)
    {
        $params['per_page']=isset($params['per_page'])?trim($params['per_page']):"";
        $params['user_id']=isset($params['user_id'])?$params['user_id']:"";
        $params['status']=isset($params['status'])?$params['status']:"";
        $params['sumber_dana_kegiatan']=isset($params['sumber_dana_kegiatan'])?$params['sumber_dana_kegiatan']:"";
        $params['q']=isset($params['q'])?trim((string)$params['q']):"";

        //query
        $query=PinjamMobilModel::with("user");
        //--user id
        if($params['user_id']!=""){
            $query=$query->where("user_id", $params['user_id']);
        }
        //--status
        if($params['status']!=""){
            $query=$query->where("status", $params['status']);
        }
        //--sumber dana kegiatan
        if($params['sumber_dana_kegiatan']!=""){
            $query=$query->where("sumber_dana_kegiatan", $params['sumber_dana_kegiatan']);
        }
        //--keyword search
        if($params['q']!=""){
            $keyword=$params['q'];
            $query=$query->where(function($sub) use ($keyword){
                $sub->where("kegiatan", "like", "%{$keyword}%")
                    ->orWhere("sumber_dana_kegiatan", "like", "%{$keyword}%")
                    ->orWhere("nama_kendaraan", "like", "%{$keyword}%")
                    ->orWhere("status", "like", "%{$keyword}%")
                    ->orWhereHas("user", function($u) use ($keyword){
                        $u->where("name", "like", "%{$keyword}%")
                            ->orWhere("username", "like", "%{$keyword}%");
                    });
            });
        }
        
        $query=$query->orderByDesc("id");

        //return
        return $query->paginate($params['per_page'])->toArray();
    }
    public static function gets_last_10()
    {
        //query
        $query=PinjamMobilModel::with("user")->orderByDesc("id")->limit(10);

        //return
        return $query->get()->toArray();
    }
}