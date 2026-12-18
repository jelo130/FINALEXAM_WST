
import { useState, useEffect } from 'react';
import axios from 'axios';
import Cards from '../../Components/Cards';

function Contact() {

  const [data, setData] = useState([]);

  const baseURL = "https://www.onepieceapi.com/api";

  const fetchingData = async () => {
    try {

      const response = await axios.get(`${baseURL}/characters?limit=50`);

      console.log("Fetched One Piece data:", response.data);

      const characters = Array.isArray(response.data)
        ? response.data
        : response.data.items || response.data.data || [];

      setData(characters);

    } catch (error) {
      console.error("Error fetching One Piece data:", error);
    }
  };

  useEffect(() => {
    fetchingData();
  }, []);

  return (
    <>
      <h1>One Piece Characters</h1>

      <Cards onePieceData={data} />
    </>
  );
}

export default Contact;
