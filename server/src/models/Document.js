import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    schemeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Scheme',
      required: true,
      index: true,
    },
    sourceTitle: {
      type: String,
      required: true,
      trim: true,
      maxlength: 250,
    },
    sourceUrl: {
      type: String,
      trim: true,
    },
    issuingAuthority: {
      type: String,
      trim: true,
      maxlength: 200,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    documentVersion: {
      type: String,
      trim: true,
      default: 'v1',
    },
    language: {
      type: String,
      enum: ['en', 'hi', 'hinglish', 'bilingual'],
      default: 'en',
    },
    status: {
      type: String,
      enum: ['uploaded', 'processing', 'needs_review', 'verified', 'failed', 'archived'],
      default: 'uploaded',
      index: true,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    verifiedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const Document = mongoose.model('Document', documentSchema);
