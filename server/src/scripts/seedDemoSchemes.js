import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { env, validateEnv } from '../config/env.js';
import { Scheme } from '../models/Scheme.js';
import { User } from '../models/User.js';

const DEMO_SCHEMES = [
  {
    schemeCode: 'DEMO-OLD-AGE-PENSION',
    name: '[DEMO] Senior Citizen Monthly Pension Assistance',
    shortDescription:
      'DEMO record for local development. Illustrates monthly pension support for senior citizens aged 60+.',
    ministry: 'Ministry of Social Justice & Empowerment (DEMO)',
    level: 'central',
    applicableStates: ['ALL'],
    categories: ['Social Welfare & Pension'],
    benefitsSummary:
      'DEMO: Illustrative monthly financial assistance transferred to beneficiary bank account.',
    officialWebsiteUrl: 'https://www.myscheme.gov.in/',
    applicationUrl: 'https://www.myscheme.gov.in/',
    sourceStatus: 'demo',
    status: 'published',
  },
  {
    schemeCode: 'DEMO-HEALTH-COVER',
    name: '[DEMO] Family Health Insurance Protection Scheme',
    shortDescription:
      'DEMO record for local development. Illustrates cashless secondary and tertiary hospitalisation cover.',
    ministry: 'Ministry of Health & Family Welfare (DEMO)',
    level: 'central',
    applicableStates: ['ALL'],
    categories: ['Health & Wellness', 'Banking & Insurance'],
    benefitsSummary:
      'DEMO: Illustrative annual family health coverage at empanelled hospitals.',
    officialWebsiteUrl: 'https://www.myscheme.gov.in/',
    applicationUrl: 'https://www.myscheme.gov.in/',
    sourceStatus: 'demo',
    status: 'published',
  },
  {
    schemeCode: 'DEMO-FARMER-INCOME',
    name: '[DEMO] Small Farmer Direct Income Support',
    shortDescription:
      'DEMO record for local development. Illustrates seasonal income support for landholding farmer families.',
    ministry: 'Ministry of Agriculture & Farmers Welfare (DEMO)',
    level: 'central',
    applicableStates: ['Uttar Pradesh', 'Bihar', 'Maharashtra', 'Madhya Pradesh'],
    categories: ['Agriculture & Rural'],
    benefitsSummary:
      'DEMO: Illustrative annual installment support transferred directly to farmer bank accounts.',
    officialWebsiteUrl: 'https://www.myscheme.gov.in/',
    applicationUrl: 'https://www.myscheme.gov.in/',
    sourceStatus: 'demo',
    status: 'published',
  },
  {
    schemeCode: 'DEMO-STATE-SCHOLARSHIP',
    name: '[DEMO] State Higher Education Merit Scholarship',
    shortDescription:
      'DEMO draft record for local development. Only visible in Admin Dashboard until published.',
    ministry: 'State Department of Higher Education (DEMO)',
    level: 'state',
    applicableStates: ['Uttar Pradesh', 'Rajasthan'],
    categories: ['Education & Learning'],
    benefitsSummary: 'DEMO: Illustrative tuition fee reimbursement for eligible students.',
    officialWebsiteUrl: 'https://www.myscheme.gov.in/',
    applicationUrl: 'https://www.myscheme.gov.in/',
    sourceStatus: 'demo',
    status: 'draft',
  },
];

async function seedDemo() {
  if (env.isProduction || process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to run demo seed script in production environment.');
  }

  validateEnv();
  await connectDB(env.mongodbUri);

  let admin = await User.findOne({ role: { $in: ['admin', 'superadmin'] } });
  if (!admin) {
    const passwordHash = await bcrypt.hash('DemoAdmin@123', 10);
    admin = await User.create({
      name: 'Demo Admin',
      email: 'demo-admin@yojanamitra.local',
      passwordHash,
      role: 'admin',
      preferredLanguage: 'en',
    });
    console.log('Created local demo admin: demo-admin@yojanamitra.local (password: DemoAdmin@123)');
  }

  for (const item of DEMO_SCHEMES) {
    await Scheme.findOneAndUpdate(
      { schemeCode: item.schemeCode },
      { ...item, createdBy: admin._id },
      { upsert: true, new: true, runValidators: true }
    );
  }

  console.log(`Seeded ${DEMO_SCHEMES.length} clearly labelled DEMO schemes.`);
  await mongoose.disconnect();
}

seedDemo().catch(async (err) => {
  console.error('Demo seed failed:', err.message);
  await mongoose.disconnect();
  process.exit(1);
});
