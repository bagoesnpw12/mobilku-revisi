<?php

namespace App\Repositories;

use App\Models\PengaturanModel;

class PengaturanRepo{

    public static function gets()
    {

        //query
        $query=PengaturanModel::query();
        $data=$query->get()->toArray();

        $new_data=[];
        foreach($data as $list){
            $new_data[$list['type']]=$list['content'];
        }

        //return
        return $new_data;
    }
}