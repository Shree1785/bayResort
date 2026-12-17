import { useEffect } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Lightbox = ({ image, onClose, onNext, onPrev }) => {

  useEffect(() => {
    const handleKeyDown = (e) => {

      if (e.key === "Escape") {
        onClose();
      }

      if (e.key === "ArrowRight") {
        onNext();
      }

      if (e.key === "ArrowLeft") {
        onPrev();
      }

    };

    window.addEventListener("keydown", handleKeyDown);

    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };

  }, [onClose, onNext, onPrev]);

  return (

    <div
      className="lightbox"
      onClick={onClose}
    >

      <button
        className="close-btn"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
      >
        <FaTimes />
      </button>

      <button
        className="prev-btn"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
      >
        <FaChevronLeft />
      </button>

      <img
        src={image}
        alt="Gallery"
        className="lightbox-image"
        onClick={(e) => e.stopPropagation()}
      />

      <button
        className="next-btn"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
      >
        <FaChevronRight />
      </button>

    </div>

  );
};

export default Lightbox;