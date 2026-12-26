import React from 'react';
import { Star } from 'lucide-react';
import { travelerReviews } from '../data/packages';
import { siteConfig } from '../data/siteConfig';

export const TravelerReviews: React.FC = () => {
  return (
    <section id="reviews" className="py-14 lg:py-20 bg-white border-y border-[#e2dfd7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#165a51] block mb-2">
              Real Traveler Stories
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0b2b26]">
              Loved by Indian Travelers
            </h2>
          </div>

          {/* Google Rating Strip */}
          <div className="inline-flex items-center gap-3 bg-[#f9f8f4] border border-[#e2dfd7] rounded-full px-5 py-2.5 self-start md:self-auto">
            <div className="flex items-center gap-0.5 text-[#e06d3b]">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-sm font-semibold text-[#0b2b26] tabular-nums">
              {siteConfig.googleRating} based on {siteConfig.verifiedTravelersCount} verified travelers
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {travelerReviews.map((review) => (
            <article
              key={review.id}
              className="bg-[#f9f8f4] border border-[#e2dfd7] rounded-[12px] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#e06d3b] mb-4">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-[#2d3b38] leading-relaxed mb-6">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#e2dfd7]">
                <div className="w-10 h-10 rounded-full bg-[#165a51] text-[#f9f8f4] font-bold text-sm flex items-center justify-center shrink-0">
                  {review.initials}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0b2b26] leading-tight">
                    {review.name}
                  </h3>
                  <p className="text-xs text-[#61736f] tabular-nums">
                    {review.tripName} &bull; {review.city}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
