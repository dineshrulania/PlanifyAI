import React from 'react'
import { Link } from 'react-router-dom'

function HotelRecom({trip}) {
  console.log(trip?.tripData);
  
  // Function to find the hotels array regardless of property name
  const getHotelsArray = () => {
    if (!trip?.tripData) return [];
    
    const tripData = trip.tripData;
    
    // List of possible property names for hotels
    const possibleKeys = ['hotels', 'hotelOptions', 'hotel', 'hotelLists', 'hotelList', 'hotelRecommendations'];
    
    // Check each possible key
    for (const key of possibleKeys) {
      if (tripData[key] && Array.isArray(tripData[key])) {
        return tripData[key];
      }
    }
    
    // If no match found, search for any property that looks like it contains hotel data
    for (const key in tripData) {
      if (key.toLowerCase().includes('hotel') && Array.isArray(tripData[key])) {
        return tripData[key];
      }
    }
    
    return [];
  };
  
  const hotelsArray = getHotelsArray();
  
  // If no hotels found, show a message instead of crashing
  if (hotelsArray.length === 0) {
    return (
      <div className='mt-[30px] flex flex-col'>
        <h2 className='font-bold text-[25px]'>Hotel Recommendation</h2>
        <p className='mt-[20px] text-gray-500'>No hotel recommendations available.</p>
      </div>
    );
  }
  
  return (
    <div className='mt-[30px] flex flex-col'>
      <h2 className='font-bold text-[25px]'>Hotel Recommendation</h2>
      <div className='mt-[20px] grid sm:grid-cols-2 gap-[20px] md:grid-cols-2 xl:grid-cols-3'>
        {hotelsArray.map((hotel, index) => (
          <Link 
            key={index}
            to={'https://www.google.com/maps/search/?api=1&query=' + hotel?.name + " " + hotel?.address} 
            target='_blank'
          >
            <div className='hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col gap-[5px]'>
              <img className='w-[300px] shadow-2xl rounded-2xl' src='/hotel3.jpg' alt={hotel?.name || 'Hotel'}/>
              <h2 className='font-medium'>{hotel?.name || 'Hotel Name Not Available'}</h2>
              <p className='text-gray-400 text-[13px]'>📍 {hotel?.address || 'Address not available'}</p>
              <p className='text-[14px]'>💰 {hotel?.price || 'Price not available'}</p>
              <p className='text-[14px]'>⭐ {hotel?.rating || 'Rating not available'}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default HotelRecom