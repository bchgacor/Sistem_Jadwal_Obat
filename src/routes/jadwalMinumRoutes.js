import express from "express";
import jadwalMinumController from "../controllers/jadwalMinumController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Jadwal Minum
 *   description: Manajemen Jadwal Minum Obat
 */

/**
 * @swagger
 * /jadwal-minum:
 *   get:
 *     summary: Menampilkan semua jadwal minum obat
 *     tags: [Jadwal Minum]
 *     responses:
 *       200:
 *         description: Berhasil menampilkan data jadwal
 */
// GET ALL JADWAL
router.get("/", jadwalMinumController.getAll);

/**
 * @swagger
 * /jadwal-minum/{id}:
 *   get:
 *     summary: Menampilkan jadwal berdasarkan ID
 *     tags: [Jadwal Minum]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Data jadwal ditemukan
 */
// GET JADWAL BY ID
router.get("/:id", jadwalMinumController.getById);

/**
 * @swagger
 * /jadwal-minum:
 *   post:
 *     summary: Menambahkan jadwal minum obat
 *     tags: [Jadwal Minum]
 *     responses:
 *       201:
 *         description: Jadwal berhasil ditambahkan
 */
// CREATE JADWAL
router.post("/", jadwalMinumController.create);

/**
 * @swagger
 * /jadwal-minum/{id}:
 *   put:
 *     summary: Mengubah jadwal minum obat
 *     tags: [Jadwal Minum]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Jadwal berhasil diperbarui
 */
// UPDATE JADWAL
router.put("/:id", jadwalMinumController.update);

/**
 * @swagger
 * /jadwal-minum/{id}:
 *   delete:
 *     summary: Menghapus jadwal minum obat
 *     tags: [Jadwal Minum]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Jadwal berhasil dihapus
 */
// DELETE JADWAL
router.delete("/:id", jadwalMinumController.destroy);

export default router;