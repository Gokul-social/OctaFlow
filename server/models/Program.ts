import mongoose, { Schema, Document } from "mongoose";

export interface IProgram extends Document {
  programId: string;
  programName: string;
  output: number;
  capital: number;
  engagement: number;
  impactScore?: number;
  category: string;
  timestamp: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ProgramSchema = new Schema<IProgram>(
  {
    programId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    programName: {
      type: String,
      required: true,
    },
    output: {
      type: Number,
      required: true,
      default: 0,
    },
    capital: {
      type: Number,
      required: true,
      default: 0,
    },
    engagement: {
      type: Number,
      required: true,
      default: 0,
    },
    impactScore: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
ProgramSchema.index({ programId: 1 });
ProgramSchema.index({ timestamp: -1 });
ProgramSchema.index({ impactScore: -1 });

export const Program = mongoose.model<IProgram>("Program", ProgramSchema);

