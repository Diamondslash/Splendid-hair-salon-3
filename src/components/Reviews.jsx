import { useState, useRef } from 'react';  // Not needed here, but kept if you add interactivity later
import { FaStar } from 'react-icons/fa';

const Reviews = () => {
    const reviews = [
        {
            name: 'Anonymous Customer',
            rating: 4,
            comment: "I had an amazing experience at Splendid African braiding salon! Deborah did an amazing job with my boho knotless braids! She listened, knew exactly what I wanted and delivered perfectly. The salon is clean and welcoming. Highly recommend!",
        },
        {
            name: 'Lovely Walls',
            rating: 5,
            comment: "She has good customer service. I will be returning. Thank you so much.",
        },
        {
            name: 'Marlo Torrence',
            rating: 5,
            comment: "This place has great service and nice people.",
        },
        {
            name: 'Anonymous Yelp Reviewer',
            rating: 3,
            comment: "Did a good job. You could tell that little to big efforts was put into making the hair. I recommend this place.",
        },
        {
            name: 'Anonymous Booksy Reviewer',
            rating: 4.8,
            comment: "Large knotless braids done perfectly. The salon is professional and efficient.",
        },
        {
            name: 'Sarah Johnson',
            rating: 5,
            comment: "My knotless braids came out beautiful! The staff is friendly and the service is fast.",
        },
        {
            name: 'Emily Davis',
            rating: 4,
            comment: "Good job on my box braids, but the wait time was a bit long.",
        },
        {
            name: 'Jessica Brown',
            rating: 5,
            comment: "Love my boho twists! Deborah is the best.",
        },
        {
            name: 'Ashley Wilson',
            rating: 3,
            comment: "The braids are okay, but the price is high for the quality.",
        },
        {
            name: 'Sophia Martinez',
            rating: 5,
            comment: "Perfect fulani braids! Highly recommend.",
        },
        {
            name: 'Isabella Taylor',
            rating: 4.5,
            comment: "Great service, clean salon, will come back.",
        },
        {
            name: 'Olivia Anderson',
            rating: 5,
            comment: "Tribal braids done to perfection.",
        },
        {
            name: 'Mia Thomas',
            rating: 2,
            comment: "Not satisfied with the styling, had to redo at home.",
        },
        {
            name: 'Ava Moore',
            rating: 5,
            comment: "Amazing customer service and beautiful hair.",
        },
        {
            name: 'Charlotte Jackson',
            rating: 4,
            comment: "Good, but could be faster.",
        },
        {
            name: 'Amelia White',
            rating: 5,
            comment: "Best hair braiding in Waukegan!",
        },
        {
            name: 'Harper Harris',
            rating: 4,
            comment: "Nice styles, friendly staff.",
        },
    ];

    return (
        <section id="reviews" className="py-20 bg-blue-50 text-blue-600"> {/* Light pink bg, blue text */}
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-zentry text-blue-700 mb-8 text-center">What Our Clients Say</h2>
                <p className="text-center mb-12 font-robert-regular">Hear from our satisfied customers about their experiences at Splendid African Hair Braiding.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-blue-200 p-6 rounded-lg shadow-md text-center">
                            <h3 className="text-xl font-robert-medium text-blue-800 mb-2">{review.name}</h3>
                            <div className="flex justify-center mb-4">
                                {[...Array(5)].map((star, i) => (
                                    <FaStar key={i} size={20} color={i < Math.floor(review.rating) ? '#FFC107' : '#e4e5e9'} />
                                ))}
                            </div>
                            <p className="font-robert-regular">{review.comment}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;