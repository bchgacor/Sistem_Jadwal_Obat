import obatModel from "../models/obatModel.js";
import validator from "../validators/validator.js";
import { obatValidationSchema } from "../validators/obatValidator.js";

// ── GET ALL ──────────────────────────────────────────────
const getAll = async (req, res) => {
  try {

    const obat = await obatModel.getAll();

    if (!obat || obat.length === 0)
      return res.status(404).json({
        error: "Data obat tidak ditemukan"
      });

    return res.status(200).json({
      status: true,
      message: "berhasil",
      data: obat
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
        error: "ID obat harus berupa angka"
      });

    const obat = await obatModel.getById(id);

    if (!obat)
      return res.status(404).json({
        error: "Data obat tidak ditemukan"
      });

    return res.status(200).json({
      status: true,
      message: "berhasil",
      data: obat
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

    const { error, value } =
      validator(obatValidationSchema, body);

    if (error)
      return res.status(400).json({
        error: error
      });

    const obat = await obatModel.create(value);

    return res.status(201).json({
      status: true,
      message: "Obat berhasil ditambahkan",
      data: obat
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

    const obat = await obatModel.getById(id);

    if (!obat)
      return res.status(404).json({
        error: "Data obat tidak ditemukan"
      });

    const { error, value } =
      validator(obatValidationSchema, req.body);

    if (error)
      return res.status(400).json({
        error: error
      });

    const updatedObat =
      await obatModel.update(value, id);

    return res.status(200).json({
      status: true,
      message: "Obat berhasil diupdate",
      data: updatedObat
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

    const obat = await obatModel.getById(id);

    if (!obat)
      return res.status(404).json({
        error: "Data obat tidak ditemukan"
      });

    await obatModel.delete(id);

    return res.status(200).json({
      status: true,
      message: "Obat berhasil dihapus"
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