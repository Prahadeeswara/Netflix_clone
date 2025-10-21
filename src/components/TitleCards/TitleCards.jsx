import React, { useEffect, useState } from "react";
import axios from "axios";
import "./TitleCards.css";

const TitleCards = ({ title , category }) => {
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(true);

  // IMDb Most Popular Titles API
  const url = `https://imdb232.p.rapidapi.com/api/title/${category ? category : "get-most-popular"}`;
  const options = {
    params: { limit: "20" },
    headers: {
      "x-rapidapi-key": "2e3a02254bmsh088e8b99f33ecbfp19e023jsnc6547314f850",
      "x-rapidapi-host": "imdb232.p.rapidapi.com",
    },
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(url, options);
        console.log("IMDb API response:", response.data);

        // Safely get edges array
        const edges = response.data?.data?.topMeterTitles?.edges || [];

        // Map titles and images
        const titlesAndImages = edges.map(edge => {
          const node = edge.node;
          return {
            title: node.titleText?.text || node.originalTitleText?.text || "No Title",
            image: node.primaryImage?.url || "No Image",
          };
        });

        setApiData(titlesAndImages); // ✅ set state to render UI
        setLoading(false);

      } catch (error) {
        console.error("Error fetching IMDb data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="title-cards">
      <h2>{title || "Top Trending on IMDb"}</h2>
      <div className="card-list">
        {loading ? (
          <p>Loading...</p>
        ) : (
          apiData.map((card, index) => (
            <div className="card" key={index}>
              <img src={card.image} alt={card.title} className="card-image" />
              <p className="card-title">{card.title}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TitleCards;
