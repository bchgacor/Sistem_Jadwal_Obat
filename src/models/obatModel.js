import { prismaClient } from "../database/dbConfig.js";

const obatModel = {

  // Mengambil seluruh data obat
  getAll: async () => {

    return await prismaClient.obat.findMany({

      select: {

        id: true,
        nama_obat: true,
        dosis: true,
        aturan_pakai: true,

        // Menampilkan pemilik obat
        users: {
          select: {
            id: true,
            nama: true
          }
        },

        // Menampilkan jadwal minum obat
        jadwal_minum: {
          select: {
            id: true,
            hari: true,
            jam_minum: true
          }
        }

      }

    });

  },

  // Mengambil satu data obat
  getById: async (id) => {

    return await prismaClient.obat.findUnique({

      where: {
        id: Number(id)
      },

      select: {

        id: true,
        nama_obat: true,
        dosis: true,
        aturan_pakai: true,

        users: {
          select: {
            id: true,
            nama: true
          }
        },

        jadwal_minum: {
          select: {
            id: true,
            hari: true,
            jam_minum: true
          }
        }

      }

    });

  },

  // Menambah obat
  create: async (data) => {

    return await prismaClient.obat.create({

      data: {

        nama_obat: data.nama_obat,
        dosis: data.dosis,
        aturan_pakai: data.aturan_pakai,
        user_id: Number(data.user_id)

      }

    });

  },

  // Update obat
  update: async (data, id) => {

    return await prismaClient.obat.update({

      where: {
        id: Number(id)
      },

      data: {

        nama_obat: data.nama_obat,
        dosis: data.dosis,
        aturan_pakai: data.aturan_pakai,
        user_id: Number(data.user_id)

      }

    });

  },

  // Hapus obat
  delete: async (id) => {

    return await prismaClient.obat.delete({

      where: {
        id: Number(id)
      }

    });

  }

};

export default obatModel;