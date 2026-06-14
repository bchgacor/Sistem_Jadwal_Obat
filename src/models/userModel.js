import { prismaClient } from "../database/dbConfig.js";

const userModel = {

  // Mengambil seluruh data user
  getAll: async () => {
    return await prismaClient.users.findMany({
      select: {
        id: true,
        nama: true,
        email: true,

        // Menampilkan data obat milik user
        obat: {
          select: {
            id: true,
            nama_obat: true
          }
        }
      }
    });
  },

  // Mengambil user berdasarkan id
  getById: async (id) => {
    return await prismaClient.users.findUnique({

      where: {
        id: Number(id)
      },

      select: {
        id: true,
        nama: true,
        email: true,

        obat: {
          select: {
            id: true,
            nama_obat: true
          }
        }
      }

    });
  },

  // Menambahkan data user
  create: async (data) => {
    return await prismaClient.users.create({
      data: {
        nama: data.nama,
        email: data.email
      }
    });
  },

  // Mengubah data user
  update: async (data, id) => {
    return await prismaClient.users.update({

      where: {
        id: Number(id)
      },

      data: {
        nama: data.nama,
        email: data.email
      }

    });
  },

  // Menghapus data user
  delete: async (id) => {
    return await prismaClient.users.delete({

      where: {
        id: Number(id)
      }

    });
  }

};

export default userModel;