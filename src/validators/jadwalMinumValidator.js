import Joi from "joi";

const jadwalMinumValidationSchema = Joi.object({

  // Validasi hari
  hari: Joi.string().required().max(50).messages({
    "string.base": "Hari harus berupa string",
    "string.empty": "Hari tidak boleh kosong",
    "string.max": "Hari maksimal 50 karakter",
    "any.required": "Hari wajib diisi",
  }),

  // Validasi jam minum
  jam_minum: Joi.string().required().max(20).messages({
    "string.base": "Jam minum harus berupa string",
    "string.empty": "Jam minum tidak boleh kosong",
    "string.max": "Jam minum maksimal 20 karakter",
    "any.required": "Jam minum wajib diisi",
  }),

  // Validasi obat_id
  obat_id: Joi.number().integer().positive().required().messages({
    "number.base": "Obat ID harus berupa angka",
    "number.integer": "Obat ID harus berupa bilangan bulat",
    "number.positive": "Obat ID harus bernilai positif",
    "any.required": "Obat ID wajib diisi",
  }),

});

export { jadwalMinumValidationSchema };