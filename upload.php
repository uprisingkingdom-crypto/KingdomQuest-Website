<?php
// File: backend/helpers/Upload.php

class UploadHandler {
    private $uploadPath;
    private $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'pdf', 'doc', 'docx'];
    private $maxFileSize = 5 * 1024 * 1024; // 5MB
    
    public function __construct() {
        $this->uploadPath = UPLOAD_PATH;
        $this->ensureUploadDir();
    }
    
    private function ensureUploadDir() {
        if (!is_dir($this->uploadPath)) {
            mkdir($this->uploadPath, 0755, true);
        }
    }
    
    public function uploadPropertyImages($files, $property_id) {
        $uploadedFiles = [];
        
        foreach ($files['images']['tmp_name'] as $key => $tmpFile) {
            if ($_FILES['images']['error'][$key] !== UPLOAD_ERR_OK) {
                continue;
            }
            
            $fileName = basename($_FILES['images']['name'][$key]);
            $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
            
            // Validate
            if (!$this->isValidFile($tmpFile, $fileExt, $_FILES['images']['size'][$key])) {
                continue;
            }
            
            // Generate unique filename
            $newFileName = "property_{$property_id}_" . time() . "_{$key}." . $fileExt;
            $uploadedPath = $this->uploadPath . "properties/" . $newFileName;
            
            // Create directory if not exists
            if (!is_dir($this->uploadPath . "properties/")) {
                mkdir($this->uploadPath . "properties/", 0755, true);
            }
            
            // Optimize image
            if (in_array($fileExt, ['jpg', 'jpeg', 'png', 'gif'])) {
                $this->optimizeImage($tmpFile, $uploadedPath);
            } else {
                move_uploaded_file($tmpFile, $uploadedPath);
            }
            
            $uploadedFiles[] = [
                'path' => "properties/" . $newFileName,
                'url' => API_URL . "/uploads/properties/" . $newFileName,
                'size' => filesize($uploadedPath)
            ];
        }
        
        return $uploadedFiles;
    }
    
    public function uploadProfileImage($file, $user_id) {
        if ($file['error'] !== UPLOAD_ERR_OK) {
            throw new Exception("Upload failed");
        }
        
        $fileExt = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        
        if (!$this->isValidFile($file['tmp_name'], $fileExt, $file['size'])) {
            throw new Exception("Invalid file");
        }
        
        $newFileName = "profile_{$user_id}." . $fileExt;
        $uploadedPath = $this->uploadPath . "profiles/" . $newFileName;
        
        if (!is_dir($this->uploadPath . "profiles/")) {
            mkdir($this->uploadPath . "profiles/", 0755, true);
        }
        
        $this->optimizeImage($file['tmp_name'], $uploadedPath, 300, 300);
        
        return "profiles/" . $newFileName;
    }
    
    public function uploadDocument($file, $type = 'document') {
        if ($file['error'] !== UPLOAD_ERR_OK) {
            throw new Exception("Upload failed");
        }
        
        $fileExt = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        
        if (!in_array($fileExt, ['pdf', 'doc', 'docx', 'txt'])) {
            throw new Exception("Invalid file type");
        }
        
        if ($file['size'] > $this->maxFileSize) {
            throw new Exception("File too large");
        }
        
        $newFileName = $type . "_" . time() . "_" . bin2hex(random_bytes(4)) . "." . $fileExt;
        $uploadedPath = $this->uploadPath . "documents/" . $newFileName;
        
        if (!is_dir($this->uploadPath . "documents/")) {
            mkdir($this->uploadPath . "documents/", 0755, true);
        }
        
        move_uploaded_file($file['tmp_name'], $uploadedPath);
        
        return "documents/" . $newFileName;
    }
    
    private function isValidFile($tmpFile, $extension, $size) {
        // Check extension
        if (!in_array(strtolower($extension), $this->allowedExtensions)) {
            return false;
        }
        
        // Check size
        if ($size > $this->maxFileSize) {
            return false;
        }
        
        // Check MIME type
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mimeType = finfo_file($finfo, $tmpFile);
        finfo_close($finfo);
        
        $allowedMimes = [
            'image/jpeg', 'image/png', 'image/gif',
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ];
        
        return in_array($mimeType, $allowedMimes);
    }
    
    private function optimizeImage($source, $destination, $maxWidth = 1200, $maxHeight = 1200) {
        $imageInfo = getimagesize($source);
        $imageType = $imageInfo[2];
        
        switch ($imageType) {
            case IMAGETYPE_JPEG:
                $image = imagecreatefromjpeg($source);
                break;
            case IMAGETYPE_PNG:
                $image = imagecreatefrompng($source);
                break;
            case IMAGETYPE_GIF:
                $image = imagecreatefromgif($source);
                break;
            default:
                return false;
        }
        
        $width = imagesx($image);
        $height = imagesy($image);
        
        // Calculate new dimensions
        if ($width > $maxWidth || $height > $maxHeight) {
            $ratio = min($maxWidth / $width, $maxHeight / $height);
            $newWidth = (int)($width * $ratio);
            $newHeight = (int)($height * $ratio);
            
            $resized = imagecreatetruecolor($newWidth, $newHeight);
            
            if ($imageType === IMAGETYPE_PNG) {
                imagealphablending($resized, false);
                imagesavealpha($resized, true);
            }
            
            imagecopyresampled($resized, $image, 0, 0, 0, 0, 
                             $newWidth, $newHeight, $width, $height);
            $image = $resized;
        }
        
        // Save optimized image
        switch ($imageType) {
            case IMAGETYPE_JPEG:
                imagejpeg($image, $destination, 85);
                break;
            case IMAGETYPE_PNG:
                imagepng($image, $destination, 9);
                break;
            case IMAGETYPE_GIF:
                imagegif($image, $destination);
                break;
        }
        
        imagedestroy($image);
        return true;
    }
    
    public function deleteFile($filePath) {
        $fullPath = $this->uploadPath . $filePath;
        
        if (file_exists($fullPath)) {
            return unlink($fullPath);
        }
        
        return false;
    }
}
?>