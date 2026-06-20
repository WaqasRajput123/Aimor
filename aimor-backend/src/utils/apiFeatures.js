/**
 * APIFeatures — chainable Mongoose query builder.
 *
 * Usage:
 *   const features = new APIFeatures(Product.find(), req.query)
 *     .search()
 *     .filter()
 *     .sort()
 *     .paginate();
 *   const products = await features.query;
 */
class APIFeatures {
  /**
   * @param {mongoose.Query} query   - Mongoose query object (e.g. Model.find())
   * @param {object}         queryStr - req.query from Express
   */
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }

  // ─── Full-text search on name & description ────────────────────────────────
  search() {
    if (this.queryStr.keyword) {
      const keyword = {
        $or: [
          { name: { $regex: this.queryStr.keyword, $options: "i" } },
          { description: { $regex: this.queryStr.keyword, $options: "i" } },
        ],
      };
      this.query = this.query.find({ ...keyword });
    }
    return this;
  }

  // ─── Filter by category, price range, featured, etc. ─────────────────────
  filter() {
    // Clone query string and remove reserved fields
    const queryObj = { ...this.queryStr };
    const excludedFields = ["keyword", "page", "limit", "sort", "fields"];
    excludedFields.forEach((field) => delete queryObj[field]);

    // Convert comparison operators: gt → $gt, gte → $gte, lt → $lt, lte → $lte
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte)\b/g, (match) => `$${match}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  // ─── Sorting ───────────────────────────────────────────────────────────────
  sort() {
    if (this.queryStr.sort) {
      // Allow comma-separated sort fields: "price,-createdAt"
      const sortBy = this.queryStr.sort.split(",").join(" ");
      this.query = this.query.sort(sortBy);
    } else {
      // Default: newest first
      this.query = this.query.sort("-createdAt");
    }
    return this;
  }

  // ─── Pagination ────────────────────────────────────────────────────────────
  paginate() {
    const page = parseInt(this.queryStr.page, 10) || 1;
    const limit = parseInt(this.queryStr.limit, 10) || 12;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

export default APIFeatures;
