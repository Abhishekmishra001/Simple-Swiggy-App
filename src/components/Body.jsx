import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import useOnlineStatus from "../utils/useOnline";

const Body = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredres, setFilteredRes] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const online = useOnlineStatus();

  if (online === false) {
    return <h1>You are offline , please connect to internet</h1>;
  }
  //  console.log("rendered")
  async function fetchData() {
    try {
      const response = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.5355161&lng=77.3910265&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
      );

      const data = await response.json();

      const restaurantData =
        data?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants || [];

      setRestaurants(restaurantData);
      setAllRestaurants(restaurantData);
      setFilteredRes(restaurantData);
// console.log(restaurantData);


    } catch (error) {
      console.error("Error fetching Swiggy data:", error);
    }
  }

  return (
    <div className="body">
      <div className="filter">
        <div>
          <div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              onClick={() => {
                console.log(search);

                const filteredRes = restaurants.filter((res) =>
                  res.info?.name?.toLowerCase().includes(search.toLowerCase())
                 
                );
                setFilteredRes(filteredRes);
              }}
              
            >
              Search
            </button>
          </div>
        </div>

        <button
          className="filter-btn"
          onClick={() => {
            const filtered = allRestaurants.filter(
              (res) => res.info.avgRating > 4
            );
            setRestaurants(filtered);
          }}
        >
          Top Rated Restaurants
        </button>
      </div>

      <div className="res-container">
        {restaurants.length === 0 ? (
          <Shimmer />
        ) : (
          filteredres.map((res) => (
            <RestaurantCard
              key={res.info?.id}
              resImage={res.info?.cloudinaryImageId}
              resName={res.info.name}
              cousine={res.info.cuisines.join(", ")}
              stars={res.info.avgRating}
              timeTake={res.info.sla.deliveryTime}
              
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Body;
