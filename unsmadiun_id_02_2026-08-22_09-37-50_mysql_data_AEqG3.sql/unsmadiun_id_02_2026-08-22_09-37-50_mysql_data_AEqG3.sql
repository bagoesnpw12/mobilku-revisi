/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19  Distrib 10.11.10-MariaDB, for Linux (x86_64)
--
-- Host: localhost    Database: unsmadiun_id_02
-- ------------------------------------------------------
-- Server version	10.11.10-MariaDB-log

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `cache`
--

DROP TABLE IF EXISTS `cache`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache`
--

LOCK TABLES `cache` WRITE;
/*!40000 ALTER TABLE `cache` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cache_locks`
--

DROP TABLE IF EXISTS `cache_locks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache_locks`
--

LOCK TABLES `cache_locks` WRITE;
/*!40000 ALTER TABLE `cache_locks` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache_locks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `failed_jobs`
--

DROP TABLE IF EXISTS `failed_jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `failed_jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `failed_jobs`
--

LOCK TABLES `failed_jobs` WRITE;
/*!40000 ALTER TABLE `failed_jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `failed_jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_batches`
--

DROP TABLE IF EXISTS `job_batches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_batches`
--

LOCK TABLES `job_batches` WRITE;
/*!40000 ALTER TABLE `job_batches` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_batches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) unsigned NOT NULL,
  `reserved_at` int(10) unsigned DEFAULT NULL,
  `available_at` int(10) unsigned NOT NULL,
  `created_at` int(10) unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jobs`
--

LOCK TABLES `jobs` WRITE;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES
(1,'0001_01_01_000001_create_cache_table',1),
(2,'0001_01_01_000002_create_jobs_table',1),
(3,'2025_10_13_154329_create_users_table',1),
(4,'2026_02_03_031648_create_pinjam_mobils_table',1),
(5,'2026_02_05_154019_add_status_to_pinjam_mobils_table',1),
(6,'2026_02_07_154719_add_keperluan_to_pinjam_mobils',1),
(7,'2026_02_12_191827_create_pengaturans_table',1),
(8,'2026_02_24_135051_rename_keperluan_in_pinjam_mobils',1),
(9,'2026_02_24_135226_add_sumber_data_kegiatan_to_pinjam_mobils',1),
(10,'2026_07_30_231050_create_sessions_table',1),
(11,'2026_08_05_161028_add_tipe_user_status_to_users_table',2),
(12,'2026_08_05_161043_create_privileges_table',2);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pengaturans`
--

DROP TABLE IF EXISTS `pengaturans`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `pengaturans` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `type` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `pengaturans_type_unique` (`type`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pengaturans`
--

LOCK TABLES `pengaturans` WRITE;
/*!40000 ALTER TABLE `pengaturans` DISABLE KEYS */;
INSERT INTO `pengaturans` VALUES
(1,'logo_url','1__20260815093532.jpg','2026-07-30 16:16:38','2026-08-15 02:52:27'),
(2,'hero_title','Mobilku','2026-07-30 16:16:38','2026-08-15 02:52:27'),
(3,'hero_image_url','1__20260815095224.png','2026-07-30 16:16:38','2026-08-15 02:52:27');
/*!40000 ALTER TABLE `pengaturans` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pinjam_mobils`
--

DROP TABLE IF EXISTS `pinjam_mobils`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `pinjam_mobils` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned NOT NULL COMMENT 'peminjam, dari master',
  `tgl_pinjam` date NOT NULL,
  `jam_mulai` time NOT NULL,
  `jam_selesai` time NOT NULL,
  `kegiatan` text NOT NULL,
  `sumber_dana_kegiatan` varchar(255) NOT NULL,
  `usulan_surat_tugas` text NOT NULL,
  `surat_tugas` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'pending',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pinjam_mobils`
--

LOCK TABLES `pinjam_mobils` WRITE;
/*!40000 ALTER TABLE `pinjam_mobils` DISABLE KEYS */;
INSERT INTO `pinjam_mobils` VALUES
(2,14,'2026-08-04','07:30:00','12:00:00','tes','dana_program_studi','14__20260808184052.pdf','','2026-08-08 11:40:55','2026-08-08 11:40:55','pending'),
(3,12,'2026-08-09','06:30:00','21:00:00','Pameran Great Expo Surabaya','dana_hibah','12__20260808201233.pdf','12__20260808201221.pdf','2026-08-08 13:12:22','2026-08-08 13:12:34','pending');
/*!40000 ALTER TABLE `pinjam_mobils` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `roles` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `role` varchar(255) NOT NULL,
  `nama_role` varchar(255) NOT NULL,
  `keterangan` text NOT NULL,
  `permissions` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `roles_role_unique` (`role`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES
(1,'peminjam','Peminjam Mobil','untuk peminjam mobil','[\"pinjam_mobil_specific_user\",\"pinjam_mobil_add\",\"pinjam_mobil_delete\"]','2026-08-06 18:33:38','2026-08-06 18:33:38'),
(2,'dosen','Dosen UNS Madiun','hanya meminjam mobil','[\"pinjam_mobil_specific_user\",\"pinjam_mobil_add\",\"pinjam_mobil_update\"]','2026-08-07 07:40:21','2026-08-07 07:40:21'),
(3,'Tendik','Tendik','Hanya bisa meminjam mobil','[\"pinjam_mobil_add\",\"pinjam_mobil_specific_user\",\"pinjam_mobil_update_status\"]','2026-08-08 10:27:37','2026-08-08 10:28:31');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sessions`
--

DROP TABLE IF EXISTS `sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sessions`
--

LOCK TABLES `sessions` WRITE;
/*!40000 ALTER TABLE `sessions` DISABLE KEYS */;
INSERT INTO `sessions` VALUES
('0xyw3xBlur3ZI6BPlidUlLtcJZHzbuYoDizbqQum',NULL,'45.148.10.238','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0','YTozOntzOjY6Il90b2tlbiI7czo0MDoiTG9vNXFnR2lRR05XVHN2NW9FMlpqTEE3MXZCeTAzNFhqekZlR2QyaiI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787331259),
('2HQAww3DlNF73rjDfMWiP36EOU8y2keTn2TOv3X5',NULL,'156.225.1.62','Mozilla/5.0 (Windows NT 6.1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/49.0.2623.112 Safari/537.36','YTozOntzOjY6Il90b2tlbiI7czo0MDoibGRjcldtWVFXeFRlNGFMb0FQYXJvWGUyYVl3SVYyMmcwN0FXMHFSbCI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MzI6Imh0dHBzOi8vd3d3Lm1vYmlsa3UudW5zbWFkaXVuLmlkIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==',1787352659),
('40k5mksVb7K4GHWYludp52OoDLfA0VXlOhxbQTfj',NULL,'140.213.44.46','Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:154.0) Gecko/20100101 Firefox/154.0','YTozOntzOjY6Il90b2tlbiI7czo0MDoiUWlndEtYNjExUzhiSDY2ZGJldG5HZzdRWUMxd0V6YldnVnZBMW51bSI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787246620),
('7lPjHgc16KU3lFdG3EO9ktN5sdJq1XHFi25uwW2u',NULL,'45.249.244.55','Mozilla/5.0 (Windows NT 6.1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/49.0.2623.112 Safari/537.36','YTozOntzOjY6Il90b2tlbiI7czo0MDoia1VneWw1cXBXZjRURmdCN3JQSGszSFdmd3NtdGlQcmU1a0x5azd2cyI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787257414),
('9njklcz51ZEXgO5sguJTjqpBPrM8IPeJliIyo2vZ',NULL,'103.218.241.30','Mozilla/5.0 (Windows NT 6.1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/49.0.2623.112 Safari/537.36','YTozOntzOjY6Il90b2tlbiI7czo0MDoiNGFPalVVako1b0lIaDBUQlhyQ0JxUEF4eDRpeE9DR1pkdUNMU3d2YSI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787270129),
('AYOjbvqeC8uAPsPZE1Q4rEZsBKtaqRi3OLPJt7FU',NULL,'147.78.31.23','ureq/2.12.1','YTozOntzOjY6Il90b2tlbiI7czo0MDoia2hkcTRhRUZnUVAxczNJVzZPb0o0dGtqaGMzb1BZbjNua21tNWlBRSI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MzI6Imh0dHBzOi8vd3d3Lm1vYmlsa3UudW5zbWFkaXVuLmlkIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==',1787263585),
('c5DtXlUOkpoPcTzUWwgYKkHSgKIlkG93vWOWRzER',NULL,'51.107.1.72','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36','YTozOntzOjY6Il90b2tlbiI7czo0MDoiYTVTbk1BWEwwSlZlb01pVVlFRkNWQWRkY045V2MweEZwYVlxTFU3aCI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787351819),
('cegQPGjsoJScj8UFbIG8bqv8gj0ktZW5GwgGtAwC',NULL,'94.154.43.122','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36','YTozOntzOjY6Il90b2tlbiI7czo0MDoiMmdDTWJ4OGFKQU0wNzFSSFFEZFVrdEliOW9jRkh0cjRaQjk1ZnBieCI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787282291),
('cKx8iJPm6oN51S4X4wEL0h6o3JnZyiBtEPul4uYn',NULL,'125.164.232.7','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36','YTozOntzOjY6Il90b2tlbiI7czo0MDoiY1dkbzIwdUF0OHpPRVh0Z1AyYVZTQVRpbmtZbnVZVUR3TG1LYkZ4UCI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787324213),
('CtkNvWSECY7DkszxYfA01wE39p4nd5ysw4O6ISRE',NULL,'45.148.10.238','Mozilla/5.0 (Linux; Android 14; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36','YTozOntzOjY6Il90b2tlbiI7czo0MDoib2lWSnU5azhSOURtOTBRcDVXZzJ0aHl3NEZXZUJwUjdPMXZtdzNoRSI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787331266),
('dSH5VXwHq1Lla1NGLtinYF6zNs31ueHvsxf2vNVp',NULL,'114.5.222.110','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36 Edg/150.0.0.0','YTo0OntzOjY6Il90b2tlbiI7czo0MDoiajhCcHdqWTZjNU1IeHhhZ0luQmFNNHFWMnVkV2tKVFdPZmZMS3ZxdCI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MzQ6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQvbG9naW4iO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX1zOjM6InVybCI7YToxOntzOjg6ImludGVuZGVkIjtzOjM4OiJodHRwczovL21vYmlsa3UudW5zbWFkaXVuLmlkL2Rhc2hib2FyZCI7fX0=',1787365908),
('GJUTUMxKjxQVihLp83Mah1A5dsxJJNHl3VuR6Dew',NULL,'68.166.163.85','Mozilla/5.0 (X11; Linux i686; rv:109.0) Gecko/20100101 Firefox/120.0','YTozOntzOjY6Il90b2tlbiI7czo0MDoiQ3FOc0RLRU1uNnR3WlNvNG1XQXVYV3BnMFp4ZUxKU2NmYkFBMnFkWSI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787182404),
('qhmE2hNLCCJCeWFVDzSP61ESOiCiLa8x8kEIARdn',NULL,'192.36.109.26','Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:123.0) Gecko/20100101 Firefox/123','YTozOntzOjY6Il90b2tlbiI7czo0MDoiZ2NmcGxXYzhZU2VSVU8wZkJ5VUI0eml5a2t5NDNxN25qaUJzVzY5SyI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787246195),
('QHyrjskvpqbqvGmsViS1MKqWxkZGceoaqO2xMTTI',NULL,'178.73.233.210','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.3.1 Safari/605.1.1','YTozOntzOjY6Il90b2tlbiI7czo0MDoiM3lISU1aSEpITkxLelE4SUVKVDZTeHdaZUVaajdNWjhreXllR2lhVyI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787225566),
('u6QS8a7i4LmBiU1fQUoacHkHvT6vhRgx72ne30Mf',NULL,'147.78.31.23','ureq/2.12.1','YTozOntzOjY6Il90b2tlbiI7czo0MDoiRnJXb0laMjFrUUYyeE5kOVVvSGxxY2Q1aFhWcTZwS2lGSkxSMkE4VyI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787263584),
('X0WXKrr7sWWqfV1pcS1jRvqbYp1r8NvvJu8ZNS7P',NULL,'152.163.44.98','Mozilla/5.0 (X11; Linux i686; rv:109.0) Gecko/20100101 Firefox/120.0','YTozOntzOjY6Il90b2tlbiI7czo0MDoiZkNKNTFkaGg0NlByaGR0dHJPVjM1a0FqbE80Q0pycXFEVFFzYnpjdSI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjg6Imh0dHBzOi8vbW9iaWxrdS51bnNtYWRpdW4uaWQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1787355213);
/*!40000 ALTER TABLE `sessions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `master_user_id` bigint(20) unsigned DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(255) NOT NULL,
  `avatar_url` varchar(255) NOT NULL,
  `no_wa` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `tipe_user` varchar(255) NOT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'active',
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_master_user_id_unique` (`master_user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES
(1,NULL,'Test Admin','admin_test','$2y$12$zT54k56DUxtlTni3lwN1Pu/rdsgJesUhtj6xBeqdN/PZp2/JkzHzO','admin','','','admin_test@gmail.com','','active',NULL,'2026-07-30 16:16:16','2026-07-30 16:16:16'),
(2,26,'Prakoso Adi, S.TP., M.Sc.','Prakoso Adi','$2y$12$2jH.nmvrUQdF1tHEoOM1zOJOeiqqOUuTmJcmFYKOhFjMxNucQNGJW','','','08995777494','user23@gmail.com','dosen','nonactive',NULL,'2026-08-06 18:31:57','2026-08-06 18:31:57'),
(3,25,'Fitriyah Zulfa, S.KM., M.Si.','Fitriyah Zulfa','$2y$12$onjb2j25HaR8jBCsb7D/BennGX8RfyJSs0wqVjsmU0DNCrqDzXB82','','','081233927308','user22@gmail.com','dosen','active',NULL,'2026-08-06 18:31:58','2026-08-06 18:31:58'),
(4,24,'Rizka Mulyani, S.Pt., M.Sc.','Rizka Mulyani','$2y$12$X3h8YWx8L4YJ8dz4gLAIRevj3EYk/FNexSXiGpiosXT6gqePHkjqe','','','081377654329','user21@gmail.com','dosen','nonactive',NULL,'2026-08-06 18:31:58','2026-08-06 18:31:58'),
(5,23,'Dininurilmi Putri Suleman, S.TP., M.TP., M.Sc.','Dininurilmi Putri Suleman','$2y$12$GWHt8pEZd/1gs6tXh67or.GSEO9FZg9vRcA/oL72EaN1p2QpmVET2','','','081938383549','user20@gmail.com','','active',NULL,'2026-08-06 18:31:59','2026-08-06 18:31:59'),
(6,22,'Yenny Febriana Ramadhan Abdi, S.Si., M.Si.','Yenny Febriana Ramadhan Abdi','$2y$12$HW5iy6VaSlTWhbs7rgT28.2UoQebiuRLpkIphmEYxPdkY7JagsoZW','','','0895378033823','user19@gmail.com','','active',NULL,'2026-08-06 18:31:59','2026-08-06 18:31:59'),
(7,21,'Alfi Nur Rochmah, S.TP., M.Sc.','Alfi Nur Rochmah','$2y$12$7Km92wmj4TlWFg1QpH6eAuL9X1jO4qV7OKX7KiTTfYWHAZhGEoIb2','','','085725120133','user18@gmail.com','','active',NULL,'2026-08-06 18:31:59','2026-08-06 18:31:59'),
(8,20,'Ahmad Faisal Sani, S.Kom., M.Kom.','Ahmad Faisal Sani','$2y$12$figo/pghX//RjtvGNNI.Kuw9rspbr.4H2ZerAjifK/xK0J1P06A4y','','','081393400030','user17@gmail.com','','active',NULL,'2026-08-06 18:32:00','2026-08-06 18:32:00'),
(9,19,'Rifa Khoirunisa, M.Kom','Rifa Khoirunisa','$2y$12$bIuRbA/tw6.liniN.maxZuYmqdpaIgVNOlKlKMo.kEq.H/TPMYW0y','','','085729894321','user16@gmail.com','','active',NULL,'2026-08-06 18:32:00','2026-08-06 18:32:00'),
(10,18,'Trisna Ari Roshinta, S.ST.,M.T','Trisna Ari Roshinta','$2y$12$iSWJTgJwQap/7DI99A4nL.njE8ZieF1RU.6gM/PeA950lwlMoZYua','','','085649169959','user15@gmail.com','','active',NULL,'2026-08-06 18:32:01','2026-08-06 18:32:01'),
(11,17,'Nur Azizul Haqimi, S.Kom., M.Cs.','Nur Azizul Haqimi','$2y$12$IA.HRMjWTHg079N05rLfGOkJajWDvxzQOH6srwRMxoxxLef8Nu3U.','','','082137092020','user14@gmail.com','','active',NULL,'2026-08-06 18:32:01','2026-08-06 18:32:01'),
(12,16,'Yusuf Fadlila Rachman, S. Kom., M. Kom.','Yusuf Fadlila Rachman','$2y$12$KbULA1VJGeJHBqSks0O.hOkVwAw8MfvF8HsXbuc1oy8QuFZPvAk6a','dosen','','085712963045','user13@gmail.com','','active','J7pCTT4CuRRNUBKaCXFjkxldUt3oEcRZpMyrxhmCrqOaYOGlLDShhvYetGQa','2026-08-06 18:32:02','2026-08-08 07:46:56'),
(13,15,'Masbahah, S.Pd., M.Pd.','Masbahah','$2y$12$diJ4jp6J5DY4Xqob/LTaGuoUYux9aL2ltrX1lM92LIa.BxpprXTvG','dosen','','085646773344','user12@gmail.com','','active',NULL,'2026-08-06 18:32:02','2026-08-08 10:20:31'),
(14,14,'Darmawan Lahru Riatma, S.Kom., M.MT.','Darmawan Lahru Riatma','$2y$12$i.wTaVPiKarCaFygU9AdL.oR9N60tBE4wyM.CfZvgl73PfSX2vEYu','dosen','','085648918953','user11@gmail.com','','active','t5H8lA9bHUmBSinpSTLsom0rx9u5sgj75HjYIdH7qz0qUYR6Bxz426Zb8Adz','2026-08-06 18:32:02','2026-08-07 07:40:41'),
(15,13,'Deshinta Ayu Setiarti, S.Kom.','Deshinta Ayu Setiarti','$2y$12$2pz6sti6WUrKbfxVi7mpZ.ueSmnb07Fo4MtsFHvJ.FVOjvOQgPxTS','','','085748600456','user10@gmail.com','','active',NULL,'2026-08-06 18:32:03','2026-08-06 18:32:03'),
(16,12,'Pebty Rohmaningrum, S.E.','Pebty Rohmaningrum','$2y$12$xJhNtsoo0R9PjWRjiI7IpOB8gLfUMF14xxIGGQnzhHk0zaLqcxHBm','','','081336750602','user9@gmail.com','','active',NULL,'2026-08-06 18:32:03','2026-08-06 18:32:03'),
(17,11,'Ianrita Aprilia Pratama Putri, S.Pd.','Ianrita Aprilia Pratama','$2y$12$eMCBMlzyooRiLwwcOi2Ia.WZXa7QDe7r1Roa684TtY.kcFlHVvEQW','','','081335358113','user8@gmail.com','','active',NULL,'2026-08-06 18:32:04','2026-08-06 18:32:04'),
(18,10,'Luxsee Meirfin, A.Ma.','Luxsee Meirfin','$2y$12$jZasTxMJ88aBxDwVESBXI.59YCtmIL6tFWcDZhikoyLxk0a4xAF8S','','','083831775884','user7@gmail.com','','active',NULL,'2026-08-06 18:32:04','2026-08-06 18:32:04'),
(19,9,'Ahmat Nurwakit, S.Kom.','Ahmat Nurwakit','$2y$12$gK7x2jxyDEZ4Cd05t.JTeO4hRbUgrtpQIwxo1QVq3CLog.Nix7vvG','','','081578763221','user6@gmail.com','','active',NULL,'2026-08-06 18:32:04','2026-08-06 18:32:04'),
(20,8,'Bambang Catur Kartika','Bambang Catur Kartika','$2y$12$qUAKSvICgRRaG5nKy3X6IuFQvA8vJBOUWAQziVkEwmqf6KiqSGqP2','','','081234304866','user5@gmail.com','','active',NULL,'2026-08-06 18:32:05','2026-08-06 18:32:05'),
(21,7,'Nur Aripin','Nur Aripin','$2y$12$oDoRTeIN4qHq5LIsUE2YYuQIqpq8T.OLXTPfrp3jfzSApA80qzRKa','','','081335520241','user4@gmail.com','','active',NULL,'2026-08-06 18:32:05','2026-08-06 18:32:05'),
(22,6,'Bagus Iksan Sukoco, A.M.Kom.','Bagus Iksan Sukoco','$2y$12$xo6hnt0lsiS1nYDlntThO.fMmmha87kpLEV6wyQOHANZEk8f36LMu','Tendik','','08133103316','user3@gmail.com','','active',NULL,'2026-08-06 18:32:06','2026-08-08 10:31:24'),
(23,5,'Tri Yanuar Krismawan, S.T.','Tri Yanuar Krismawan','$2y$12$9SUfxOoZLw//7bfRJqmpreWx/r3TNqrtumyxzsSh9qgJuufNNFo2e','Tendik','','081335609979','user2@gmail.com','','active',NULL,'2026-08-06 18:32:06','2026-08-08 10:31:18'),
(24,4,'Muhtarom, A.Md.','Muhtarom','$2y$12$Lw7amESCNUZ9Rqy5CRDs.uVl.s3/lmbNMyz/rNcX1NKIVCJmL1Pja','Tendik','','085749167828','user1@gmail.com','','active',NULL,'2026-08-06 18:32:06','2026-08-08 10:31:12'),
(25,2,'Test User','user_test','$2y$12$bW7c2PCM2mayDx.xEbdSQeJnt0d/rBMuy7yakbChm9h3k8PfCmWiu','','','0872098235','user_test@gmail.com','','active','8rromwvISxfqYI91QM7a6pKjtSSW5OBNxBnVuAhnBaaroCFtvjH5fyxjlqnF','2026-08-06 18:32:07','2026-08-06 18:32:07'),
(26,27,'superadmin','superadmin','$2y$12$/sNWru4sumPEvA7ekBtCtuV6OEFprjrW3P3y.fEE6xMoOIsg/xoMK','','','08112133232','superadmin@gmail.com','dosen','active','EqtJtHTKjmip34cHCu8sdc0QoUIRRGDDvIItAPbTjZh0xhG9CvD0nJvBr7wK','2026-08-08 07:44:29','2026-08-08 07:44:29');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'unsmadiun_id_02'
--

--
-- Dumping routines for database 'unsmadiun_id_02'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-08-22  9:37:50
