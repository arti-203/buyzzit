import React, { useState } from 'react';
import axios from 'axios';
import { StarIcon } from '@heroicons/react/24/solid';

const RatingForm = ({ userId, productId }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post('/api/ratings', {
        ratedUser: userId,
        product: productId,
        score: rating,
        comment
      });
      alert('Rating submitted successfully!');
      setRating(0);
      setComment('');
    } catch (error) {
      console.error('Rating submission failed:', error);
      alert('Failed to submit rating');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            type="button"
            key={star}
            onClick={() => setRating(star)}
            className={`h-8 w-8 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
          >
            <StarIcon className="w-full h-full" />
          </button>
        ))}
      </div>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write your review..."
        className="w-full p-2 border rounded h-24"
        maxLength={500}
      />

      <button
        type="submit"
        disabled={isSubmitting || rating === 0}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Rating'}
      </button>
    </form>
  );
};

export default RatingForm;