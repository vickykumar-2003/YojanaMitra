import mongoose from 'mongoose';

const familyMemberSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    relationship: {
      type: String,
      required: true,
      enum: ['self', 'mother', 'father', 'grandparent', 'spouse', 'child', 'other'],
    },
    label: {
      type: String,
      trim: true,
      maxlength: 80,
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [0, 'Age cannot be negative'],
      max: [120, 'Age must be 120 or less'],
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
      maxlength: 80,
    },
    annualFamilyIncome: {
      type: Number,
      required: [true, 'Annual family income is required'],
      min: [0, 'Income cannot be negative'],
    },
    occupation: {
      type: String,
      required: [true, 'Occupation is required'],
      trim: true,
      maxlength: 100,
    },
    // Opt-in sensitive/scheme-relevant attributes; never exposed publicly
    optionalAttributes: {
      gender: {
        type: String,
        enum: ['male', 'female', 'other', 'prefer_not_to_say'],
      },
      socialCategory: {
        type: String,
        enum: ['General', 'OBC', 'SC', 'ST', 'EWS'],
      },
      isBpl: {
        type: Boolean,
      },
      isDisabilityCertified: {
        type: Boolean,
      },
      isFarmer: {
        type: Boolean,
      },
    },
  },
  {
    timestamps: true,
  }
);

export const FamilyMember = mongoose.model('FamilyMember', familyMemberSchema);
