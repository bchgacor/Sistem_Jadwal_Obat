import userModel from "../models/userModel.js";
import validator from "../validators/validator.js";
import { userValidationSchema } from "../validators/userValidator.js";

// ── GET ALL ──────────────────────────────────────────────
const getAll = async (req, res) => {
  try {

    const users = await userModel.getAll();

    if (!users || users.length === 0)
      return res.status(404).json({
        error: "Data user tidak ditemukan"
      });

    return res.status(200).json({
      status: true,
      message: "berhasil",
      data: users
    });

  } catch (error) {

    return res.status(500).json({
      error: error.message
    });

  }
};

// ── GET BY ID ────────────────────────────────────────────
const getById = async (req, res) => {
  try {

    const { id } = req.params;

    if (isNaN(id))
      return res.status(400).json({
        error: "ID user harus berupa angka"
      });

    const user = await userModel.getById(id);

    if (!user)
      return res.status(404).json({
        error: "Data user tidak ditemukan"
      });

    return res.status(200).json({
      status: true,
      message: "berhasil",
      data: user
    });

  } catch (error) {

    return res.status(500).json({
      error: error.message
    });

  }
};

// ── CREATE ───────────────────────────────────────────────
const create = async (req, res) => {
  try {

    const { body } = req;

    if (!body)
      return res.status(400).json({
        error: "Data tidak lengkap"
      });

    const { error, value } =
      validator(userValidationSchema, body);

    if (error)
      return res.status(400).json({
        error: error
      });

    const user = await userModel.create(value);

    return res.status(201).json({
      status: true,
      message: "User berhasil ditambahkan",
      data: user
    });

  } catch (error) {

    return res.status(500).json({
      error: error.message
    });

  }
};

// ── UPDATE ───────────────────────────────────────────────
const update = async (req, res) => {
  try {

    const { id } = req.params;

    if (isNaN(id))
      return res.status(400).json({
        error: "ID user harus berupa angka"
      });

    const user = await userModel.getById(id);

    if (!user)
      return res.status(404).json({
        error: "Data user tidak ditemukan"
      });

    const { error, value } =
      validator(userValidationSchema, req.body);

    if (error)
      return res.status(400).json({
        error: error
      });

    const updatedUser =
      await userModel.update(value, id);

    return res.status(200).json({
      status: true,
      message: "User berhasil diupdate",
      data: updatedUser
    });

  } catch (error) {

    return res.status(500).json({
      error: error.message
    });

  }
};

// ── DELETE ───────────────────────────────────────────────
const destroy = async (req, res) => {
  try {

    const { id } = req.params;

    const user = await userModel.getById(id);

    if (!user)
      return res.status(404).json({
        error: "Data user tidak ditemukan"
      });

    await userModel.delete(id);

    return res.status(200).json({
      status: true,
      message: "User berhasil dihapus"
    });

  } catch (error) {

    return res.status(500).json({
      error: error.message
    });

  }
};

export default {
  getAll,
  getById,
  create,
  update,
  destroy
};