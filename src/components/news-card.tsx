import React, { useState, useEffect, useRef } from "react";
import { newsItems } from "../data";

const NewsCard: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const timerRef = useRef<number | null>(null);

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % newsItems.length);
    }, 5000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const goToSlide = (index: number) => {
    const normalizedIndex =
      ((index % newsItems.length) + newsItems.length) % newsItems.length;
    setCurrentIndex(normalizedIndex);
    resetTimer();
  };

  const handleDotClick = (index: number) => {
    goToSlide(index);
  };

  const handleCardClick = (index: number) => {
    if (index !== currentIndex) {
      goToSlide(index);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setStartX(e.clientX);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - startX;
    setTranslateX(diff);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const diff = e.touches[0].clientX - startX;
    setTranslateX(diff);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const threshold = 50;
    if (translateX > threshold) {
      goToSlide(currentIndex - 1);
    } else if (translateX < -threshold) {
      goToSlide(currentIndex + 1);
    }

    setTranslateX(0);
    resetTimer();
  };

  const getCardPosition = (cardIndex: number) => {
    const prevIndex = (currentIndex - 1 + newsItems.length) % newsItems.length;
    const nextIndex = (currentIndex + 1) % newsItems.length;

    if (cardIndex === currentIndex) return "center";
    if (cardIndex === prevIndex) return "left";
    if (cardIndex === nextIndex) return "right";
    return "hidden";
  };

  return (
    <div className="flex flex-col justify-center gap-4">
      <h2 className="text-lg font-bold text-gray-900 ">PCS News</h2>
      <div className="w-full items-center">
        <div
          className="relative h-41 mb-6"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleDragEnd}
        >
          {newsItems.map((card, index) => {
            const position = getCardPosition(index);
            if (position === "hidden") return null;

            let transformValue = "0%";
            let zIndexValue = 10;
            let cursor = "grab";

            if (position === "left") {
              transformValue = "-97%";
              zIndexValue = 5;
              cursor = "pointer";
            } else if (position === "right") {
              transformValue = "97%";
              zIndexValue = 5;
              cursor = "pointer";
            } else if (position === "center") {
              cursor = isDragging ? "grabbing" : "grab";
            }

            const dragOffsetPercent = isDragging ? (translateX / 400) * 100 : 0;

            return (
              <div
                key={card.id}
                className="absolute top-0 left-1/2 w-full transition-all duration-300 ease-out"
                style={{
                  transform: `translateX(calc(-50% + ${transformValue} + ${dragOffsetPercent}%)) scale(${1})`,
                  zIndex: zIndexValue,
                  cursor: cursor,
                  height: "164px",
                }}
                onClick={() => handleCardClick(index)}
              >
                <div className="bg-white rounded-2xl shadow-lg px-6 py-4 h-full flex flex-col mx-3 border border-gray-200 ">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={card.avatar}
                        alt={`Avatar ${card.author}`}
                        className="w-8 h-8 rounded-full"
                      />
                      <div>
                        <h3 className="text-red-500 font-semibold text-sm">
                          {card.author}
                        </h3>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-gray-900 font-medium text-xs">
                        {card.day}
                      </p>
                      <p className="text-gray-900 text-xs">{card.date}</p>
                    </div>
                  </div>

                  <div>
                    {card.content.map((item, idx) => (
                      <p key={idx} className="text-gray-900 text-sm">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center gap-2 fixed-dots">
          {newsItems.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                index === currentIndex ? "bg-red-500" : "bg-gray-300"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
