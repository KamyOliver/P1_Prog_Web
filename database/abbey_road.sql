-- MySQL dump 10.13  Distrib 8.4.13, for macos15 (arm64)
--
-- Host: 127.0.0.1    Database: abbey_road
-- ------------------------------------------------------
-- Server version	8.4.13

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `abbey_road`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `abbey_road` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `abbey_road`;

--
-- Table structure for table `carrinhos`
--

DROP TABLE IF EXISTS `carrinhos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carrinhos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `usuario_id` int NOT NULL,
  `data_criacao` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `usuario_id` (`usuario_id`),
  CONSTRAINT `carrinhos_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrinhos`
--

LOCK TABLES `carrinhos` WRITE;
/*!40000 ALTER TABLE `carrinhos` DISABLE KEYS */;
INSERT INTO `carrinhos` VALUES (1,1,'2026-11-30 00:35:04');
/*!40000 ALTER TABLE `carrinhos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `itens_carrinho`
--

DROP TABLE IF EXISTS `itens_carrinho`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `itens_carrinho` (
  `id` int NOT NULL AUTO_INCREMENT,
  `carrinho_id` int NOT NULL,
  `produto_codigo` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `quantidade` int NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `carrinho_id` (`carrinho_id`,`produto_codigo`),
  KEY `produto_codigo` (`produto_codigo`),
  CONSTRAINT `itens_carrinho_ibfk_1` FOREIGN KEY (`carrinho_id`) REFERENCES `carrinhos` (`id`) ON DELETE CASCADE,
  CONSTRAINT `itens_carrinho_ibfk_2` FOREIGN KEY (`produto_codigo`) REFERENCES `produtos` (`codigo`),
  CONSTRAINT `itens_carrinho_chk_1` CHECK ((`quantidade` > 0))
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `itens_carrinho`
--

LOCK TABLES `itens_carrinho` WRITE;
/*!40000 ALTER TABLE `itens_carrinho` DISABLE KEYS */;
INSERT INTO `itens_carrinho` VALUES (9,1,'002-03',1),(10,1,'002-04',1),(11,1,'002-02',1);
/*!40000 ALTER TABLE `itens_carrinho` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `itens_pedido`
--

DROP TABLE IF EXISTS `itens_pedido`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `itens_pedido` (
  `id` int NOT NULL AUTO_INCREMENT,
  `pedido_id` int NOT NULL,
  `produto_codigo` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `quantidade` int NOT NULL,
  `valor_unitario` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `pedido_id` (`pedido_id`),
  KEY `produto_codigo` (`produto_codigo`),
  CONSTRAINT `itens_pedido_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`),
  CONSTRAINT `itens_pedido_ibfk_2` FOREIGN KEY (`produto_codigo`) REFERENCES `produtos` (`codigo`),
  CONSTRAINT `itens_pedido_chk_1` CHECK ((`quantidade` > 0)),
  CONSTRAINT `itens_pedido_chk_2` CHECK ((`valor_unitario` >= 0))
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `itens_pedido`
--

LOCK TABLES `itens_pedido` WRITE;
/*!40000 ALTER TABLE `itens_pedido` DISABLE KEYS */;
/*!40000 ALTER TABLE `itens_pedido` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pedidos`
--

DROP TABLE IF EXISTS `pedidos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pedidos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `usuario_id` int NOT NULL,
  `data_pedido` datetime DEFAULT CURRENT_TIMESTAMP,
  `valor_total` decimal(12,2) NOT NULL,
  `status` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT 'Pendente',
  PRIMARY KEY (`id`),
  KEY `usuario_id` (`usuario_id`),
  CONSTRAINT `pedidos_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`),
  CONSTRAINT `pedidos_chk_1` CHECK ((`valor_total` >= 0))
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pedidos`
--

LOCK TABLES `pedidos` WRITE;
/*!40000 ALTER TABLE `pedidos` DISABLE KEYS */;
/*!40000 ALTER TABLE `pedidos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `produtos`
--

DROP TABLE IF EXISTS `produtos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `produtos` (
  `codigo` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `genero` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `banda` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `album` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `valor` decimal(10,2) NOT NULL,
  `desconto` decimal(5,2) DEFAULT '0.00',
  `valorDesconto` decimal(10,2) GENERATED ALWAYS AS (round((`valor` * (1 - (`desconto` / 100))),2)) STORED,
  `estado` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `estoque` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`codigo`),
  CONSTRAINT `produtos_chk_1` CHECK ((`valor` >= 0)),
  CONSTRAINT `produtos_chk_2` CHECK ((`desconto` between 0 and 100)),
  CONSTRAINT `produtos_chk_3` CHECK ((`estoque` >= 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produtos`
--

LOCK TABLES `produtos` WRITE;
/*!40000 ALTER TABLE `produtos` DISABLE KEYS */;
INSERT INTO `produtos` (`codigo`, `genero`, `banda`, `album`, `valor`, `desconto`, `estado`, `estoque`) VALUES ('001-01','Grunge','Alice in Chains','Dirt',350.00,10.00,'Mint',2),('001-02','Grunge','Alice in Chains','Jar Of Flies',300.00,10.00,'Good',4),('001-03','Grunge','Alice in Chains','Facelift',430.00,15.00,'Good',6),('001-04','Grunge','Alice in Chains','Alice in Chains',350.00,15.00,'Mint',8),('002-01','Grunge','Nirvana','Nevermind',330.00,0.00,'VG',1),('002-02','Grunge','Nirvana','In Utero',330.00,0.00,'NM',2),('002-03','Grunge','Nirvana','MTV Unplugged',350.00,0.00,'Good',5),('002-04','Grunge','Nirvana','Bleach',350.00,10.00,'NM',7),('002-05','Grunge','Nirvana','Incesticide',430.00,15.00,'NM',8),('003-01','Grunge','Soundgarden','Badmotorfinger',300.00,0.00,'VG',5),('003-02','Grunge','Soundgarden','Superunknown',440.00,10.00,'Good',4),('003-03','Grunge','Stone Temple Pilots','Purple',430.00,0.00,'Mint',3),('003-04','Grunge','Stone Temple Pilots','Core',480.00,13.00,'Good',2),('004-01','Rock','The Beatles','Revolver',300.00,10.00,'VG',1),('004-02','Rock','The Beatles','Let It Be',300.00,0.00,'Mint',3),('004-03','Rock','The Beatles','Abbey Road',330.00,0.00,'Good',4),('004-04','Rock','The Beatles','The Beatles (White Album)',520.00,5.00,'NM',2),('004-05','Rock','The Beatles','Sgt. Pepper\'s',340.00,5.00,'Mint',5),('004-06','Rock','The Beatles','Rubber Soul',300.00,0.00,'NM',4),('004-07','Rock','The Beatles','Help',330.00,10.00,'Good',3),('005-01','Rock','Led Zeppelin','Physical Graffiti',450.00,15.00,'Good',7),('005-02','Rock','Led Zeppelin','Houses of the Holy',370.00,5.00,'NM',3),('005-03','Rock','Led Zeppelin','Presence',350.00,5.00,'Mint',5),('005-04','Rock','Led Zeppelin','Led Zeppelin IV',400.00,5.00,'NM',2),('006-01','Rock','Pink Floyd','The Dark Side of the Moon',390.00,5.00,'Good',3),('006-02','Rock','Pink Floyd','Wish You Were Here',380.00,10.00,'NM',4),('006-03','Rock','Pink Floyd','Animals',400.00,10.00,'Mint',2),('006-04','Rock','Pink Floyd','Meddle',400.00,10.00,'Good',7),('006-05','Rock','Pink Floyd','Atom Heart Mother',350.00,10.00,'NM',5),('007-01','Rap','Racionais','Box: Nada Como um Dia',1000.00,0.00,'NM',3),('007-02','Rap','Racionais','Sobrevivendo no Inferno',650.00,0.00,'NM',7),('007-03','Rap','Racionais','Raio X do Brasil',320.00,0.00,'NM',2),('008-01','MPB','Marcos Valle','Previsão do Tempo',180.00,15.00,'NM',5),('008-02','MPB','Marcos Valle','Marcos Valle',220.00,0.00,'NM',7),('009-01','MPB','Milton Nascimento','Clube da Esquina 1',1200.00,10.00,'NM',3),('009-02','MPB','Milton Nascimento','Clube da Esquina 2',350.00,0.00,'NM',4);
/*!40000 ALTER TABLE `produtos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `senha` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `telefone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `documento` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `logradouro` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `data_cadastro` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'Cliente Teste','teste@example.com','$2b$12$SDrD37xGhHez6cZ.Po53HOqbfLbNhwas0FYH2xarfJ31YeD5egIom','11999999999','','','2026-11-29 23:59:53'),(2,'mariazinha da silva','maria_zinha.silva@gmail.com','$2b$12$jQrFfJeR4PT5ktHaRmnene5l./3YTddMVYKrS.OPx6qw.yGgP2S6C','11989898988','52352362402','testes 02','2026-11-30 16:22:13');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-30 16:54:30
