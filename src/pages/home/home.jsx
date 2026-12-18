import Greetings from "../../components/Greetings"
import Cards from "../../Components/Cards"
import { useState, useEffect } from "react"
import axios from "axios"

function Home() {
  const [data, setData] = useState(null)
  const baseUrl = "https://dragonball-api.com/api"

  const fetchData =async () => {
    try {
        const apiResponse = await axios.get(`${baseUrl}/characters`)
        console.log("Fetched data:", apiResponse)
        setData(apiResponse.data.items)
    
     }
     catch (error) {
     console.error("Error fetching data:", error)
     }
  }
      useEffect(() => {
    fetchData()
  }, [])
  return (
    <>
    <h1>Dragon Ball Characters</h1>

    <Cards dragonballData={data}/>
    </>
    
  )
}
export default Home 