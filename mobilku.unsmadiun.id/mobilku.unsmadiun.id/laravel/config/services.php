<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'token' => env('POSTMARK_TOKEN'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'resend' => [
        'key' => env('RESEND_KEY'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],


    'wablas' => [
        'base_url' => env('WABLAS_BASE_URL', 'https://smg.wablas.com'),
        'token' => env('WABLAS_TOKEN', ''),
        'secret_key' => env('WABLAS_SECRET_KEY', ''),
        'device_id' => env('WABLAS_DEVICE_ID', ''),
        'sender' => env('WABLAS_SENDER', ''),
        'admin_numbers' => env('WABLAS_ADMIN_NUMBERS', ''),
        'test_mode' => env('WABLAS_TEST_MODE', true),
        'test_numbers' => env('WABLAS_TEST_NUMBERS', ''),
    ],

];