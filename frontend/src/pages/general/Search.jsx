import React, { useState } from 'react'
import axios from 'axios'
import '../../styles/search.css'
import ReelFeed from '../../components/ReelFeed'

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [results, setResults] = useState([])
  const [searched, setSearched] = useState(false)
  const [activeTab, setActiveTab] = useState('food')

  const mockFoodResults = [
    {
      _id: '1',
      video: 'https://via.placeholder.com/400x600?text=Biryani',
      description: 'Delicious Hyderabadi Biryani with basmati rice and spices',
      likeCount: 245,
      savesCount: 89,
      commentsCount: 12,
      foodPartner: { name: 'Spice Kitchen', _id: '1' }
    },
    {
      _id: '2',
      video: 'https://via.placeholder.com/400x600?text=Paneer+Tikka',
      description: 'Creamy Paneer Tikka cooked in tandoor with special marinade',
      likeCount: 189,
      savesCount: 67,
      commentsCount: 8,
      foodPartner: { name: 'Spice Kitchen', _id: '1' }
    },
    {
      _id: '3',
      video: 'https://via.placeholder.com/400x600?text=Fried+Rice',
      description: 'Authentic Chinese Style Fried Rice with vegetables and egg',
      likeCount: 312,
      savesCount: 124,
      commentsCount: 15,
      foodPartner: { name: 'Dragon Palace', _id: '2' }
    }
  ]

  const mockRestaurantResults = [
    {
      _id: '1',
      name: 'Spice Kitchen',
      cuisine: 'Indian',
      location: 'Downtown, New York'
    },
    {
      _id: '2',
      name: 'Dragon Palace',
      cuisine: 'Chinese',
      location: 'Chinatown, New York'
    },
    {
      _id: '3',
      name: 'Sakura Sushi',
      cuisine: 'Japanese',
      location: 'Midtown, New York'
    }
  ]

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setSearched(true)
    
    if (activeTab === 'food') {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/food/search?q=${searchQuery}`,
          { withCredentials: true }
        )
        setResults(response.data.foodItems || mockFoodResults)
      } catch (error) {
        console.error('Search error:', error)
        // Use mock data as fallback
        setResults(mockFoodResults)
      }
    } else {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/food-partner/search?q=${searchQuery}`,
          { withCredentials: true }
        )
        setResults(response.data || mockRestaurantResults)
      } catch (error) {
        console.error('Search error:', error)
        // Use mock data as fallback
        setResults(mockRestaurantResults)
      }
    }
  }

  return (
    <div className="search-container">
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          className="search-input"
          placeholder="Search food, restaurants..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-btn">Search</button>
      </form>

      <div className="search-tabs">
        <button
          className={`tab ${activeTab === 'food' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('food')
            setResults([])
            setSearched(false)
          }}
        >
          Food
        </button>
        <button
          className={`tab ${activeTab === 'restaurant' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('restaurant')
            setResults([])
            setSearched(false)
          }}
        >
          Restaurants
        </button>
      </div>

      <div className="search-results">
        {searched ? (
          results.length > 0 ? (
            activeTab === 'food' ? (
              <ReelFeed items={results} onLike={() => {}} onSave={() => {}} />
            ) : (
              <div className="restaurant-results">
                {results.map((restaurant) => (
                  <div key={restaurant._id} className="restaurant-card">
                    <h3>{restaurant.name}</h3>
                    <p>{restaurant.cuisine}</p>
                    <a href={`/food-partner/${restaurant._id}`}>View</a>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="no-results">No results found for "{searchQuery}"</div>
          )
        ) : (
          <div className="search-placeholder">Start searching for delicious food!</div>
        )}
      </div>
    </div>
  )
}

export default Search
