import { useEffect, useState } from "react";
import axios from "../utils/axios";
import Link from "next/link";

export default function Tours() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  /* =====================
     LOAD TOURS
  ===================== */
  useEffect(() => {
    axios.get("/tours")
      .then(res => setTours(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p style={{ padding: "40px" }}>Loading tours...</p>;
  }

  return (
    <section id="tours" style={{ padding: "40px" }}>
      <h2>🌍 Popular Tours</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px"
        }}
      >
        {tours.map(tour => (
          <div
            key={tour._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              overflow: "hidden"
            }}
          >
            <img
              src={tour.image}
              alt={tour.title}
              style={{ width: "100%", height: "180px", objectFit: "cover" }}
            />

            <div style={{ padding: "15px" }}>
              <h3>{tour.title}</h3>
              <p style={{ fontSize: "14px" }}>{tour.description}</p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "10px"
                }}
              >
                <strong>₹{tour.price}</strong>

                <Link href={`/book?tourId=${tour._id}`}>
                  <button
                    style={{
                      padding: "6px 12px",
                      background: "#00bcd4",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer"
                    }}
                  >
                    Book Now
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
