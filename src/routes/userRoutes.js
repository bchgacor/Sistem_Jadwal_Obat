import express from "express";
import userController from "../controllers/userController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Manajemen Data User
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Menampilkan semua user
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Berhasil menampilkan data user
 */
// GET ALL USER
router.get("/", userController.getAll);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Menampilkan user berdasarkan ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Data user ditemukan
 */
// GET USER BY ID
router.get("/:id", userController.getById);

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Menambahkan user baru
 *     tags: [Users]
 *     responses:
 *       201:
 *         description: User berhasil ditambahkan
 */
// CREATE USER
router.post("/", userController.create);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Mengubah data user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User berhasil diperbarui
 */
// UPDATE USER
router.put("/:id", userController.update);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Menghapus user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User berhasil dihapus
 */
// DELETE USER
router.delete("/:id", userController.destroy);

export default router;