
import "../styles/profreview.css";

const videos = [
  {
    img: "/images/review1.jpg",
    alt: "Pass a Prop Firm review video thumbnail",
    link: "https://www.youtube.com/watch?v=S71Sq3tvFBc",
  },
  {
    img: "/images/review2.jpg",
    alt: "forexacore smash 200k challenge video thumbnail",
    link: "https://www.youtube.com/playlist?list=PLKVhG9CW7OB4vYQc3uB8rqADKlT7csdt1",
  },
  {
    img: "/images/review3.jpg",
    alt: "forexacore video unavailable thumbnail",
    link: "https://www.youtube.com/results?search_query=forexacore+Petko+Aleksandrov",
  },
  {
    img: "/images/review4.jpg",
    alt: "forexacore works review video thumbnail",
    link: "https://www.youtube.com/watch?v=fuv4EsqW0pQ",
  },
];

export default function ProfReview() {
  return (
    <section className="prof-review">
      <h2>Professional Reviews</h2>

      <div className="video-row">
        {videos.map((video, index) => (
          <a
            href={video.link}
            target="_blank"
            rel="noopener noreferrer"
            className="video-card"
            key={index}
          >
            <img src={video.img} alt={video.alt} />

            <span className="play-btn">▶</span>
          </a>
        ))}
      </div>

      
    </section>
  );
}