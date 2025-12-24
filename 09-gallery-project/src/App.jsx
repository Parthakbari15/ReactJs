import React from "react";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import Card from "./components/Card";

const App = () => {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  useEffect(() => {
    getImages();
  }, [page]);
  const getImages = async () => {
    const response = await fetch(
      `https://picsum.photos/v2/list?page=${page}&limit=10`
    );
    const data = await response.json();
    setImages(data);
    console.log(data);
  };

  //Previous images
  const prevImagees = () => {
    if (page > 1) {
      setPage((prevPage) => prevPage - 1);
      setImages([]);
    }
  };
  //Next images
  const nextImages = () => {
    setPage((prevPage) => prevPage + 1);
    setImages([]);
  };

  //Display all images
  let allImagesData = (
    <h1 className="text-gray-400 text-xl absolute top-1/2 left-1/2">
      Loading....
    </h1>
  );
  if (images.length > 0) {
    allImagesData = images.map((image) => {
      return <Card userData={image} />;
    });
  }
  return (
    <div className="bg-black overflow-auto h-screen text-white">
      <div className=" flex flex-wrap gap-4 items-center justify-center   p-10 ">
        {allImagesData}
      </div>
      {images.length > 1 && (
        <div className="flex justify-center pb-20 gap-5 items-center">
          <button style={{opacity: page===1 ? 0.5 : 1}}
            onClick={prevImagees}
            className="bg-amber-400 px-10 py-2 rounded-2xl text-black font-semibold active:scale-90"
          >
            Prev
          </button>
          <h1 className="text-2xl" > Page: {page}</h1>
          <button
            onClick={nextImages}
            className="bg-amber-400 px-10 py-2 rounded-2xl text-black font-semibold active:scale-90"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
