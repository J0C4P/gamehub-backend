import mongoose from 'mongoose'
import { HORAS_JUGADAS } from '../utils/horas.js'

const reviewSchema = new mongoose.Schema(
  {
    profile: { type: mongoose.Schema.Types.ObjectId, ref: 'Profile', required: true },
    game: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true, index: true },
    puntuacion: { type: Number, required: true, min: 1, max: 5 },
    comentario: { type: String, default: '', trim: true, maxlength: 500 },
    horasJugadas: { type: String, enum: [...HORAS_JUGADAS, null], default: null },
  },
  { timestamps: true },
)

reviewSchema.index({ profile: 1, game: 1 }, { unique: true })

export default mongoose.model('Review', reviewSchema)
