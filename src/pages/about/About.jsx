
import { useState, useEffect } from 'react';
import axios from 'axios';
import Cards from '../../Components/Cards';

function About() {

  const [data, setData] = useState([]);

  const baseURL = "https://dattebayo-api.onrender.com";

  const fetchingData = async () => {
    try {

      const response = await axios.get(`${baseURL}/characters`);

      console.log("Fetched Naruto data:", response.data);

      setData(response.data.characters || []);

    } catch (error) {
      console.error("Error fetching Naruto data:", error);
    }
  };

  useEffect(() => {
    fetchingData();
  }, []);

  return (
    <>
      <h1>Naruto Characters</h1>

      <Cards narutoData={data} />
    </>
  );
}

export default About;
