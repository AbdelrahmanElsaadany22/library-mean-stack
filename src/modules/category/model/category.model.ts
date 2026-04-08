import mongoose, { Document, Schema } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema: Schema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    icon: {
      type: String,
      default: '📚',
    },
    color: {
      type: String,
      default: '#5d3a1a',
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const buildSlug = (name: string): string =>
  name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .replace(/-+/g, '-');

// Generate slug before Mongoose required validation runs.
categorySchema.pre('validate', function (next) {
  if (!this.slug && this.name) {
    this.slug = buildSlug(this.name as string);
  }
  next();
});

const CategoryModel = mongoose.model<ICategory>('Category', categorySchema);

export default CategoryModel;
