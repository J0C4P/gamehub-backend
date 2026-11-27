import mongoose from 'mongoose'
import { TIPOS_PERFIL } from '../utils/esrb.js'

const profileSchema = new mongoose.Schema(
  {
    // Dueño del perfil
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    nombre: { type: String, required: true, trim: true, maxlength: 30 },
    avatar: { type: String, default: '' },
    tipo: { type: String, enum: TIPOS_PERFIL, required: true },
  },
  {
    timestamps: true,
    // Define lo que sale en las respuestas JSON
    toJSON: {
      transform: (doc, ret) => ({
        id: ret._id,
        nombre: ret.nombre,
        avatar: ret.avatar,
        tipo: ret.tipo,
      }),
    },
  },
)

export default mongoose.model('Profile', profileSchema)
