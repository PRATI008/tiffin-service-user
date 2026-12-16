import { useEffect, useState } from "react";
import "../component/CSS/Review.css";

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    image: "https://i.pravatar.cc/150?img=1",
    rating: 5,
    text: "Food bahut tasty tha aur delivery bhi time par mili. Service kaafi achhi hai."
  },
  {
    id: 2,
    name: "Rahul Verma",
    image: "https://i.pravatar.cc/150?img=2",
    rating: 5,
    text: "Ghar jaisa fresh food milta hai. Quality aur quantity dono bahut achhi hain."
  },
  {
    id: 3,
    name: "Anjali Singh",
    image: "https://i.pravatar.cc/150?img=3",
    rating: 4,
    text: "Taste really good tha. Packaging bhi clean aur professional thi."
  },
  {
    id: 4,
    name: "Aman Gupta",
    image: "https://i.pravatar.cc/150?img=4",
    rating: 5,
    text: "Daily lunch ke liye perfect service hai. Highly recommended!"
  },
  {
    id: 5,
    name: "Neha Mishra",
    image: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    text: "Food fresh aur tasty tha. Mujhe service bahut pasand aayi."
  },
  {
    id: 6,
    name: "Rohit Singh",
    image: "https://i.pravatar.cc/150?img=6",
    rating: 4,
    text: "Affordable price me achha homemade food mil raha hai."
  }
];

function Reviews() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const review = reviews[current];

  return (
    <section className="reviews-section">

      <h2>What Our Customers Say</h2>

      <div className="reviews-scroll-track">
        {reviews.map((item, idx) => (
          <div key={idx} className="review-card">
            <img
              src={item.image}
              alt={item.name}
              className="review-image"
            />
            <h3>{item.name}</h3>
            <div className="stars">
              {"★".repeat(item.rating)}
            </div>
            <p>
              "{item.text}"
            </p>
          </div>
        ))}
      </div>

      <div className="review-dots">
        {reviews.map((_, index) => (
          <span
            key={index}
            className={index === current ? "active" : ""}
          ></span>
        ))}
      </div>

    </section>
  );
}

export default Reviews;