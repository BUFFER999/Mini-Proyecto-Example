-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: mototrack_db
-- ------------------------------------------------------
-- Server version	26.10.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
SET @MYSQLDUMP_TEMP_LOG_BIN = @@SESSION.SQL_LOG_BIN;
SET @@SESSION.SQL_LOG_BIN= 0;

--
-- GTID state at the beginning of the backup 
--

SET @@GLOBAL.GTID_PURGED=/*!80000 '+'*/ 'd9e97740-d181-11f1-a8c8-00155d0f695a:1-42';

--
-- Table structure for table `motocicletas`
--

DROP TABLE IF EXISTS `motocicletas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `motocicletas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `placa` varchar(20) NOT NULL,
  `marca` varchar(50) NOT NULL,
  `modelo` varchar(50) NOT NULL,
  `color` varchar(30) NOT NULL,
  `cilindrada` int NOT NULL,
  `kilometraje_actual` int NOT NULL DEFAULT '0',
  `fecha_vencimiento_soat` date NOT NULL,
  `fecha_vencimiento_tecnomecanica` date NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `placa` (`placa`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `motocicletas`
--

LOCK TABLES `motocicletas` WRITE;
/*!40000 ALTER TABLE `motocicletas` DISABLE KEYS */;
INSERT INTO `motocicletas` VALUES (1,'GNX-16A','Suzuki','GN 160 FI','Negro',160,1450,'2027-10-15','2028-10-15'),(2,'PNS-20B','Bajaj','Pulsar NS 200','Gris',200,18400,'2026-12-05','2027-01-20'),(3,'TVS-12C','TVS','Raider 125','Rojo',125,9200,'2026-11-28','2027-05-10');
/*!40000 ALTER TABLE `motocicletas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `servicios_tecnicos`
--

DROP TABLE IF EXISTS `servicios_tecnicos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `servicios_tecnicos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_moto` int NOT NULL,
  `tipo_servicio` varchar(100) NOT NULL,
  `descripcion` text,
  `kilometraje_realizado` int NOT NULL,
  `proximo_kilometraje` int NOT NULL,
  `costo` decimal(10,2) NOT NULL,
  `fecha_servicio` date NOT NULL,
  PRIMARY KEY (`id`),
  KEY `id_moto` (`id_moto`),
  CONSTRAINT `servicios_tecnicos_ibfk_1` FOREIGN KEY (`id_moto`) REFERENCES `motocicletas` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `servicios_tecnicos`
--

LOCK TABLES `servicios_tecnicos` WRITE;
/*!40000 ALTER TABLE `servicios_tecnicos` DISABLE KEYS */;
INSERT INTO `servicios_tecnicos` VALUES (1,1,'Cambio de aceite y filtro','Aceite 10W-40 semisintético + revisión tensión de cadena',1000,3500,65000.00,'2026-11-01'),(2,2,'Mantenimiento preventivo','Cambio de pastillas de freno traseras y limpieza de kit de arrastre',18000,21000,110000.00,'2026-10-20'),(3,3,'Sincronización y bujía','Calibración de válvulas y cambio de bujía',9000,12000,85000.00,'2026-11-10');
/*!40000 ALTER TABLE `servicios_tecnicos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(120) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'Jhoan','admin@mototrack.com','$2b$10$yDbjM4QglNsSgfEEy.PNk.WnRiHXD.pZjbdEPyRurl/c3y0JxsV.C','2026-12-02 15:59:30');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
SET @@SESSION.SQL_LOG_BIN = @MYSQLDUMP_TEMP_LOG_BIN;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-02 11:55:36
