import React, { useState } from 'react';

const WithCarousel = (WrappedComponent, CARD_WIDTH) => {
  return function CarouselWrapper(props) {
    const [activeIndexes, setActiveIndexes] = useState(
      Array(props.data.length).fill(0)
    );
    const [likedStates, setLikedStates] = useState(
      Array(props.data.length).fill(false)
    );

    const handleScrollEnd = (e, cardIndex) => {
      if (!e || !e.nativeEvent) return;
      
      const offsetX = e.nativeEvent.contentOffset.x;
      const itemWidth = e.nativeEvent.layoutMeasurement.width;  // More reliable than CARD_WIDTH
      const index = Math.round(offsetX / itemWidth);  // Changed to Math.round for better accuracy

      setActiveIndexes((prev) => {
        const copy = [...prev];
        copy[cardIndex] = index;
        return copy;
      });
    };

    const toggleHeart = (cardIndex) => {
      setLikedStates((prev) => {
        const copy = [...prev];
        copy[cardIndex] = !copy[cardIndex];
        return copy;
      });
    };

    return (
      <WrappedComponent
        {...props}
        activeIndexes={activeIndexes}
        likedStates={likedStates}
        toggleHeart={toggleHeart}
        handleScrollEnd={handleScrollEnd}  // Passed to WrappedComponent
      />
    );
  };
};

export default WithCarousel;