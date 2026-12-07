import mongoose from "mongoose";

/**
 * Public website events (home + /events) — managed from CEO dashboard
 * and chapter president dashboard. `chapter` null = org-wide (CEO).
 */
const websiteEventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    date: { type: Date, required: true, index: true },
    location: { type: String, required: true, trim: true, maxlength: 120 },
    capacity: { type: String, default: "", trim: true, maxlength: 80 },
    description: { type: String, default: "", trim: true, maxlength: 1000 },
    /** Long text for the public event detail page */
    details: { type: String, default: "", trim: true, maxlength: 8000 },
    imageUrl: { type: String, default: "", trim: true },
    time: { type: String, default: "", trim: true, maxlength: 60 },
    published: { type: Boolean, default: true, index: true },
    sortOrder: { type: Number, default: 0 },
    /** null = org-wide; set when a chapter president posts */
    chapter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chapter",
      default: null,
      index: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true },
);

websiteEventSchema.index({ published: 1, date: 1 });
websiteEventSchema.index({ chapter: 1, date: 1 });

const WebsiteEvent = mongoose.model("WebsiteEvent", websiteEventSchema);
export default WebsiteEvent;
