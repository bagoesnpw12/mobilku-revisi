<?php
$logoPath = 'C:/Users/Bagoesnugraha/Downloads/mobilkurevisi/mobilku.unsmadiun.id/mobilku.unsmadiun.id/laravel/public/images/logo/mobilku_logo.png';

if (!file_exists($logoPath)) {
    die("Logo not found\n");
}

$img = imagecreatefrompng($logoPath);
if (!$img) {
    die("Cannot open image\n");
}

$width = imagesx($img);
$height = imagesy($img);

// Find bounding box of non-white pixels
$top = 0; $bottom = $height; $left = 0; $right = $width;

// Find top
for ($y = 0; $y < $height; $y++) {
    for ($x = 0; $x < $width; $x++) {
        $rgb = imagecolorat($img, $x, $y);
        $r = ($rgb >> 16) & 0xFF;
        $g = ($rgb >> 8) & 0xFF;
        $b = $rgb & 0xFF;
        if ($r < 240 || $g < 240 || $b < 240) {
            $top = $y;
            break 2;
        }
    }
}

// Find bottom
for ($y = $height - 1; $y >= 0; $y--) {
    for ($x = 0; $x < $width; $x++) {
        $rgb = imagecolorat($img, $x, $y);
        $r = ($rgb >> 16) & 0xFF;
        $g = ($rgb >> 8) & 0xFF;
        $b = $rgb & 0xFF;
        if ($r < 240 || $g < 240 || $b < 240) {
            $bottom = $y;
            break 2;
        }
    }
}

// Find left
for ($x = 0; $x < $width; $x++) {
    for ($y = 0; $y < $height; $y++) {
        $rgb = imagecolorat($img, $x, $y);
        $r = ($rgb >> 16) & 0xFF;
        $g = ($rgb >> 8) & 0xFF;
        $b = $rgb & 0xFF;
        if ($r < 240 || $g < 240 || $b < 240) {
            $left = $x;
            break 2;
        }
    }
}

// Find right
for ($x = $width - 1; $x >= 0; $x--) {
    for ($y = 0; $y < $height; $y++) {
        $rgb = imagecolorat($img, $x, $y);
        $r = ($rgb >> 16) & 0xFF;
        $g = ($rgb >> 8) & 0xFF;
        $b = $rgb & 0xFF;
        if ($r < 240 || $g < 240 || $b < 240) {
            $right = $x;
            break 2;
        }
    }
}

$cropWidth = $right - $left + 1;
$cropHeight = $bottom - $top + 1;

// Add tiny 2% padding so stroke isn't clipped
$pad = max(2, (int)(min($cropWidth, $cropHeight) * 0.02));
$left = max(0, $left - $pad);
$top = max(0, $top - $pad);
$cropWidth = min($width - $left, $cropWidth + $pad * 2);
$cropHeight = min($height - $top, $cropHeight + $pad * 2);

// Make it square
$size = max($cropWidth, $cropHeight);
$cropped = imagecreatetruecolor($size, $size);

// Fill with transparent or white background
$white = imagecolorallocate($cropped, 255, 255, 255);
imagefill($cropped, 0, 0, $white);

$dstX = ($size - $cropWidth) / 2;
$dstY = ($size - $cropHeight) / 2;

imagecopy($cropped, $img, $dstX, $dstY, $left, $top, $cropWidth, $cropHeight);

// Save back
imagepng($cropped, $logoPath);
echo "Logo cropped and saved successfully: {$size}x{$size}\n";

// Copy to all destinations
$destinations = [
    'C:/Users/Bagoesnugraha/Downloads/mobilkurevisi/mobilku.unsmadiun.id/mobilku.unsmadiun.id/laravel/public/images/logo/mobilku_ai_logo.png',
    'C:/Users/Bagoesnugraha/Downloads/mobilkurevisi/mobilku.unsmadiun.id/mobilku.unsmadiun.id/laravel/public/images/logo/mobilku_emblem.png',
    'C:/Users/Bagoesnugraha/Downloads/mobilkurevisi/mobilku.unsmadiun.id/mobilku.unsmadiun.id/laravel/public/images/logo/mobilku_badge_unified.png',
    'C:/Users/Bagoesnugraha/Downloads/mobilkurevisi/mobilku.unsmadiun.id/mobilku.unsmadiun.id/images/logo/mobilku_logo.png',
    'C:/Users/Bagoesnugraha/Downloads/mobilkurevisi/mobilku.unsmadiun.id/mobilku.unsmadiun.id/images/logo/mobilku_ai_logo.png',
];

foreach ($destinations as $dst) {
    copy($logoPath, $dst);
}
echo "Synchronized to all asset destinations.\n";
