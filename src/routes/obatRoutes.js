import express from "express";
import obatController from "../controllers/obatController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Obat
 *   description: Manajemen Data Obat
 */

/**
 * @swagger
 * /obat:
 *   get:
 *     summary: Menampilkan semua data obat
 *     tags: [Obat]
 *     responses:
 *       200:
 *         description: Berhasil menampilkan data obat
 */
// GET ALL OBAT
router.get("/", obatController.getAll);

/**
 * @swagger
 * /obat/{id}:
 *   get:
 *     summary: Menampilkan data obat berdasarkan ID
 *     tags: [Obat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Data obat ditemukan
 */
// GET OBAT BY ID
router.get("/:id", obatController.getById);

/**
 * @swagger
 * /obat:
 *   post:
 *     summary: Menambahkan data obat
 *     tags: [Obat]
 *     responses:
 *       201:
 *         description: Data obat berhasil ditambahkan
 */
// CREATE OBAT
router.post("/", obatController.create);

/**
 * @swagger
 * /obat/{id}:
 *   put:
 *     summary: Mengubah data obat
 *     tags: [Obat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Data obat berhasil diperbarui
 */
// UPDATE OBAT
router.put("/:id", obatController.update);

/**
 * @swagger
 * /obat/{id}:
 *   delete:
 *     summary: Menghapus data obat
 *     tags: [Obat]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Data obat berhasil dihapus
 */
// DELETE OBAT
router.delete("/:id", obatController.destroy);

export default router;