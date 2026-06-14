import jadwalMinumModel from "../models/jadwalMinumModel.js";
import validator from "../validators/validator.js";
import { jadwalMinumValidationSchema } from "../validators/jadwalMinumValidator.js";

// ── GET ALL ──────────────────────────────────────────────
const getAll = async (req, res) => {
  try {

    // mengambil seluruh data jadwal minum
    const jadwalList =
      await jadwalMinumModel.getAll();

    // jika data kosong
    if (!jadwalList || jadwalList.length === 0)
      return res.status(404).json({
        error: "Data jadwal minum tidak ditemukan"
      });

    return res.status(200).json({
      status: true,
      message: "berhasil",
      data: jadwalList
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

    // mengambil parameter id dari URL
    const { id } = req.params;

    // validasi id
    if (isNaN(id))
      return res.status(400).json({
        error: "ID jadwal harus berupa angka"
      });

    // mencari data berdasarkan id
    const jadwal =
      await jadwalMinumModel.getById(id);

    // jika data tidak ditemukan
    if (!jadwal)
      return res.status(404).json({
        error: "Data jadwal minum tidak ditemukan"
      });

    return res.status(200).json({
      status: true,
      message: "berhasil",
      data: jadwal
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

    // cek body kosong
    if (!body)
      return res.status(400).json({
        error: "Data tidak lengkap"
      });

    // validasi data
    const { error, value } =
      validator(
        jadwalMinumValidationSchema,
        body
      );

    if (error)
      return res.status(400).json({
        error: error
      });

    // simpan data
    const jadwal =
      await jadwalMinumModel.create(value);

    return res.status(201).json({
      status: true,
      message: "Jadwal minum berhasil ditambahkan",
      data: jadwal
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

    // validasi id
    if (isNaN(id))
      return res.status(400).json({
        error: "ID jadwal harus berupa angka"
      });

    // cek data ada atau tidak
    const jadwal =
      await jadwalMinumModel.getById(id);

    if (!jadwal)
      return res.status(404).json({
        error: "Data jadwal minum tidak ditemukan"
      });

    // validasi data input
    const { error, value } =
      validator(
        jadwalMinumValidationSchema,
        req.body
      );

    if (error)
      return res.status(400).json({
        error: error
      });

    // update data
    const updatedJadwal =
      await jadwalMinumModel.update(
        value,
        id
      );

    return res.status(200).json({
      status: true,
      message: "Jadwal minum berhasil diupdate",
      data: updatedJadwal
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

    // validasi id
    if (isNaN(id))
      return res.status(400).json({
        error: "ID jadwal harus berupa angka"
      });

    // cek data ada atau tidak
    const jadwal =
      await jadwalMinumModel.getById(id);

    if (!jadwal)
      return res.status(404).json({
        error: "Data jadwal minum tidak ditemukan"
      });

    // hapus data
    await jadwalMinumModel.delete(id);

    return res.status(200).json({
      status: true,
      message: "Jadwal minum berhasil dihapus",
      data: {
        id: jadwal.id,
        hari: jadwal.hari,
        jam_minum: jadwal.jam_minum
      }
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