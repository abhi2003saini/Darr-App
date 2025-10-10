import React, { useState } from 'react';
const WithCarousel = (WrappedComponent, CARD_WIDTH) => {
  // console.log('Wrapped c',WrappedComponent)
  return function CarouselWrapper(props) {
    const [activeIndexes, setActiveIndexes] = useState(
      Array(props.data.length).fill(0)
    );
    const [likedStates, setLikedStates] = useState(
      Array(props.data.length).fill(false)
    );

    const handleScrollEnd = (e, cardIndex) => {
      console.log('adflka',cardIndex)
      const offsetX = e.nativeEvent.contentOffset.x;
      const index = Math.round(offsetX / CARD_WIDTH);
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
        handleScrollEnd={handleScrollEnd}
      />
    );
  };
};

export default WithCarousel;
