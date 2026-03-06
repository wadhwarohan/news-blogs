const mongoose = require('mongoose')
const slugify = require('slugify')

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    description: {
      type: String
    },
    slug: {
      type: String,
      unique: true
    }
  },
  { timestamps: true }   // ✅ CORRECT WAY
)

// Auto-generate slug safely
categorySchema.pre('validate', async function(next) {
    if (this.name) {
        this.slug = slugify(this.name, { lower: true });
    }              
});


module.exports = mongoose.model('Category', categorySchema)
