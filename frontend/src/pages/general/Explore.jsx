import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../../styles/explore.css'

const Explore = () => {
  const [foodPartners, setFoodPartners] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch food items and group by food partner
    axios.get("http://localhost:3000/api/food", { withCredentials: true })
      .then(response => {
        const foodItems = response.data.foodItems || []
        // Extract unique food partners from food items
        const uniquePartners = {}
        foodItems.forEach(item => {
          if (item.foodPartner && !uniquePartners[item.foodPartner._id]) {
            uniquePartners[item.foodPartner._id] = item.foodPartner
          }
        })
        setFoodPartners(Object.values(uniquePartners))
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching food partners:', error)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="explore-container">Loading...</div>

  return (
    <div className="explore-container">
      <div className="explore-header">
        <h1>Explore Restaurants</h1>
        <p>Discover amazing food partners</p>
      </div>

      <div className="foodpartner-grid">
        {foodPartners.length > 0 ? (
          foodPartners.map((partner) => (
            <div key={partner._id} className="foodpartner-card">
              <div className="foodpartner-image">
                <img src={partner.logo || 'placeholder.png'} alt={partner.name} />
              </div>
              <div className="foodpartner-info">
                <h3>{partner.name}</h3>
                <p className="cuisine">{partner.cuisine || 'Multi-cuisine'}</p>
                <p className="location">{partner.location || 'Location'}</p>
                <a href={`/food-partner/${partner._id}`} className="view-btn">View Menu</a>
              </div>
            </div>
          ))
        ) : (
          <div className="no-data">No restaurants found</div>
        )}
      </div>
    </div>
  )
}

export default Explore
