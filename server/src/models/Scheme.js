import mongoose from 'mongoose';

const isHttpUrl = (value) => {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const schemeSchema = new mongoose.Schema(
  {
    schemeCode: {
      type: String,
      required: [true, 'Scheme code is required'],
      unique: true,
      uppercase: true,
      trim: true,
      minlength: 2,
      maxlength: 60,
    },
    name: {
      type: String,
      required: [true, 'Scheme name is required'],
      trim: true,
      minlength: 3,
      maxlength: 200,
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
      maxlength: 1000,
    },
    ministry: {
      type: String,
      required: [true, 'Ministry or department is required'],
      trim: true,
      maxlength: 150,
    },
    level: {
      type: String,
      required: true,
      enum: ['central', 'state'],
    },
    applicableStates: {
      type: [String],
      default: ['ALL'],
    },
    categories: {
      type: [String],
      default: [],
    },
    benefitsSummary: {
      type: String,
      required: [true, 'Benefits summary is required'],
      trim: true,
      maxlength: 2000,
    },
    officialWebsiteUrl: {
      type: String,
      trim: true,
      validate: {
        validator: isHttpUrl,
        message: 'officialWebsiteUrl must be a valid http/https URL',
      },
    },
    applicationUrl: {
      type: String,
      trim: true,
      validate: {
        validator: isHttpUrl,
        message: 'applicationUrl must be a valid http/https URL',
      },
    },
    sourceStatus: {
      type: String,
      enum: ['demo', 'pending_verification', 'verified'],
      default: 'pending_verification',
    },
    effectiveFrom: {
      type: Date,
      default: null,
    },
    effectiveTo: {
      type: Date,
      default: null,
    },
    lastVerifiedAt: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ['draft', 'review', 'published', 'archived'],
      default: 'draft',
      index: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

schemeSchema.index({ name: 'text', shortDescription: 'text', ministry: 'text' });

export const Scheme = mongoose.model('Scheme', schemeSchema);
