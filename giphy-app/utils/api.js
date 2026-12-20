import axios from 'axios'

const searchGifs = (query) => {
  // API key
  const key = import.meta.env.VITE_API_KEY
  // base URL
  const baseUrl = "https://api.giphy.com/v1/gifs/search"
  // limit
  const limit = 30
  // API request URL
  const reqUrl = `${baseUrl}?api_key=${key}&q=${query}&limit=${limit}&rating=G`
  // for debugging or Network error occurred
  // const jsonUrl = "http://localhost:1234/assets/response.json"

  return axios
    .get(reqUrl)
    .then(({ data: res }) => {
      return res.data
    })
}

export default searchGifs
