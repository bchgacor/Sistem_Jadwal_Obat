import Joi from "joi";

const userValidationSchema = Joi.object({

  // Validasi nama user
  nama: Joi.string().required().max(100).messages({
    "string.base": "Nama harus berupa string",
    "string.empty": "Nama tidak boleh kosong",
    "string.max": "Nama maksimal 100 karakter",
    "any.required": "Nama wajib diisi",
  }),

  // Validasi email
  email: Joi.string().email().required().max(100).messages({
    "string.base": "Email harus berupa string",
    "string.empty": "Email tidak boleh kosong",
    "string.email": "Format email tidak valid",
    "string.max": "Email maksimal 100 karakter",
    "any.required": "Email wajib diisi",
  }),

});

export { userValidationSchema };