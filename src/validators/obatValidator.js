import Joi from "joi";

const obatValidationSchema = Joi.object({

  // Validasi nama obat
  nama_obat: Joi.string().required().max(100).messages({
    "string.base": "Nama obat harus berupa string",
    "string.empty": "Nama obat tidak boleh kosong",
    "string.max": "Nama obat maksimal 100 karakter",
    "any.required": "Nama obat wajib diisi",
  }),

  // Validasi dosis
  dosis: Joi.string().required().max(50).messages({
    "string.base": "Dosis harus berupa string",
    "string.empty": "Dosis tidak boleh kosong",
    "string.max": "Dosis maksimal 50 karakter",
    "any.required": "Dosis wajib diisi",
  }),

  // Validasi aturan pakai
  aturan_pakai: Joi.string().required().max(255).messages({
    "string.base": "Aturan pakai harus berupa string",
    "string.empty": "Aturan pakai tidak boleh kosong",
    "string.max": "Aturan pakai maksimal 255 karakter",
    "any.required": "Aturan pakai wajib diisi",
  }),

  // Validasi user_id
  user_id: Joi.number().integer().positive().required().messages({
    "number.base": "User ID harus berupa angka",
    "number.integer": "User ID harus berupa bilangan bulat",
    "number.positive": "User ID harus bernilai positif",
    "any.required": "User ID wajib diisi",
  }),

});

export { obatValidationSchema };