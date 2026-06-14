import { prismaClient } from "../database/dbConfig.js";

const jadwalMinumModel = {

  // Mengambil seluruh data jadwal
  getAll: async () => {

    return await prismaClient.jadwalMinum.findMany({

      select: {

        id: true,
        hari: true,
        jam_minum: true,

        // Menampilkan informasi obat
        obat: {
          select: {
            id: true,
            nama_obat: true,
            dosis: true
          }
        }

      }

    });

  },

  // Mengambil jadwal berdasarkan id
  getById: async (id) => {

    return await prismaClient.jadwalMinum.findUnique({

      where: {
        id: Number(id)
      },

      select: {

        id: true,
        hari: true,
        jam_minum: true,

        obat: {
          select: {
            id: true,
            nama_obat: true,
            dosis: true
          }
        }

      }

    });

  },

  // Menambah jadwal minum obat
  create: async (data) => {

    return await prismaClient.jadwalMinum.create({

      data: {

        hari: data.hari,
        jam_minum: data.jam_minum,
        obat_id: Number(data.obat_id)

      }

    });

  },

  // Mengubah jadwal minum
  update: async (data, id) => {

    return await prismaClient.jadwalMinum.update({

      where: {
        id: Number(id)
      },

      data: {

        hari: data.hari,
        jam_minum: data.jam_minum,
        obat_id: Number(data.obat_id)

      }

    });

  },

  // Menghapus jadwal minum
  delete: async (id) => {

    return await prismaClient.jadwalMinum.delete({

      where: {
        id: Number(id)
      }

    });

  }

};

export default jadwalMinumModel;