// Configuration for Real Weather Tracking
const API_KEY = ""; // ☁️ Add your OpenWeatherMap API Key here for LIVE data

// Mock Weather Data (Fallback and Search Index)
const weatherData = {
    // Global Cities
    "new york": { city: "New York, NY, USA", temp: 24, condition: "Sunny Day", icon: "sunny", humidity: "45%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Light Rain", max: 18, min: 14, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 21, min: 16, icon: "cloudy" }, { day: "Sunday", cond: "Clear Sky", max: 26, min: 19, icon: "sunny" }] },
    "los angeles": { city: "Los Angeles, CA, USA", temp: 28, condition: "Sunny", icon: "sunny", humidity: "35%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 30, min: 18, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 29, min: 19, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 27, min: 18, icon: "cloudy" }] },
    "chicago": { city: "Chicago, IL, USA", temp: 18, condition: "Partly Cloudy", icon: "cloudy", humidity: "50%", wind: "25 km/h", forecast: [{ day: "Tomorrow", cond: "Cloudy", max: 15, min: 8, icon: "cloudy" }, { day: "Saturday", cond: "Rainy", max: 12, min: 10, icon: "rain" }, { day: "Sunday", cond: "Sunny", max: 19, min: 11, icon: "sunny" }] },
    "miami": { city: "Miami, FL, USA", temp: 31, condition: "Humid & Sunny", icon: "sunny", humidity: "75%", wind: "15 km/h", forecast: [{ day: "Tomorrow", cond: "Thunderstorm", max: 29, min: 25, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 30, min: 26, icon: "cloudy" }, { day: "Sunday", cond: "Sunny", max: 32, min: 27, icon: "sunny" }] },
    "london": { city: "London, Greater London, UK", temp: 15, condition: "Rainy Evening", icon: "rain", humidity: "82%", wind: "20 km/h", forecast: [{ day: "Tomorrow", cond: "Showers", max: 14, min: 10, icon: "rain" }, { day: "Saturday", cond: "Partly Cloudy", max: 17, min: 12, icon: "cloudy" }, { day: "Sunday", cond: "Sunny Spells", max: 19, min: 13, icon: "sunny" }] },
    "manchester": { city: "Manchester, Greater Manchester, UK", temp: 13, condition: "Overcast", icon: "cloudy", humidity: "85%", wind: "18 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 11, min: 9, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 14, min: 8, icon: "cloudy" }, { day: "Sunday", cond: "Showers", max: 15, min: 10, icon: "rain" }] },
    "edinburgh": { city: "Edinburgh, Scotland, UK", temp: 11, condition: "Mist", icon: "fog", humidity: "88%", wind: "22 km/h", forecast: [{ day: "Tomorrow", cond: "Showers", max: 10, min: 6, icon: "rain" }, { day: "Saturday", cond: "Clear Sky", max: 13, min: 5, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 14, min: 7, icon: "cloudy" }] },
    "tokyo": { city: "Tokyo, Kanto, JP", temp: 19, condition: "Mostly Cloudy", icon: "cloudy", humidity: "55%", wind: "15 km/h", forecast: [{ day: "Tomorrow", cond: "Partly Cloudy", max: 20, min: 14, icon: "cloudy" }, { day: "Saturday", cond: "Sunny", max: 22, min: 16, icon: "sunny" }, { day: "Sunday", cond: "Rainy", max: 17, min: 12, icon: "rain" }] },
    "osaka": { city: "Osaka, Kansai, JP", temp: 21, condition: "Clear Sky", icon: "sunny", humidity: "45%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 23, min: 15, icon: "sunny" }, { day: "Saturday", cond: "Partly Cloudy", max: 24, min: 16, icon: "cloudy" }, { day: "Sunday", cond: "Cloudy", max: 22, min: 15, icon: "cloudy" }] },
    "seoul": { city: "Seoul, Gyeonggi, KR", temp: 16, condition: "Pleasant", icon: "sunny", humidity: "40%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 18, min: 9, icon: "sunny" }, { day: "Saturday", cond: "Cloudy", max: 17, min: 10, icon: "cloudy" }, { day: "Sunday", cond: "Rainy", max: 14, min: 8, icon: "rain" }] },
    "busan": { city: "Busan, South Gyeongsang, KR", temp: 18, condition: "Sea Breeze", icon: "sunny", humidity: "60%", wind: "15 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 20, min: 12, icon: "sunny" }, { day: "Saturday", cond: "Partly Cloudy", max: 19, min: 13, icon: "cloudy" }, { day: "Sunday", cond: "Cloudy", max: 17, min: 11, icon: "cloudy" }] },
    "paris": { city: "Paris, Île-de-France, France", temp: 14, condition: "Cloudy", icon: "cloudy", humidity: "65%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 12, min: 8, icon: "rain" }, { day: "Saturday", cond: "Partly Cloudy", max: 15, min: 9, icon: "cloudy" }, { day: "Sunday", cond: "Sunny", max: 18, min: 10, icon: "sunny" }] },
    "berlin": { city: "Berlin, Berlin, Germany", temp: 12, condition: "Foggy", icon: "fog", humidity: "75%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Mostly Cloudy", max: 11, min: 6, icon: "cloudy" }, { day: "Saturday", cond: "Sunny", max: 14, min: 5, icon: "sunny" }, { day: "Sunday", cond: "Rainy", max: 10, min: 7, icon: "rain" }] },
    "sydney": { city: "Sydney, New South Wales, Australia", temp: 26, condition: "Sunny", icon: "sunny", humidity: "55%", wind: "18 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 28, min: 20, icon: "sunny" }, { day: "Saturday", cond: "Partly Cloudy", max: 25, min: 19, icon: "cloudy" }, { day: "Sunday", cond: "Showers", max: 22, min: 18, icon: "rain" }] },
    "toronto": { city: "Toronto, Ontario, Canada", temp: 8, condition: "Partly Cloudy", icon: "cloudy", humidity: "50%", wind: "22 km/h", forecast: [{ day: "Tomorrow", cond: "Snowy", max: 2, min: -5, icon: "snow" }, { day: "Saturday", cond: "Clear Sky", max: 5, min: -8, icon: "sunny" }, { day: "Sunday", cond: "Cloudy", max: 7, min: -2, icon: "cloudy" }] },
    "dubai": { city: "Dubai, Dubai, UAE", temp: 30, condition: "Sunny", icon: "sunny", humidity: "30%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 32, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 33, min: 23, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 31, min: 24, icon: "cloudy" }] },
    "singapore": { city: "Singapore, Singapore, Singapore", temp: 29, condition: "Humid & Rainy", icon: "rain", humidity: "85%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Showers", max: 30, min: 26, icon: "rain" }, { day: "Saturday", cond: "Rainy", max: 29, min: 25, icon: "rain" }, { day: "Sunday", cond: "Partly Cloudy", max: 31, min: 26, icon: "cloudy" }] },
    "rio de janeiro": { city: "Rio de Janeiro, Rio, Brazil", temp: 28, condition: "Sunny", icon: "sunny", humidity: "70%", wind: "15 km/h", forecast: [{ day: "Tomorrow", cond: "Hot", max: 32, min: 24, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 31, min: 23, icon: "sunny" }, { day: "Sunday", cond: "Cloudy", max: 27, min: 22, icon: "cloudy" }] },
    "moscow": { city: "Moscow, Moscow, Russia", temp: 4, condition: "Foggy", icon: "fog", humidity: "80%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Snowy", max: 0, min: -6, icon: "snow" }, { day: "Saturday", cond: "Mostly Cloudy", max: 2, min: -4, icon: "cloudy" }, { day: "Sunday", cond: "Sunny Spells", max: 5, min: -2, icon: "sunny" }] },
    "cairo": { city: "Cairo, Cairo, Egypt", temp: 26, condition: "Sunny", icon: "sunny", humidity: "25%", wind: "15 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 28, min: 18, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 29, min: 19, icon: "sunny" }, { day: "Sunday", cond: "Sunny", max: 27, min: 17, icon: "sunny" }] },
    "cape town": { city: "Cape Town, Western Cape, South Africa", temp: 22, condition: "Pleasant", icon: "sunny", humidity: "60%", wind: "25 km/h", forecast: [{ day: "Tomorrow", cond: "Partly Cloudy", max: 24, min: 16, icon: "cloudy" }, { day: "Saturday", cond: "Sunny", max: 26, min: 18, icon: "sunny" }, { day: "Sunday", cond: "Cloudy", max: 21, min: 15, icon: "cloudy" }] },

    // Indian Metros
    "mumbai": { city: "Mumbai, Maharashtra, India", temp: 32, condition: "Humid & Sunny", icon: "sunny", humidity: "70%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 34, min: 26, icon: "sunny" }, { day: "Saturday", cond: "Sunny Day", max: 33, min: 25, icon: "sunny" }, { day: "Sunday", cond: "Cloudy", max: 31, min: 24, icon: "cloudy" }] },
    "delhi": { city: "New Delhi, Delhi, India", temp: 28, condition: "Hazy Sunshine", icon: "sunny", humidity: "30%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 30, min: 18, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 31, min: 19, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 29, min: 20, icon: "cloudy" }] },
    "bangalore": { city: "Bangalore, Karnataka, India", temp: 22, condition: "Pleasant", icon: "cloudy", humidity: "50%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Light Showers", max: 24, min: 18, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 25, min: 19, icon: "cloudy" }, { day: "Sunday", cond: "Clear Sky", max: 27, min: 20, icon: "sunny" }] },
    "kolkata": { city: "Kolkata, West Bengal, India", temp: 30, condition: "Humid", icon: "cloudy", humidity: "75%", wind: "5 km/h", forecast: [{ day: "Tomorrow", cond: "Stormy", max: 28, min: 24, icon: "rain" }, { day: "Saturday", cond: "Rainy", max: 27, min: 23, icon: "rain" }, { day: "Sunday", cond: "Cloudy", max: 29, min: 25, icon: "cloudy" }] },
    "chennai": { city: "Chennai, Tamil Nadu, India", temp: 33, condition: "Hot & Sunny", icon: "sunny", humidity: "65%", wind: "15 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 34, min: 27, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 35, min: 28, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 33, min: 27, icon: "cloudy" }] },
    "hyderabad": { city: "Hyderabad, Telangana, India", temp: 29, condition: "Dry & Sunny", icon: "sunny", humidity: "35%", wind: "9 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 31, min: 21, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 32, min: 22, icon: "sunny" }, { day: "Sunday", cond: "Cloudy", max: 30, min: 21, icon: "cloudy" }] },
    "pune": { city: "Pune, Maharashtra, India", temp: 26, condition: "Cool Breeze", icon: "cloudy", humidity: "45%", wind: "11 km/h", forecast: [{ day: "Tomorrow", cond: "Partly Cloudy", max: 28, min: 18, icon: "cloudy" }, { day: "Saturday", cond: "Clear Sky", max: 29, min: 19, icon: "sunny" }, { day: "Sunday", cond: "Sunny", max: 30, min: 20, icon: "sunny" }] },
    "ahmedabad": { city: "Ahmedabad, Gujarat, India", temp: 34, condition: "Heatwave", icon: "sunny", humidity: "20%", wind: "7 km/h", forecast: [{ day: "Tomorrow", cond: "Scorching", max: 36, min: 25, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 37, min: 26, icon: "sunny" }, { day: "Sunday", cond: "Sunny Day", max: 35, min: 25, icon: "sunny" }] },
    "surat": { city: "Surat, Gujarat, India", temp: 33, condition: "Humid", icon: "sunny", humidity: "60%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 35, min: 26, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 34, min: 25, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 32, min: 24, icon: "cloudy" }] },
    "nagpur": { city: "Nagpur, Maharashtra, India", temp: 35, condition: "Dry Heat", icon: "sunny", humidity: "15%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Scorching", max: 38, min: 24, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 39, min: 25, icon: "sunny" }, { day: "Sunday", cond: "Sunny", max: 37, min: 23, icon: "sunny" }] },
    "indore": { city: "Indore, Madhya Pradesh, India", temp: 30, condition: "Clear Sky", icon: "sunny", humidity: "25%", wind: "9 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 32, min: 18, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 33, min: 19, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 31, min: 18, icon: "cloudy" }] },
    "kanpur": { city: "Kanpur, Uttar Pradesh, India", temp: 28, condition: "Hazy", icon: "cloudy", humidity: "40%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 31, min: 17, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 32, min: 18, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 29, min: 19, icon: "cloudy" }] },
    "visakhapatnam": { city: "Visakhapatnam, Andhra Pradesh, India", temp: 29, condition: "Coastal Breeze", icon: "sunny", humidity: "75%", wind: "15 km/h", forecast: [{ day: "Tomorrow", cond: "Humid", max: 31, min: 25, icon: "sunny" }, { day: "Saturday", cond: "Partly Cloudy", max: 30, min: 24, icon: "cloudy" }, { day: "Sunday", cond: "Light Rain", max: 28, min: 23, icon: "rain" }] },
    "kochi": { city: "Kochi, Kerala, India", temp: 30, condition: "Humid", icon: "rain", humidity: "85%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Heavy Rain", max: 28, min: 24, icon: "rain" }, { day: "Saturday", cond: "Showers", max: 29, min: 25, icon: "rain" }, { day: "Sunday", cond: "Cloudy", max: 31, min: 26, icon: "cloudy" }] },
    "coimbatore": { city: "Coimbatore, Tamil Nadu, India", temp: 27, condition: "Pleasant", icon: "sunny", humidity: "50%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 29, min: 20, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 30, min: 21, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 28, min: 19, icon: "cloudy" }] },
    "ludhiana": { city: "Ludhiana, Punjab, India", temp: 24, condition: "Clear", icon: "sunny", humidity: "35%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Partly Cloudy", max: 26, min: 12, icon: "cloudy" }, { day: "Saturday", cond: "Sunny", max: 27, min: 13, icon: "sunny" }, { day: "Sunday", cond: "Clear Sky", max: 25, min: 12, icon: "sunny" }] },
    "agra": { city: "Agra, Uttar Pradesh, India", temp: 30, condition: "Sunny", icon: "sunny", humidity: "30%", wind: "9 km/h", forecast: [{ day: "Tomorrow", cond: "Hot", max: 33, min: 19, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 34, min: 20, icon: "sunny" }, { day: "Sunday", cond: "Hazy", max: 31, min: 18, icon: "cloudy" }] },
    "varanasi": { city: "Varanasi, Uttar Pradesh, India", temp: 29, condition: "Hazy", icon: "cloudy", humidity: "45%", wind: "7 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 32, min: 21, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 33, min: 22, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 30, min: 20, icon: "cloudy" }] },
    "guwahati": { city: "Guwahati, Assam, India", temp: 24, condition: "Rainy", icon: "rain", humidity: "80%", wind: "5 km/h", forecast: [{ day: "Tomorrow", cond: "Showers", max: 26, min: 18, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 27, min: 19, icon: "cloudy" }, { day: "Sunday", cond: "Rainy", max: 25, min: 18, icon: "rain" }] },
    "gurgaon": { city: "Gurgaon, Haryana, India", temp: 26, condition: "Clear", icon: "sunny", humidity: "30%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 29, min: 16, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 30, min: 17, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 28, min: 18, icon: "cloudy" }] },
    "noida": { city: "Noida, Uttar Pradesh, India", temp: 26, condition: "Hazy", icon: "cloudy", humidity: "35%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 29, min: 17, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 30, min: 18, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 28, min: 18, icon: "cloudy" }] },
    "amritsar": { city: "Amritsar, Punjab, India", temp: 22, condition: "Clear", icon: "sunny", humidity: "40%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Partly Cloudy", max: 24, min: 10, icon: "cloudy" }, { day: "Saturday", cond: "Sunny", max: 25, min: 11, icon: "sunny" }, { day: "Sunday", cond: "Clear Sky", max: 23, min: 9, icon: "sunny" }] },
    "raipur": { city: "Raipur, Chhattisgarh, India", temp: 32, condition: "Sunny", icon: "sunny", humidity: "30%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Hot", max: 35, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 36, min: 23, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 33, min: 22, icon: "cloudy" }] },
    "jodhpur": { city: "Jodhpur, Rajasthan, India", temp: 31, condition: "Sunny", icon: "sunny", humidity: "15%", wind: "14 km/h", forecast: [{ day: "Tomorrow", cond: "Hot", max: 34, min: 20, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 35, min: 21, icon: "sunny" }, { day: "Sunday", cond: "Sunny Day", max: 32, min: 19, icon: "sunny" }] },
    "mysore": { city: "Mysore, Karnataka, India", temp: 25, condition: "Pleasant", icon: "sunny", humidity: "55%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Partly Cloudy", max: 27, min: 18, icon: "cloudy" }, { day: "Saturday", cond: "Sunny", max: 28, min: 19, icon: "sunny" }, { day: "Sunday", cond: "Clear Sky", max: 26, min: 18, icon: "sunny" }] },
    "shillong": { city: "Shillong, Meghalaya, India", temp: 18, condition: "Mist", icon: "fog", humidity: "80%", wind: "6 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 16, min: 12, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 17, min: 11, icon: "cloudy" }, { day: "Sunday", cond: "Sunny Spells", max: 20, min: 10, icon: "sunny" }] },
    "imphal": { city: "Imphal, Manipur, India", temp: 22, condition: "Cloudy", icon: "cloudy", humidity: "70%", wind: "5 km/h", forecast: [{ day: "Tomorrow", cond: "Light Rain", max: 20, min: 15, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 21, min: 14, icon: "cloudy" }, { day: "Sunday", cond: "Sunny", max: 24, min: 13, icon: "sunny" }] },
    "aizawl": { city: "Aizawl, Mizoram, India", temp: 20, condition: "Foggy", icon: "fog", humidity: "85%", wind: "4 km/h", forecast: [{ day: "Tomorrow", cond: "Cloudy", max: 18, min: 14, icon: "cloudy" }, { day: "Saturday", cond: "Light Rain", max: 17, min: 13, icon: "rain" }, { day: "Sunday", cond: "Sunny", max: 22, min: 12, icon: "sunny" }] },
    "kohima": { city: "Kohima, Nagaland, India", temp: 19, condition: "Mist", icon: "fog", humidity: "80%", wind: "5 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 17, min: 13, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 18, min: 12, icon: "cloudy" }, { day: "Sunday", cond: "Sunny Spells", max: 21, min: 11, icon: "sunny" }] },
    "agartala": { city: "Agartala, Tripura, India", temp: 26, condition: "Humid", icon: "cloudy", humidity: "75%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Showers", max: 24, min: 21, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 27, min: 20, icon: "cloudy" }, { day: "Sunday", cond: "Sunny", max: 29, min: 21, icon: "sunny" }] },
    "jammu": { city: "Jammu, Jammu & Kashmir, India", temp: 20, condition: "Clear", icon: "sunny", humidity: "40%", wind: "7 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 23, min: 10, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 24, min: 11, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 22, min: 12, icon: "cloudy" }] },
    "haridwar": { city: "Haridwar, Uttarakhand, India", temp: 24, condition: "Hazy", icon: "cloudy", humidity: "45%", wind: "6 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 27, min: 14, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 28, min: 15, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 25, min: 14, icon: "cloudy" }] },
    "kota": { city: "Kota, Rajasthan, India", temp: 32, condition: "Sunny", icon: "sunny", humidity: "20%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Hot", max: 35, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 36, min: 23, icon: "sunny" }, { day: "Sunday", cond: "Sunny Spells", max: 33, min: 21, icon: "sunny" }] },
    "madurai": { city: "Madurai, Tamil Nadu, India", temp: 32, condition: "Hot & Sunny", icon: "sunny", humidity: "60%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 34, min: 26, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 35, min: 27, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 33, min: 25, icon: "cloudy" }] },
    "warangal": { city: "Warangal, Telangana, India", temp: 31, condition: "Dry", icon: "sunny", humidity: "30%", wind: "9 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 34, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 35, min: 23, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 31, min: 21, icon: "cloudy" }] },

    // Odisha Districts (All 30)
    "angul": { city: "Angul, Odisha, India", temp: 32, condition: "Dry", icon: "sunny", humidity: "30%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 34, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Hot", max: 35, min: 23, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 31, min: 24, icon: "cloudy" }] },
    "balangir": { city: "Balangir, Odisha, India", temp: 34, condition: "Heatwave", icon: "sunny", humidity: "25%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 36, min: 24, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 37, min: 25, icon: "sunny" }, { day: "Sunday", cond: "Clear", max: 35, min: 24, icon: "sunny" }] },
    "balasore": { city: "Balasore, Odisha, India", temp: 30, condition: "Cloudy", icon: "cloudy", humidity: "75%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 28, min: 23, icon: "rain" }, { day: "Saturday", cond: "Showers", max: 27, min: 22, icon: "rain" }, { day: "Sunday", cond: "Partly Cloudy", max: 30, min: 25, icon: "cloudy" }] },
    "bargarh": { city: "Bargarh, Odisha, India", temp: 33, condition: "Sunny", icon: "sunny", humidity: "35%", wind: "9 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 35, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 36, min: 23, icon: "sunny" }, { day: "Sunday", cond: "Cloudy", max: 32, min: 24, icon: "cloudy" }] },
    "bhadrak": { city: "Bhadrak, Odisha, India", temp: 30, condition: "Humid", icon: "cloudy", humidity: "78%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 28, min: 24, icon: "rain" }, { day: "Saturday", cond: "Stormy", max: 27, min: 23, icon: "rain" }, { day: "Sunday", cond: "Cloudy", max: 29, min: 25, icon: "cloudy" }] },
    "bhubaneswar": { city: "Bhubaneswar, Odisha, India", temp: 37, condition: "Sunny", icon: "sunny", humidity: "20%", wind: "5 km/h", forecast: [{ day: "Tomorrow", cond: "Hot", max: 38, min: 24, icon: "sunny" }, { day: "Saturday", cond: "Clear", max: 37, min: 25, icon: "sunny" }] },
    "cuttack": { city: "Cuttack, Odisha, India", temp: 36, condition: "Sunny", icon: "sunny", humidity: "22%", wind: "4 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 37, min: 23, icon: "sunny" }, { day: "Saturday", cond: "Partly Cloudy", max: 36, min: 24, icon: "cloudy" }] },
    "deogarh": { city: "Deogarh, Odisha, India", temp: 29, condition: "Pleasant", icon: "sunny", humidity: "50%", wind: "6 km/h", forecast: [{ day: "Tomorrow", cond: "Cloudy", max: 31, min: 20, icon: "cloudy" }, { day: "Saturday", cond: "Sunny", max: 32, min: 21, icon: "sunny" }, { day: "Sunday", cond: "Clear Sky", max: 33, min: 22, icon: "sunny" }] },
    "dhenkanal": { city: "Dhenkanal, Odisha, India", temp: 31, condition: "Sunny", icon: "sunny", humidity: "45%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Hot", max: 33, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 34, min: 23, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 30, min: 24, icon: "cloudy" }] },
    "gajapati": { city: "Gajapati, Odisha, India", temp: 28, condition: "Cool Breeze", icon: "cloudy", humidity: "60%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 26, min: 21, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 27, min: 22, icon: "cloudy" }, { day: "Sunday", cond: "Sunny", max: 30, min: 23, icon: "sunny" }] },
    "ganjam": { city: "Ganjam, Odisha, India", temp: 29, condition: "Sea Breeze", icon: "sunny", humidity: "70%", wind: "15 km/h", forecast: [{ day: "Tomorrow", cond: "Humid", max: 31, min: 25, icon: "sunny" }, { day: "Saturday", cond: "Cloudy", max: 30, min: 24, icon: "cloudy" }, { day: "Sunday", cond: "Rainy", max: 28, min: 23, icon: "rain" }] },
    "jagatsinghpur": { city: "Jagatsinghpur, Odisha, India", temp: 29, condition: "Coastal", icon: "sunny", humidity: "82%", wind: "14 km/h", forecast: [{ day: "Tomorrow", cond: "Humid", max: 30, min: 25, icon: "sunny" }, { day: "Saturday", cond: "Rainy", max: 28, min: 24, icon: "rain" }, { day: "Sunday", cond: "Showers", max: 27, min: 23, icon: "rain" }] },
    "jajpur": { city: "Jajpur, Odisha, India", temp: 31, condition: "Partly Cloudy", icon: "cloudy", humidity: "72%", wind: "9 km/h", forecast: [{ day: "Tomorrow", cond: "Showers", max: 29, min: 24, icon: "rain" }, { day: "Saturday", cond: "Rainy", max: 28, min: 23, icon: "rain" }, { day: "Sunday", cond: "Sunny", max: 32, min: 25, icon: "sunny" }] },
    "jharsuguda": { city: "Jharsuguda, Odisha, India", temp: 33, condition: "Sunny", icon: "sunny", humidity: "30%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 35, min: 21, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 36, min: 22, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 32, min: 23, icon: "cloudy" }] },
    "kalahandi": { city: "Kalahandi, Odisha, India", temp: 31, condition: "Sunny", icon: "sunny", humidity: "35%", wind: "7 km/h", forecast: [{ day: "Tomorrow", cond: "Clear", max: 33, min: 20, icon: "sunny" }, { day: "Saturday", cond: "Partly Cloudy", max: 32, min: 21, icon: "cloudy" }, { day: "Sunday", cond: "Cloudy", max: 30, min: 22, icon: "cloudy" }] },
    "kandhamal": { city: "Kandhamal, Odisha, India", temp: 26, condition: "Pleasant", icon: "cloudy", humidity: "55%", wind: "5 km/h", forecast: [{ day: "Tomorrow", cond: "Cool", max: 28, min: 18, icon: "cloudy" }, { day: "Saturday", cond: "Partly Cloudy", max: 29, min: 19, icon: "cloudy" }, { day: "Sunday", cond: "Sunny", max: 31, min: 20, icon: "sunny" }] },
    "kendrapara": { city: "Kendrapara, Odisha, India", temp: 30, condition: "Humid", icon: "cloudy", humidity: "80%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 28, min: 24, icon: "rain" }, { day: "Saturday", cond: "Stormy", max: 27, min: 23, icon: "rain" }, { day: "Sunday", cond: "Cloudy", max: 29, min: 25, icon: "cloudy" }] },
    "kendujhar": { city: "Kendujhar, Odisha, India", temp: 28, condition: "Pleasant", icon: "cloudy", humidity: "60%", wind: "11 km/h", forecast: [{ day: "Tomorrow", cond: "Light Rain", max: 26, min: 20, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 27, min: 21, icon: "cloudy" }, { day: "Sunday", cond: "Sunny", max: 30, min: 22, icon: "sunny" }] },
    "khordha": { city: "Khordha, Odisha, India", temp: 31, condition: "Humid", icon: "cloudy", humidity: "75%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Partly Cloudy", max: 32, min: 25, icon: "cloudy" }, { day: "Saturday", cond: "Rainy", max: 29, min: 24, icon: "rain" }, { day: "Sunday", cond: "Sunny", max: 33, min: 26, icon: "sunny" }] },
    "koraput": { city: "Koraput, Odisha, India", temp: 25, condition: "Mist", icon: "cloudy", humidity: "85%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 24, min: 19, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 26, min: 20, icon: "cloudy" }, { day: "Sunday", cond: "Sunny", max: 28, min: 21, icon: "sunny" }] },
    "malkangiri": { city: "Malkangiri, Odisha, India", temp: 27, condition: "Rainy", icon: "rain", humidity: "85%", wind: "13 km/h", forecast: [{ day: "Tomorrow", cond: "Heavy Rain", max: 25, min: 21, icon: "rain" }, { day: "Saturday", cond: "Rainy", max: 26, min: 22, icon: "rain" }, { day: "Sunday", cond: "Cloudy", max: 28, min: 23, icon: "cloudy" }] },
    "mayurbhanj": { city: "Mayurbhanj, Odisha, India", temp: 29, condition: "Partly Cloudy", icon: "cloudy", humidity: "65%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Thunderstorm", max: 27, min: 22, icon: "rain" }, { day: "Saturday", cond: "Rainy", max: 26, min: 21, icon: "rain" }, { day: "Sunday", cond: "Sunny", max: 31, min: 24, icon: "sunny" }] },
    "nabarangpur": { city: "Nabarangpur, Odisha, India", temp: 28, condition: "Cloudy", icon: "cloudy", humidity: "70%", wind: "9 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 26, min: 22, icon: "rain" }, { day: "Saturday", cond: "Showers", max: 25, min: 21, icon: "rain" }, { day: "Sunday", cond: "Cloudy", max: 29, min: 23, icon: "cloudy" }] },
    "nayagarh": { city: "Nayagarh, Odisha, India", temp: 31, condition: "Sunny", icon: "sunny", humidity: "45%", wind: "7 km/h", forecast: [{ day: "Tomorrow", cond: "Clear", max: 33, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 34, min: 23, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 30, min: 24, icon: "cloudy" }] },
    "nuapada": { city: "Nuapada, Odisha, India", temp: 32, condition: "Hot", icon: "sunny", humidity: "35%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 34, min: 23, icon: "sunny" }, { day: "Saturday", cond: "Heatwave", max: 36, min: 24, icon: "sunny" }, { day: "Sunday", cond: "Sunny", max: 35, min: 24, icon: "sunny" }] },
    "puri": { city: "Puri, Odisha, India", temp: 29, condition: "Sea Breeze", icon: "sunny", humidity: "80%", wind: "15 km/h", forecast: [{ day: "Tomorrow", cond: "Humid", max: 30, min: 25, icon: "sunny" }, { day: "Saturday", cond: "Partly Cloudy", max: 31, min: 26, icon: "cloudy" }, { day: "Sunday", cond: "Rainy", max: 28, min: 24, icon: "rain" }] },
    "rayagada": { city: "Rayagada, Odisha, India", temp: 32, condition: "Hot", icon: "sunny", humidity: "35%", wind: "9 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 34, min: 21, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 35, min: 22, icon: "sunny" }, { day: "Sunday", cond: "Cloudy", max: 31, min: 23, icon: "cloudy" }] },
    "sambalpur": { city: "Sambalpur, Odisha, India", temp: 33, condition: "Sunny", icon: "sunny", humidity: "40%", wind: "6 km/h", forecast: [{ day: "Tomorrow", cond: "Heatwave", max: 35, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 36, min: 23, icon: "sunny" }, { day: "Sunday", cond: "Cloudy", max: 32, min: 24, icon: "cloudy" }] },
    "subarnapur": { city: "Subarnapur, Odisha, India", temp: 32, condition: "Sunny", icon: "sunny", humidity: "30%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Hot", max: 34, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 35, min: 23, icon: "sunny" }, { day: "Sunday", cond: "Clear Sky", max: 33, min: 22, icon: "sunny" }] },
    "sundargarh": { city: "Sundargarh, Odisha, India", temp: 31, condition: "Sunny", icon: "sunny", humidity: "35%", wind: "9 km/h", forecast: [{ day: "Tomorrow", cond: "Clear Sky", max: 33, min: 20, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 34, min: 21, icon: "sunny" }, { day: "Sunday", cond: "Cloudy", max: 30, min: 22, icon: "cloudy" }] },

    // More Indian Cities
    "lucknow": { city: "Lucknow, Uttar Pradesh, India", temp: 27, condition: "Hazy", icon: "cloudy", humidity: "40%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 30, min: 18, icon: "sunny" }, { day: "Saturday", cond: "Sunny", max: 31, min: 19, icon: "sunny" }, { day: "Sunday", cond: "Cloudy", max: 28, min: 20, icon: "cloudy" }] },
    "jaipur": { city: "Jaipur, Rajasthan, India", temp: 30, condition: "Sunny", icon: "sunny", humidity: "20%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Hot", max: 33, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Scorching", max: 35, min: 23, icon: "sunny" }] },
    "berhampur": { city: "Berhampur, Odisha, India", temp: 30, condition: "Humid", icon: "cloudy", humidity: "75%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Partly Cloudy", max: 31, min: 25, icon: "cloudy" }, { day: "Saturday", cond: "Sunny", max: 33, min: 26, icon: "sunny" }] },
    "rourkela": { city: "Rourkela, Odisha, India", temp: 28, condition: "Clear", icon: "sunny", humidity: "40%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Sunny", max: 30, min: 22, icon: "sunny" }, { day: "Saturday", cond: "Cloudy", max: 29, min: 23, icon: "cloudy" }] },
    "patna": { city: "Patna, Bihar, India", temp: 29, condition: "Humid", icon: "sunny", humidity: "65%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Partly Cloudy", max: 31, min: 24, icon: "cloudy" }, { day: "Saturday", cond: "Rainy", max: 28, min: 23, icon: "rain" }] },
    "guwahati": { city: "Guwahati, Assam, India", temp: 24, condition: "Rainy", icon: "rain", humidity: "80%", wind: "5 km/h", forecast: [{ day: "Tomorrow", cond: "Showers", max: 26, min: 18, icon: "rain" }, { day: "Saturday", cond: "Cloudy", max: 27, min: 19, icon: "cloudy" }, { day: "Sunday", cond: "Rainy", max: 25, min: 18, icon: "rain" }] },
    "shimla": { city: "Shimla, Himachal Pradesh, India", temp: 12, condition: "Cold", icon: "cloudy", humidity: "60%", wind: "15 km/h", forecast: [{ day: "Tomorrow", cond: "Snowy", max: 10, min: 2, icon: "snow" }, { day: "Saturday", cond: "Foggy", max: 12, min: 4, icon: "fog" }, { day: "Sunday", cond: "Clear Sky", max: 15, min: 6, icon: "sunny" }] },
    "bhopal": { city: "Bhopal, Madhya Pradesh, India", temp: 28, condition: "Sunny", icon: "sunny", humidity: "35%", wind: "10 km/h", forecast: [{ day: "Tomorrow", cond: "Hot", max: 31, min: 18, icon: "sunny" }, { day: "Saturday", cond: "Clear Sky", max: 32, min: 19, icon: "sunny" }, { day: "Sunday", cond: "Sunny", max: 30, min: 18, icon: "sunny" }] },
    "chandigarh": { city: "Chandigarh, Chandigarh, India", temp: 24, condition: "Clear", icon: "sunny", humidity: "40%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Partly Cloudy", max: 26, min: 14, icon: "cloudy" }, { day: "Saturday", cond: "Sunny", max: 27, min: 15, icon: "sunny" }, { day: "Sunday", cond: "Clear Sky", max: 25, min: 14, icon: "sunny" }] },
    "ranchi": { city: "Ranchi, Jharkhand, India", temp: 26, condition: "Pleasant", icon: "cloudy", humidity: "55%", wind: "9 km/h", forecast: [{ day: "Tomorrow", cond: "Showers", max: 24, min: 18, icon: "rain" }, { day: "Saturday", cond: "Partly Cloudy", max: 26, min: 19, icon: "cloudy" }, { day: "Sunday", cond: "Sunny", max: 28, min: 20, icon: "sunny" }] },
    "thiruvananthapuram": { city: "Thiruvananthapuram, Kerala, India", temp: 29, condition: "Humid", icon: "cloudy", humidity: "80%", wind: "12 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 27, min: 24, icon: "rain" }, { day: "Saturday", cond: "Stormy", max: 26, min: 23, icon: "rain" }, { day: "Sunday", cond: "Showers", max: 28, min: 24, icon: "rain" }] },
    "srinagar": { city: "Srinagar, Jammu & Kashmir, India", temp: 10, condition: "Chilly", icon: "fog", humidity: "70%", wind: "5 km/h", forecast: [{ day: "Tomorrow", cond: "Snowy", max: 4, min: -2, icon: "snow" }, { day: "Saturday", cond: "Mostly Cloudy", max: 8, min: 0, icon: "cloudy" }, { day: "Sunday", cond: "Sunny Spells", max: 12, min: 2, icon: "sunny" }] },
    "panaji": { city: "Panaji, Goa, India", temp: 31, condition: "Sunny", icon: "sunny", humidity: "75%", wind: "14 km/h", forecast: [{ day: "Tomorrow", cond: "Hot", max: 33, min: 26, icon: "sunny" }, { day: "Saturday", cond: "Sunny Spells", max: 32, min: 25, icon: "sunny" }, { day: "Sunday", cond: "Partly Cloudy", max: 30, min: 24, icon: "cloudy" }] },
    "dehradun": { city: "Dehradun, Uttarakhand, India", temp: 22, condition: "Foggy", icon: "fog", humidity: "60%", wind: "8 km/h", forecast: [{ day: "Tomorrow", cond: "Partly Cloudy", max: 24, min: 12, icon: "cloudy" }, { day: "Saturday", cond: "Sunny Day", max: 25, min: 13, icon: "sunny" }, { day: "Sunday", cond: "Mostly Cloudy", max: 21, min: 11, icon: "cloudy" }] },
    "itanagar": { city: "Itanagar, Arunachal Pradesh, India", temp: 21, condition: "Cloudy", icon: "cloudy", humidity: "70%", wind: "6 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 19, min: 14, icon: "rain" }, { day: "Saturday", cond: "Showers", max: 20, min: 15, icon: "rain" }, { day: "Sunday", cond: "Cloudy", max: 22, min: 16, icon: "cloudy" }] },
    "gangtok": { city: "Gangtok, Sikkim, India", temp: 18, condition: "Mist", icon: "fog", humidity: "80%", wind: "5 km/h", forecast: [{ day: "Tomorrow", cond: "Rainy", max: 16, min: 12, icon: "rain" }, { day: "Saturday", cond: "Mostly Cloudy", max: 17, min: 11, icon: "cloudy" }, { day: "Sunday", cond: "Sunny Spells", max: 19, min: 13, icon: "sunny" }] }
};

// DOM Elements
const searchInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const locationBtn = document.getElementById('location-btn');
const refreshBtn = document.getElementById('refresh-btn');
const themeToggle = document.getElementById('theme-toggle');
const cityName = document.getElementById('city-name');
const currentDate = document.getElementById('date');
const updateTime = document.getElementById('last-updated');
const currentTemp = document.getElementById('current-temp');
const weatherCond = document.getElementById('weather-condition');
const humidityVal = document.getElementById('humidity');
const windVal = document.getElementById('wind-speed');
const feelsLikeVal = document.getElementById('feels-like');
const pressureVal = document.getElementById('pressure');
const iconContainer = document.getElementById('weather-icon-container');
const forecastGrid = document.getElementById('forecast-grid');
const cityList = document.getElementById('city-list');
const recentList = document.getElementById('recent-list');

// Search Filter State
let currentSearchFilter = 'all';

// Populate Search Suggestions (Comprehensive list filtered by region)
function populateCityList() {
    const citiesToShow = [];

    Object.values(weatherData).forEach(d => {
        const parts = d.city.split(',').map(p => p.trim());
        const country = parts[parts.length - 1];

        if (currentSearchFilter === 'all') {
            citiesToShow.push(parts[0]);
        } else if (currentSearchFilter === 'india' && country === 'India') {
            citiesToShow.push(parts[0]);
        }
    });

    // Generate list without sub-labels to keep search clean and modern
    cityList.innerHTML = [...new Set(citiesToShow)]
        .sort()
        .map(city => `<option value="${city}"></option>`)
        .join('');
}

// Recent Searches Management
function saveRecentSearch(city) {
    let recents = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    recents = recents.filter(item => item.toLowerCase() !== city.toLowerCase());
    recents.unshift(city);
    recents = recents.slice(0, 5); // Keep last 5
    localStorage.setItem('recentSearches', JSON.stringify(recents));
    displayRecentSearches();
}

function displayRecentSearches() {
    const recents = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    if (recents.length === 0) {
        document.getElementById('recent-searches').style.display = 'none';
        return;
    }
    document.getElementById('recent-searches').style.display = 'flex';
    recentList.innerHTML = recents.map(city => `<span class="recent-item">${city}</span>`).join('');

    // Add click events to chips
    document.querySelectorAll('.recent-item').forEach(item => {
        item.addEventListener('click', () => {
            updateWeatherUI(item.textContent);
        });
    });
}

// GPS Location Detection
locationBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
        alert("Geolocation not supported by your browser.");
        return;
    }

    locationBtn.classList.add('fa-spin');
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            updateWeatherUIByCoords(latitude, longitude);
            setTimeout(() => locationBtn.classList.remove('fa-spin'), 1000);
        },
        () => {
            locationBtn.classList.remove('fa-spin');
            alert("Unable to retrieve location. Please check browser permissions.");
        }
    );
});

// Fetch Weather by Coordinates (High Accuracy)
async function updateWeatherUIByCoords(lat, lon) {
    if (!API_KEY || API_KEY === "") {
        console.warn("API Key missing. Cannot fetch live coordinates.");
        updateWeatherUI('bhubaneswar');
        return;
    }

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        if (!response.ok) throw new Error('Location lookup failed');
        const data = await response.json();
        updateWeatherUI(data.name);
    } catch (e) {
        console.error(e);
    }
}

// Theme Toggle Logic
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    document.body.classList.toggle('light-mode');

    // Update Toggle Icon
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

// Update Date and Time Display
function updateDate() {
    const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', options);
    const timeStr = now.toLocaleTimeString('en-US', timeOptions);
    document.getElementById('date').textContent = `${dateStr} | ${timeStr}`;
}

// Load Saved Theme and Initial Data
window.addEventListener('DOMContentLoaded', () => {
    updateDate();
    // Update time every minute
    setInterval(updateDate, 60000);
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
        themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
    }
    // Initialize background for default city (Bhubaneswar as per requirement)
    updateWeatherUI('bhubaneswar');
    populateCityList();
    displayRecentSearches();
});

const iconTemplates = {
    sunny: `<div class="sun"><div class="rays"></div></div>`,
    cloudy: `<div class="cloud"></div><div class="cloud-small"></div>`,
    rain: `<div class="cloud"></div><div class="rain-drops"><span></span><span></span><span></span></div>`,
    snow: `<div class="snowflake-container"><i class="fas fa-snowflake"></i></div>`,
    fog: `<div class="fog-container"><i class="fas fa-smog"></i></div>`
};

// Update UI Function
// Update UI Function
async function updateWeatherUI(cityKey) {
    const mainContent = document.getElementById('weather-main');
    const loader = document.getElementById('loader');
    const errorMsg = document.getElementById('error-msg');

    // 1. Reset UI State
    cityKey = cityKey.toLowerCase().trim();
    loader.classList.remove('hidden');
    errorMsg.classList.add('hidden');
    mainContent.style.opacity = '0.4';
    mainContent.style.pointerEvents = 'none';

    let data = null;

    // 2. Fetch REAL data
    // We use Open-Meteo as the Primary Real-Time Source (Matches Google Accuracy & No Key Required)
    if (true) { // Always try live data first
        try {
            // A. Geocoding (Convert City Name to Coordinates)
            const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityKey)}&count=1&language=en&format=json`);
            const geoData = await geoRes.json();

            if (geoData.results && geoData.results.length > 0) {
                const loc = geoData.results[0];
                const { latitude, longitude, name, admin1, country } = loc;

                // B. Weather Fetch (Current + Daily Forecast)
                const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,surface_pressure,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=3`);
                const wData = await weatherRes.json();

                // Helper Mappings
                const mapWMO = (code) => {
                    if (code === 0) return 'sunny';
                    if ([1, 2, 3].includes(code)) return 'cloudy';
                    if ([45, 48].includes(code)) return 'fog';
                    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'rain';
                    if ([71, 73, 75, 85, 86].includes(code)) return 'snow';
                    return 'cloudy';
                };

                const mapCondition = (code) => {
                    const condMap = { 0: "Clear Sky", 1: "Mainly Clear", 2: "Partly Cloudy", 3: "Overcast", 45: "Foggy", 51: "Light Drizzle", 61: "Rainy", 95: "Thunderstorm" };
                    return condMap[code] || "Cloudy";
                };

                data = {
                    city: `${name}, ${admin1 ? admin1 + ', ' : ''}${country}`,
                    temp: wData.current.temperature_2m,
                    feelsLike: wData.current.apparent_temperature,
                    condition: mapCondition(wData.current.weather_code),
                    icon: mapWMO(wData.current.weather_code),
                    humidity: `${wData.current.relative_humidity_2m}%`,
                    wind: `${Math.round(wData.current.wind_speed_10m)} km/h`,
                    pressure: Math.round(wData.current.surface_pressure),
                    forecast: wData.daily.time.slice(1, 3).map((time, i) => ({
                        day: new Date(time).toLocaleDateString('en-US', { weekday: 'long' }),
                        cond: mapCondition(wData.daily.weather_code[i + 1]),
                        max: wData.daily.temperature_2m_max[i + 1],
                        min: wData.daily.temperature_2m_min[i + 1],
                        icon: mapWMO(wData.daily.weather_code[i + 1])
                    }))
                };
            }
        } catch (error) {
            console.warn("Live API could not reach Google-level accuracy for this query, falling back...", error);
        }
    }

    // 3. Fallback to Local Database if Live Fetch fails
    if (!data) {
        data = weatherData[cityKey] || Object.values(weatherData).find(d =>
            d.city.toLowerCase().startsWith(cityKey) || d.city.toLowerCase().includes(cityKey)
        );
    }

    if (!data) {
        loader.classList.add('hidden');
        errorMsg.textContent = "No data found for this city.";
        errorMsg.classList.remove('hidden');
        mainContent.style.opacity = '1';
        mainContent.style.pointerEvents = 'auto';
        return;
    }

    updateWeatherUIWithData(data);
}

// New function to update UI with already processed data
function updateWeatherUIWithData(data) {
    const mainContent = document.getElementById('weather-main');
    const loader = document.getElementById('loader');

    loader.classList.add('hidden');
    mainContent.style.opacity = '0';

    setTimeout(() => {
        const cityParts = data.city.split(',').map(p => p.trim().toLowerCase());
        const isOdisha = data.city.toLowerCase().includes('odisha');
        const isIndia = cityParts.includes('india');

        // Background Logic
        document.body.className = document.body.classList.contains('dark-mode') ? 'dark-mode' : 'light-mode';
        if (data.icon === 'sunny') document.body.classList.add('sunny-bg');
        else if (data.icon === 'rain') document.body.classList.add('rainy-bg');
        else if (data.icon === 'cloudy') document.body.classList.add('cloudy-bg');
        else if (data.icon === 'snow') document.body.classList.add('snowy-bg');
        else if (data.icon === 'fog') document.body.classList.add('foggy-bg');

        if (isOdisha) document.body.classList.add('country-od');
        else if (isIndia) document.body.classList.add('country-in');

        // Update Text
        const nameParts = data.city.split(',').map(p => p.trim());
        cityName.textContent = isOdisha ? nameParts[0] : data.city;

        // Date and Time
        const now = new Date();
        currentDate.textContent = now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        updateTime.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

        currentTemp.textContent = Math.round(data.temp);
        weatherCond.textContent = data.condition;
        humidityVal.textContent = data.humidity;
        windVal.textContent = data.wind;
        feelsLikeVal.textContent = Math.round(data.feelsLike);
        pressureVal.textContent = data.pressure;

        // Custom Animated Icon
        iconContainer.className = `weather-icon ${data.icon}`;
        iconContainer.innerHTML = iconTemplates[data.icon];

        // Update Forecast
        forecastGrid.innerHTML = '';
        data.forecast.slice(0, 2).forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'forecast-card';
            card.innerHTML = `
                <p class="forecast-date">${item.day}</p>
                <div class="forecast-icon ${item.icon}">${iconTemplates[item.icon]}</div>
                <p class="forecast-cond">${item.cond}</p>
                <div class="forecast-temps">
                    <span class="max">${Math.round(item.max)}°C</span>
                    <span class="min">${Math.round(item.min)}°C</span>
                </div>
            `;
            forecastGrid.appendChild(card);
        });

        mainContent.style.opacity = '1';
        mainContent.style.pointerEvents = 'auto';
        saveRecentSearch(nameParts[0]);
    }, 400);
}


// Helper to transform OpenWeatherMap data into our app format
function transformOWMData(current, forecastData) {
    const mapIcon = (code) => {
        if (code.includes('01')) return 'sunny';
        if (code.includes('02') || code.includes('03') || code.includes('04')) return 'cloudy';
        if (code.includes('09') || code.includes('10') || code.includes('11')) return 'rain';
        if (code.includes('13')) return 'snow';
        if (code.includes('50')) return 'fog';
        return 'cloudy';
    };

    // Filter logic: Get one midday reading for each of the next 2 days
    const dailyForecast = [];
    const daysSeen = new Set();
    const today = new Date().toLocaleDateString();

    for (const item of forecastData.list) {
        const itemDate = new Date(item.dt * 1000);
        const dateStr = itemDate.toLocaleDateString();
        const hour = itemDate.getHours();

        // Target midday readings for future days
        if (dateStr !== today && hour >= 12 && hour <= 15 && !daysSeen.has(dateStr)) {
            dailyForecast.push({
                day: itemDate.toLocaleDateString('en-US', { weekday: 'long' }),
                cond: item.weather[0].main,
                max: item.main.temp_max,
                min: item.main.temp_min,
                icon: mapIcon(item.weather[0].icon)
            });
            daysSeen.add(dateStr);
            if (dailyForecast.length === 2) break;
        }
    }

    // fallback if no midday slots found
    if (dailyForecast.length < 2) {
        for (let i = 8; i < forecastData.list.length && dailyForecast.length < 2; i += 8) {
            const item = forecastData.list[i];
            const date = new Date(item.dt * 1000);
            dailyForecast.push({
                day: date.toLocaleDateString('en-US', { weekday: 'long' }),
                cond: item.weather[0].main,
                max: item.main.temp_max,
                min: item.main.temp_min,
                icon: mapIcon(item.weather[0].icon)
            });
        }
    }

    return {
        city: `${current.name}, ${current.sys.country === 'IN' ? 'India' : current.sys.country}`,
        temp: current.main.temp,
        feelsLike: current.main.feels_like,
        condition: current.weather[0].description.charAt(0).toUpperCase() + current.weather[0].description.slice(1),
        icon: mapIcon(current.weather[0].icon),
        humidity: `${current.main.humidity}%`,
        wind: `${Math.round(current.wind.speed * 3.6)} km/h`,
        pressure: current.main.pressure,
        forecast: dailyForecast
    };
}

// Separate UI update by coordinates
async function updateWeatherUIByCoords(lat, lon) {
    const mainContent = document.getElementById('weather-main');
    const loader = document.getElementById('loader');
    const errorMsg = document.getElementById('error-msg');

    loader.classList.remove('hidden');
    errorMsg.classList.add('hidden');
    mainContent.style.opacity = '0.4';

    try {
        const currentRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        const currentData = await currentRes.json();

        const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        const forecastData = await forecastRes.json();

        const data = transformOWMData(currentData, forecastData);
        updateWeatherUIWithData(data);
    } catch (e) {
        console.error("Coords Fetch Error:", e);
        loader.classList.add('hidden');
        mainContent.style.opacity = '1';
    }
}

// Search Scope Filter Events
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentSearchFilter = btn.dataset.filter;
        populateCityList();

        // Dynamic placeholder update
        searchInput.placeholder = currentSearchFilter === 'india' ? "Search Indian cities..." : "Search for a city...";
    });
});

// Search & Control Events
searchBtn.addEventListener('click', () => {
    const city = searchInput.value.trim();
    if (city) updateWeatherUI(city);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchBtn.click();
});

refreshBtn.addEventListener('click', () => {
    refreshBtn.classList.add('fa-spin');
    const currentCity = cityName.textContent.split(',')[0].toLowerCase();
    updateWeatherUI(currentCity || 'cuttack');
    setTimeout(() => refreshBtn.classList.remove('fa-spin'), 1000);
});

// Effects
searchBtn.addEventListener('mousedown', () => searchBtn.style.transform = 'scale(0.95)');
searchBtn.addEventListener('mouseup', () => searchBtn.style.transform = 'scale(1.1)');
locationBtn.addEventListener('mousedown', () => locationBtn.style.transform = 'scale(0.95)');
locationBtn.addEventListener('mouseup', () => locationBtn.style.transform = 'scale(1.1)');
