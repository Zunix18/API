import React, { useEffect, useState } from "react";
import { fetchPhotos } from "../api/photosApi";

function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(() => {
    const savedPage = localStorage.getItem("galleryPage");
    return savedPage ? Number(savedPage) : 1;
  });

  useEffect(() => {
    const loadPhotos = async () => {
      try {
        setLoading(true);
        const data = await fetchPhotos(page, 4);
        setPhotos(data);
      } catch (error) {
        console.error("Помилка:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPhotos();
    localStorage.setItem("galleryPage", page);
  }, [page]);

  const handleNext = () => {
    setPage((prev) => prev + 1);
  };

  const handlePrev = () => {
    setPage((prev) => (prev > 1 ? prev - 1 : 1));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Галерея фото</h1>

      <div style={styles.buttons}>
        <button onClick={handlePrev} style={styles.button}>
          Попередні
        </button>

        <span style={styles.page}>Сторінка: {page}</span>

        <button onClick={handleNext} style={styles.button}>
          Наступні
        </button>
      </div>

      {loading ? (
        <p style={styles.loading}>Завантаження...</p>
      ) : (
        <div style={styles.gallery}>
          {photos.map((photo) => (
            <div key={photo.id} style={styles.card}>
              <img
                src={photo.download_url}
                alt={photo.author}
                style={styles.image}
              />
              <p style={styles.author}>Автор: {photo.author}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    marginBottom: "20px",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
  page: {
    fontSize: "18px",
    fontWeight: "bold",
  },
  loading: {
    fontSize: "20px",
    color: "#555",
  },
  gallery: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  author: {
    marginTop: "10px",
    fontWeight: "bold",
  },
};

export default Gallery;