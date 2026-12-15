
(function(){'use strict';
/* WhiskyBossPad Wallet — cards, passes, simulated transactions （示意）, QR-ish codes. No real payment. */
var MERCHANTS=[
 {
  "name": "FamilyMart",
  "category": "groceries",
  "typical": 80
 },
 {
  "name": "7-Eleven Taiwan",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Hi-Life",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "OK Mart",
  "category": "groceries",
  "typical": 600
 },
 {
  "name": "PX Mart",
  "category": "groceries",
  "typical": 1200
 },
 {
  "name": "Carrefour",
  "category": "groceries",
  "typical": 2500
 },
 {
  "name": "Costco Taiwan",
  "category": "groceries",
  "typical": 5000
 },
 {
  "name": "IKEA Taiwan",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Decathlon",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Uniqlo",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "GU",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Muji",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Eslite Bookstore",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Kingstone",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Books.com.tw",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "PChome",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Momo",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Shopee Taiwan",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Taobao",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Amazon",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Apple Store",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Studio A",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Samsung Store",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Sony Store",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Nintendo eShop",
  "category": "subscriptions",
  "typical": 600
 },
 {
  "name": "Steam",
  "category": "dining",
  "typical": 1200
 },
 {
  "name": "PlayStation Store",
  "category": "subscriptions",
  "typical": 2500
 },
 {
  "name": "Netflix",
  "category": "subscriptions",
  "typical": 5000
 },
 {
  "name": "Spotify",
  "category": "subscriptions",
  "typical": 80
 },
 {
  "name": "YouTube Premium",
  "category": "subscriptions",
  "typical": 150
 },
 {
  "name": "Disney+",
  "category": "subscriptions",
  "typical": 300
 },
 {
  "name": "HBO Max",
  "category": "subscriptions",
  "typical": 600
 },
 {
  "name": "KKBOX",
  "category": "subscriptions",
  "typical": 1200
 },
 {
  "name": "Line Pay",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "EasyCard Top-up",
  "category": "transport",
  "typical": 5000
 },
 {
  "name": "iPASS Top-up",
  "category": "transport",
  "typical": 80
 },
 {
  "name": "Taiwan High Speed Rail",
  "category": "transport",
  "typical": 150
 },
 {
  "name": "Taiwan Railways",
  "category": "transport",
  "typical": 300
 },
 {
  "name": "Taipei Metro",
  "category": "transport",
  "typical": 600
 },
 {
  "name": "Kaohsiung MRT",
  "category": "transport",
  "typical": 1200
 },
 {
  "name": "Taoyuan Metro",
  "category": "transport",
  "typical": 2500
 },
 {
  "name": "Uber",
  "category": "transport",
  "typical": 5000
 },
 {
  "name": "Uber Eats",
  "category": "dining",
  "typical": 80
 },
 {
  "name": "Foodpanda",
  "category": "dining",
  "typical": 150
 },
 {
  "name": "Deliveroo",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Starbucks Taiwan",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Louisa Coffee",
  "category": "dining",
  "typical": 1200
 },
 {
  "name": "Cama Cafe",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "50 Lan",
  "category": "dining",
  "typical": 5000
 },
 {
  "name": "CoCo Fresh Tea",
  "category": "dining",
  "typical": 80
 },
 {
  "name": "Ching Shin Fu Chuan",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Kebuke",
  "category": "dining",
  "typical": 300
 },
 {
  "name": "Milksha",
  "category": "dining",
  "typical": 600
 },
 {
  "name": "Din Tai Fung",
  "category": "dining",
  "typical": 1200
 },
 {
  "name": "Mos Burger",
  "category": "dining",
  "typical": 2500
 },
 {
  "name": "McDonald's Taiwan",
  "category": "dining",
  "typical": 5000
 },
 {
  "name": "KFC Taiwan",
  "category": "dining",
  "typical": 80
 },
 {
  "name": "Pizza Hut Taiwan",
  "category": "dining",
  "typical": 150
 },
 {
  "name": "Domino's Taiwan",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Sushi Express",
  "category": "dining",
  "typical": 600
 },
 {
  "name": "Woosa",
  "category": "dining",
  "typical": 1200
 },
 {
  "name": "Haidilao",
  "category": "dining",
  "typical": 2500
 },
 {
  "name": "Baroness",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Night Market Stall",
  "category": "groceries",
  "typical": 80
 },
 {
  "name": "Traditional Market",
  "category": "groceries",
  "typical": 150
 },
 {
  "name": "Pharmacy Cosmed",
  "category": "health",
  "typical": 300
 },
 {
  "name": "Watsons Taiwan",
  "category": "health",
  "typical": 600
 },
 {
  "name": "Poya",
  "category": "health",
  "typical": 1200
 },
 {
  "name": "Tomod's",
  "category": "health",
  "typical": 2500
 },
 {
  "name": "Matsumoto Kiyoshi",
  "category": "health",
  "typical": 5000
 },
 {
  "name": "Don Don Donki",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Daiso Taiwan",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "NET Fashion",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Hang Ten",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Giordano",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Lativ",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Nike Taiwan",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Adidas Taiwan",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "New Balance",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Asics",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Mizuno",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Garmin Taiwan",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Xiaomi Store",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Asus Store",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Acer Store",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "MSI Store",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Gigabyte",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Syntrend",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Guang Hua Digital",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Nova",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "FarEasTone",
  "category": "utilities",
  "typical": 5000
 },
 {
  "name": "Chunghwa Telecom",
  "category": "utilities",
  "typical": 80
 },
 {
  "name": "Taiwan Mobile",
  "category": "utilities",
  "typical": 150
 },
 {
  "name": "T-Star",
  "category": "utilities",
  "typical": 300
 },
 {
  "name": "Kbro",
  "category": "utilities",
  "typical": 600
 },
 {
  "name": "So-net",
  "category": "utilities",
  "typical": 1200
 },
 {
  "name": "HiNet",
  "category": "utilities",
  "typical": 2500
 },
 {
  "name": "Taipower",
  "category": "utilities",
  "typical": 5000
 },
 {
  "name": "Taiwan Water",
  "category": "utilities",
  "typical": 80
 },
 {
  "name": "Gas Company",
  "category": "utilities",
  "typical": 150
 },
 {
  "name": "Taipei Water",
  "category": "utilities",
  "typical": 300
 },
 {
  "name": "Parking Fee",
  "category": "transport",
  "typical": 600
 },
 {
  "name": "ETC Toll",
  "category": "transport",
  "typical": 1200
 },
 {
  "name": "Fuel CPC",
  "category": "transport",
  "typical": 2500
 },
 {
  "name": "Formosa Petrol",
  "category": "transport",
  "typical": 5000
 },
 {
  "name": "Shell Taiwan",
  "category": "transport",
  "typical": 80
 },
 {
  "name": "Car Wash",
  "category": "transport",
  "typical": 150
 },
 {
  "name": "Gym World Gym",
  "category": "entertainment",
  "typical": 300
 },
 {
  "name": "Anytime Fitness",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Yoga Studio",
  "category": "entertainment",
  "typical": 1200
 },
 {
  "name": "Swimming Pool",
  "category": "entertainment",
  "typical": 2500
 },
 {
  "name": "Cinema Vie Show",
  "category": "entertainment",
  "typical": 5000
 },
 {
  "name": "Miramar Cinemas",
  "category": "entertainment",
  "typical": 80
 },
 {
  "name": "Showtime Cinemas",
  "category": "entertainment",
  "typical": 150
 },
 {
  "name": "KTV PartyWorld",
  "category": "entertainment",
  "typical": 300
 },
 {
  "name": "Bowling Alley",
  "category": "entertainment",
  "typical": 600
 },
 {
  "name": "Arcade Tom's World",
  "category": "entertainment",
  "typical": 1200
 },
 {
  "name": "Museum Ticket",
  "category": "entertainment",
  "typical": 2500
 },
 {
  "name": "Zoo Taipei",
  "category": "entertainment",
  "typical": 5000
 },
 {
  "name": "Aquarium Xpark",
  "category": "entertainment",
  "typical": 80
 },
 {
  "name": "Theme Park Leofoo",
  "category": "entertainment",
  "typical": 150
 },
 {
  "name": "Janfusun",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Window on China",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Hotel Booking",
  "category": "travel",
  "typical": 1200
 },
 {
  "name": "Agoda",
  "category": "travel",
  "typical": 2500
 },
 {
  "name": "Booking.com",
  "category": "travel",
  "typical": 5000
 },
 {
  "name": "Airbnb",
  "category": "travel",
  "typical": 80
 },
 {
  "name": "EVA Air",
  "category": "travel",
  "typical": 150
 },
 {
  "name": "China Airlines",
  "category": "travel",
  "typical": 300
 },
 {
  "name": "Starlux",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Tigerair Taiwan",
  "category": "travel",
  "typical": 1200
 },
 {
  "name": "Cathay Pacific",
  "category": "travel",
  "typical": 2500
 },
 {
  "name": "Japan Airlines",
  "category": "travel",
  "typical": 5000
 },
 {
  "name": "ANA",
  "category": "travel",
  "typical": 80
 },
 {
  "name": "Korean Air",
  "category": "travel",
  "typical": 150
 },
 {
  "name": "Sunrise Bakery",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Sunrise Pharmacy",
  "category": "health",
  "typical": 600
 },
 {
  "name": "Sunrise Bookstore",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Sunrise Florist",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Harbor Grocer",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Harbor Butcher",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Harbor Cafe",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Harbor Diner",
  "category": "dining",
  "typical": 300
 },
 {
  "name": "Maple Bistro",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Maple Salon",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Maple Barbershop",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Maple Tailor",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Cedar Optician",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Cedar Jeweller",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Cedar Stationery",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Cedar Toy",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Lotus Store",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Lotus Pet",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Lotus Shop",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Lotus Hardware",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Pearl Garden",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Pearl Centre",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Pearl Bike",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Pearl Shop",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Jade Shoe",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Jade Store",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Jade Clothing",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Jade Outlet",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Coral Electronics",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Coral Repair",
  "category": "travel",
  "typical": 600
 },
 {
  "name": "Coral Print",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Coral Shop",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Amber Laundry",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Amber Dry",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Amber Cleaner",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Amber Travel",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Willow Agency",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Willow Music",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Willow Store",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Willow Art",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Bamboo Supply",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Bamboo Kitchenware",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Bamboo Bakery",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Bamboo Pharmacy",
  "category": "health",
  "typical": 600
 },
 {
  "name": "Sakura Bookstore",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Sakura Florist",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Sakura Grocer",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Sakura Butcher",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Ocean Cafe",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Ocean Diner",
  "category": "dining",
  "typical": 300
 },
 {
  "name": "Ocean Bistro",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Ocean Salon",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Mountain Barbershop",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Mountain Tailor",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Mountain Optician",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Mountain Jeweller",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "River Stationery",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "River Toy",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "River Store",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "River Pet",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Garden Shop",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Garden Hardware",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Garden Garden",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Garden Centre",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Market Bike",
  "category": "groceries",
  "typical": 600
 },
 {
  "name": "Market Shop",
  "category": "groceries",
  "typical": 1200
 },
 {
  "name": "Market Shoe",
  "category": "groceries",
  "typical": 2500
 },
 {
  "name": "Market Store",
  "category": "groceries",
  "typical": 5000
 },
 {
  "name": "Corner Clothing",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Corner Outlet",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Corner Electronics",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Corner Repair",
  "category": "travel",
  "typical": 600
 },
 {
  "name": "Daily Print",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Daily Shop",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Daily Laundry",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Daily Dry",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Fresh Cleaner",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Fresh Travel",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Fresh Agency",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Fresh Music",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Golden Store",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Golden Art",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Golden Supply",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Golden Kitchenware",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Silver Bakery",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Silver Pharmacy",
  "category": "health",
  "typical": 600
 },
 {
  "name": "Silver Bookstore",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Silver Florist",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Happy Grocer",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Happy Butcher",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Happy Cafe",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Happy Diner",
  "category": "dining",
  "typical": 300
 },
 {
  "name": "Lucky Bistro",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Lucky Salon",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Lucky Barbershop",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Lucky Tailor",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Grand Optician",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Grand Jeweller",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Grand Stationery",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Grand Toy",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "Royal Store",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Royal Pet",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Royal Shop",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Royal Hardware",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "City Garden",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "City Centre",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "City Bike",
  "category": "shopping",
  "typical": 600
 },
 {
  "name": "City Shop",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Town Shoe",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Town Store",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Town Clothing",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Town Outlet",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Village Electronics",
  "category": "shopping",
  "typical": 300
 },
 {
  "name": "Village Repair",
  "category": "travel",
  "typical": 600
 },
 {
  "name": "Village Print",
  "category": "shopping",
  "typical": 1200
 },
 {
  "name": "Village Shop",
  "category": "shopping",
  "typical": 2500
 },
 {
  "name": "Island Laundry",
  "category": "shopping",
  "typical": 5000
 },
 {
  "name": "Island Dry",
  "category": "shopping",
  "typical": 80
 },
 {
  "name": "Island Cleaner",
  "category": "shopping",
  "typical": 150
 },
 {
  "name": "Island Travel",
  "category": "shopping",
  "typical": 300
 }
];
var PASSES_SEED=[
 {
  "id": "pass-1",
  "type": "boarding",
  "title": "EVA Air BR872 Taipei → Tokyo",
  "detail": "Gate B7 · Seat 24A",
  "code": "WBP-100000",
  "color": "#2563eb"
 },
 {
  "id": "pass-2",
  "type": "boarding",
  "title": "Starlux JX800 Taipei → Osaka",
  "detail": "Gate A3 · Seat 12C",
  "code": "WBP-100137",
  "color": "#16a34a"
 },
 {
  "id": "pass-3",
  "type": "boarding",
  "title": "China Airlines CI104 Taipei → Sydney",
  "detail": "Gate D5 · Seat 38K",
  "code": "WBP-100274",
  "color": "#9333ea"
 },
 {
  "id": "pass-4",
  "type": "train",
  "title": "THSR 0826 Zuoying → Taipei",
  "detail": "Car 7 · Seat 11D",
  "code": "WBP-100411",
  "color": "#ea580c"
 },
 {
  "id": "pass-5",
  "type": "train",
  "title": "TRA Puyuma 408 Taipei → Taitung",
  "detail": "Car 3 · Seat 22",
  "code": "WBP-100548",
  "color": "#0891b2"
 },
 {
  "id": "pass-6",
  "type": "movie",
  "title": "Vie Show — Dune: Part Three",
  "detail": "Hall 8 · Row K Seat 12",
  "code": "WBP-100685",
  "color": "#db2777"
 },
 {
  "id": "pass-7",
  "type": "movie",
  "title": "Miramar IMAX — Space Odyssey",
  "detail": "Hall 1 · Row F Seat 9",
  "code": "WBP-100822",
  "color": "#2563eb"
 },
 {
  "id": "pass-8",
  "type": "concert",
  "title": "Taipei Arena — Indie Night",
  "detail": "Floor · Standing",
  "code": "WBP-100959",
  "color": "#16a34a"
 },
 {
  "id": "pass-9",
  "type": "concert",
  "title": "National Concert Hall — Mahler 5",
  "detail": "2F · Row 6 Seat 18",
  "code": "WBP-101096",
  "color": "#9333ea"
 },
 {
  "id": "pass-10",
  "type": "museum",
  "title": "National Palace Museum",
  "detail": "Adult admission",
  "code": "WBP-101233",
  "color": "#ea580c"
 },
 {
  "id": "pass-11",
  "type": "museum",
  "title": "Taipei Fine Arts Museum",
  "detail": "Member entry",
  "code": "WBP-101370",
  "color": "#0891b2"
 },
 {
  "id": "pass-12",
  "type": "gym",
  "title": "World Gym Membership",
  "detail": "All locations",
  "code": "WBP-101507",
  "color": "#db2777"
 },
 {
  "id": "pass-13",
  "type": "loyalty",
  "title": "Eslite Member Card",
  "detail": "Gold tier · 12,480 points",
  "code": "WBP-101644",
  "color": "#2563eb"
 },
 {
  "id": "pass-14",
  "type": "loyalty",
  "title": "PX Mart Welfare Card",
  "detail": "Points balance 3,210",
  "code": "WBP-101781",
  "color": "#16a34a"
 },
 {
  "id": "pass-15",
  "type": "loyalty",
  "title": "Starbucks Rewards",
  "detail": "Gold · 86 stars",
  "code": "WBP-101918",
  "color": "#9333ea"
 },
 {
  "id": "pass-16",
  "type": "transit",
  "title": "EasyCard",
  "detail": "Balance NT$342",
  "code": "WBP-102055",
  "color": "#ea580c"
 },
 {
  "id": "pass-17",
  "type": "transit",
  "title": "TPASS Monthly Pass",
  "detail": "Taipei–Taoyuan–Keelung",
  "code": "WBP-102192",
  "color": "#0891b2"
 },
 {
  "id": "pass-18",
  "type": "hotel",
  "title": "Grand Hyatt Taipei",
  "detail": "Room 1208 · 2 nights",
  "code": "WBP-102329",
  "color": "#db2777"
 },
 {
  "id": "pass-19",
  "type": "hotel",
  "title": "Silks Place Taroko",
  "detail": "Room 506 · gorge view",
  "code": "WBP-102466",
  "color": "#2563eb"
 },
 {
  "id": "pass-20",
  "type": "event",
  "title": "Taipei Game Show 2027",
  "detail": "Early bird · Hall 1",
  "code": "WBP-102603",
  "color": "#16a34a"
 },
 {
  "id": "pass-21",
  "type": "event",
  "title": "Computex 2027 Visitor",
  "detail": "Badge · Hall 2",
  "code": "WBP-102740",
  "color": "#9333ea"
 },
 {
  "id": "pass-22",
  "type": "library",
  "title": "Taipei Public Library",
  "detail": "Card ending 4471",
  "code": "WBP-102877",
  "color": "#ea580c"
 },
 {
  "id": "pass-23",
  "type": "library",
  "title": "National Taiwan Library",
  "detail": "Reading room access",
  "code": "WBP-103014",
  "color": "#0891b2"
 },
 {
  "id": "pass-24",
  "type": "parking",
  "title": "Taipei 101 Parking",
  "detail": "B3 · Zone C",
  "code": "WBP-103151",
  "color": "#db2777"
 },
 {
  "id": "pass-25",
  "type": "ferry",
  "title": "Keelung → Matsu Ferry",
  "detail": "Deck seat · overnight",
  "code": "WBP-103288",
  "color": "#2563eb"
 },
 {
  "id": "pass-26",
  "type": "ferry",
  "title": "Taitung → Green Island",
  "detail": "Seat 44",
  "code": "WBP-103425",
  "color": "#16a34a"
 },
 {
  "id": "pass-27",
  "type": "themepark",
  "title": "Leofoo Village",
  "detail": "1-day pass",
  "code": "WBP-103562",
  "color": "#9333ea"
 },
 {
  "id": "pass-28",
  "type": "aquarium",
  "title": "Xpark Aquarium",
  "detail": "Timed entry 14:00",
  "code": "WBP-103699",
  "color": "#ea580c"
 },
 {
  "id": "pass-29",
  "type": "zoo",
  "title": "Taipei Zoo",
  "detail": "Adult · panda house",
  "code": "WBP-103836",
  "color": "#0891b2"
 },
 {
  "id": "pass-30",
  "type": "sports",
  "title": "Taipei Dome — Baseball",
  "detail": "Infield · Row 12",
  "code": "WBP-103973",
  "color": "#db2777"
 },
 {
  "id": "pass-31",
  "type": "sports",
  "title": "Tianmu Stadium — Football",
  "detail": "Main stand",
  "code": "WBP-104110",
  "color": "#2563eb"
 },
 {
  "id": "pass-32",
  "type": "clinic",
  "title": "Dental Checkup",
  "detail": "Dr. Lin · 10:30",
  "code": "WBP-104247",
  "color": "#16a34a"
 },
 {
  "id": "pass-33",
  "type": "salon",
  "title": "Hair Salon Appointment",
  "detail": "Designer Amy · 15:00",
  "code": "WBP-104384",
  "color": "#9333ea"
 },
 {
  "id": "pass-34",
  "type": "workshop",
  "title": "Pottery Workshop",
  "detail": "Wheel throwing · 2h",
  "code": "WBP-104521",
  "color": "#ea580c"
 },
 {
  "id": "pass-35",
  "type": "class",
  "title": "Japanese Conversation Class",
  "detail": "Level N3 · Room 204",
  "code": "WBP-104658",
  "color": "#0891b2"
 },
 {
  "id": "pass-36",
  "type": "coworking",
  "title": "Coworking Day Pass",
  "detail": "Hot desk · 9F",
  "code": "WBP-104795",
  "color": "#db2777"
 },
 {
  "id": "pass-37",
  "type": "event",
  "title": "Taipei Design Week 2026",
  "detail": "Hall 1 · Row A Seat 3",
  "code": "WBP-104932",
  "color": "#2563eb"
 },
 {
  "id": "pass-38",
  "type": "museum",
  "title": "Taichung Food Festival 2027",
  "detail": "Hall 2 · Row B Seat 4",
  "code": "WBP-105069",
  "color": "#16a34a"
 },
 {
  "id": "pass-39",
  "type": "concert",
  "title": "Tainan Marathon Expo 2028",
  "detail": "Hall 3 · Row C Seat 5",
  "code": "WBP-105206",
  "color": "#9333ea"
 },
 {
  "id": "pass-40",
  "type": "workshop",
  "title": "Kaohsiung Book Fair 2026",
  "detail": "Hall 4 · Row D Seat 6",
  "code": "WBP-105343",
  "color": "#ea580c"
 },
 {
  "id": "pass-41",
  "type": "class",
  "title": "Hsinchu Film Festival 2027",
  "detail": "Hall 5 · Row E Seat 7",
  "code": "WBP-105480",
  "color": "#0891b2"
 },
 {
  "id": "pass-42",
  "type": "sports",
  "title": "Keelung Craft Market 2028",
  "detail": "Hall 1 · Row F Seat 8",
  "code": "WBP-105617",
  "color": "#db2777"
 },
 {
  "id": "pass-43",
  "type": "event",
  "title": "Taipei Jazz Weekend 2026",
  "detail": "Hall 2 · Row G Seat 9",
  "code": "WBP-105754",
  "color": "#2563eb"
 },
 {
  "id": "pass-44",
  "type": "museum",
  "title": "Taichung Tech Meetup 2027",
  "detail": "Hall 3 · Row H Seat 10",
  "code": "WBP-105891",
  "color": "#16a34a"
 },
 {
  "id": "pass-45",
  "type": "concert",
  "title": "Tainan Design Week 2028",
  "detail": "Hall 4 · Row I Seat 11",
  "code": "WBP-106028",
  "color": "#9333ea"
 },
 {
  "id": "pass-46",
  "type": "workshop",
  "title": "Kaohsiung Food Festival 2026",
  "detail": "Hall 5 · Row J Seat 12",
  "code": "WBP-106165",
  "color": "#ea580c"
 },
 {
  "id": "pass-47",
  "type": "class",
  "title": "Hsinchu Marathon Expo 2027",
  "detail": "Hall 1 · Row K Seat 13",
  "code": "WBP-106302",
  "color": "#0891b2"
 },
 {
  "id": "pass-48",
  "type": "sports",
  "title": "Keelung Book Fair 2028",
  "detail": "Hall 2 · Row L Seat 14",
  "code": "WBP-106439",
  "color": "#db2777"
 },
 {
  "id": "pass-49",
  "type": "event",
  "title": "Taipei Film Festival 2026",
  "detail": "Hall 3 · Row A Seat 15",
  "code": "WBP-106576",
  "color": "#2563eb"
 },
 {
  "id": "pass-50",
  "type": "museum",
  "title": "Taichung Craft Market 2027",
  "detail": "Hall 4 · Row B Seat 16",
  "code": "WBP-106713",
  "color": "#16a34a"
 },
 {
  "id": "pass-51",
  "type": "concert",
  "title": "Tainan Jazz Weekend 2028",
  "detail": "Hall 5 · Row C Seat 17",
  "code": "WBP-106850",
  "color": "#9333ea"
 },
 {
  "id": "pass-52",
  "type": "workshop",
  "title": "Kaohsiung Tech Meetup 2026",
  "detail": "Hall 1 · Row D Seat 18",
  "code": "WBP-106987",
  "color": "#ea580c"
 },
 {
  "id": "pass-53",
  "type": "class",
  "title": "Hsinchu Design Week 2027",
  "detail": "Hall 2 · Row E Seat 19",
  "code": "WBP-107124",
  "color": "#0891b2"
 },
 {
  "id": "pass-54",
  "type": "sports",
  "title": "Keelung Food Festival 2028",
  "detail": "Hall 3 · Row F Seat 20",
  "code": "WBP-107261",
  "color": "#db2777"
 },
 {
  "id": "pass-55",
  "type": "event",
  "title": "Taipei Marathon Expo 2026",
  "detail": "Hall 4 · Row G Seat 21",
  "code": "WBP-107398",
  "color": "#2563eb"
 },
 {
  "id": "pass-56",
  "type": "museum",
  "title": "Taichung Book Fair 2027",
  "detail": "Hall 5 · Row H Seat 22",
  "code": "WBP-107535",
  "color": "#16a34a"
 },
 {
  "id": "pass-57",
  "type": "concert",
  "title": "Tainan Film Festival 2028",
  "detail": "Hall 1 · Row I Seat 23",
  "code": "WBP-107672",
  "color": "#9333ea"
 },
 {
  "id": "pass-58",
  "type": "workshop",
  "title": "Kaohsiung Craft Market 2026",
  "detail": "Hall 2 · Row J Seat 24",
  "code": "WBP-107809",
  "color": "#ea580c"
 },
 {
  "id": "pass-59",
  "type": "class",
  "title": "Hsinchu Jazz Weekend 2027",
  "detail": "Hall 3 · Row K Seat 25",
  "code": "WBP-107946",
  "color": "#0891b2"
 },
 {
  "id": "pass-60",
  "type": "sports",
  "title": "Keelung Tech Meetup 2028",
  "detail": "Hall 4 · Row L Seat 26",
  "code": "WBP-108083",
  "color": "#db2777"
 },
 {
  "id": "pass-61",
  "type": "event",
  "title": "Taipei Design Week 2026",
  "detail": "Hall 5 · Row A Seat 27",
  "code": "WBP-108220",
  "color": "#2563eb"
 },
 {
  "id": "pass-62",
  "type": "museum",
  "title": "Taichung Food Festival 2027",
  "detail": "Hall 1 · Row B Seat 28",
  "code": "WBP-108357",
  "color": "#16a34a"
 },
 {
  "id": "pass-63",
  "type": "concert",
  "title": "Tainan Marathon Expo 2028",
  "detail": "Hall 2 · Row C Seat 29",
  "code": "WBP-108494",
  "color": "#9333ea"
 },
 {
  "id": "pass-64",
  "type": "workshop",
  "title": "Kaohsiung Book Fair 2026",
  "detail": "Hall 3 · Row D Seat 30",
  "code": "WBP-108631",
  "color": "#ea580c"
 },
 {
  "id": "pass-65",
  "type": "class",
  "title": "Hsinchu Film Festival 2027",
  "detail": "Hall 4 · Row E Seat 31",
  "code": "WBP-108768",
  "color": "#0891b2"
 },
 {
  "id": "pass-66",
  "type": "sports",
  "title": "Keelung Craft Market 2028",
  "detail": "Hall 5 · Row F Seat 32",
  "code": "WBP-108905",
  "color": "#db2777"
 },
 {
  "id": "pass-67",
  "type": "event",
  "title": "Taipei Jazz Weekend 2026",
  "detail": "Hall 1 · Row G Seat 33",
  "code": "WBP-109042",
  "color": "#2563eb"
 },
 {
  "id": "pass-68",
  "type": "museum",
  "title": "Taichung Tech Meetup 2027",
  "detail": "Hall 2 · Row H Seat 34",
  "code": "WBP-109179",
  "color": "#16a34a"
 },
 {
  "id": "pass-69",
  "type": "concert",
  "title": "Tainan Design Week 2028",
  "detail": "Hall 3 · Row I Seat 35",
  "code": "WBP-109316",
  "color": "#9333ea"
 },
 {
  "id": "pass-70",
  "type": "workshop",
  "title": "Kaohsiung Food Festival 2026",
  "detail": "Hall 4 · Row J Seat 36",
  "code": "WBP-109453",
  "color": "#ea580c"
 },
 {
  "id": "pass-71",
  "type": "class",
  "title": "Hsinchu Marathon Expo 2027",
  "detail": "Hall 5 · Row K Seat 37",
  "code": "WBP-109590",
  "color": "#0891b2"
 },
 {
  "id": "pass-72",
  "type": "sports",
  "title": "Keelung Book Fair 2028",
  "detail": "Hall 1 · Row L Seat 38",
  "code": "WBP-109727",
  "color": "#db2777"
 },
 {
  "id": "pass-73",
  "type": "event",
  "title": "Taipei Film Festival 2026",
  "detail": "Hall 2 · Row A Seat 39",
  "code": "WBP-109864",
  "color": "#2563eb"
 },
 {
  "id": "pass-74",
  "type": "museum",
  "title": "Taichung Craft Market 2027",
  "detail": "Hall 3 · Row B Seat 40",
  "code": "WBP-110001",
  "color": "#16a34a"
 },
 {
  "id": "pass-75",
  "type": "concert",
  "title": "Tainan Jazz Weekend 2028",
  "detail": "Hall 4 · Row C Seat 41",
  "code": "WBP-110138",
  "color": "#9333ea"
 },
 {
  "id": "pass-76",
  "type": "workshop",
  "title": "Kaohsiung Tech Meetup 2026",
  "detail": "Hall 5 · Row D Seat 42",
  "code": "WBP-110275",
  "color": "#ea580c"
 },
 {
  "id": "pass-77",
  "type": "class",
  "title": "Hsinchu Design Week 2027",
  "detail": "Hall 1 · Row E Seat 43",
  "code": "WBP-110412",
  "color": "#0891b2"
 },
 {
  "id": "pass-78",
  "type": "sports",
  "title": "Keelung Food Festival 2028",
  "detail": "Hall 2 · Row F Seat 44",
  "code": "WBP-110549",
  "color": "#db2777"
 },
 {
  "id": "pass-79",
  "type": "event",
  "title": "Taipei Marathon Expo 2026",
  "detail": "Hall 3 · Row G Seat 45",
  "code": "WBP-110686",
  "color": "#2563eb"
 },
 {
  "id": "pass-80",
  "type": "museum",
  "title": "Taichung Book Fair 2027",
  "detail": "Hall 4 · Row H Seat 46",
  "code": "WBP-110823",
  "color": "#16a34a"
 },
 {
  "id": "pass-81",
  "type": "concert",
  "title": "Tainan Film Festival 2028",
  "detail": "Hall 5 · Row I Seat 47",
  "code": "WBP-110960",
  "color": "#9333ea"
 },
 {
  "id": "pass-82",
  "type": "workshop",
  "title": "Kaohsiung Craft Market 2026",
  "detail": "Hall 1 · Row J Seat 48",
  "code": "WBP-111097",
  "color": "#ea580c"
 },
 {
  "id": "pass-83",
  "type": "class",
  "title": "Hsinchu Jazz Weekend 2027",
  "detail": "Hall 2 · Row K Seat 49",
  "code": "WBP-111234",
  "color": "#0891b2"
 },
 {
  "id": "pass-84",
  "type": "sports",
  "title": "Keelung Tech Meetup 2028",
  "detail": "Hall 3 · Row L Seat 50",
  "code": "WBP-111371",
  "color": "#db2777"
 }
];
var DESIGNS=[
 {
  "name": "Midnight",
  "gradient": [
   "#0f2027",
   "#2c5364"
  ]
 },
 {
  "name": "Sunset",
  "gradient": [
   "#ff9966",
   "#ff5e62"
  ]
 },
 {
  "name": "Forest",
  "gradient": [
   "#134e5e",
   "#71b280"
  ]
 },
 {
  "name": "Royal",
  "gradient": [
   "#41295a",
   "#2f0743"
  ]
 },
 {
  "name": "Ocean",
  "gradient": [
   "#1a2980",
   "#26d0ce"
  ]
 },
 {
  "name": "Ember",
  "gradient": [
   "#cb2d3e",
   "#ef473a"
  ]
 },
 {
  "name": "Gold",
  "gradient": [
   "#bf953f",
   "#fcf6ba"
  ]
 },
 {
  "name": "Slate",
  "gradient": [
   "#232526",
   "#414345"
  ]
 },
 {
  "name": "Candy",
  "gradient": [
   "#fc466b",
   "#3f5efb"
  ]
 },
 {
  "name": "Mint",
  "gradient": [
   "#11998e",
   "#38ef7d"
  ]
 },
 {
  "name": "Peach",
  "gradient": [
   "#ffecd2",
   "#fcb69f"
  ]
 },
 {
  "name": "Indigo",
  "gradient": [
   "#3a1c71",
   "#d76d77"
  ]
 }
];
var CATEGORIES=['groceries','shopping','dining','transport','entertainment','utilities','health','travel','subscriptions','other'];
function luhnValid(number){var digits=String(number).replace(/\D/g,'');
  if(digits.length<13||digits.length>19)return false;
  var sum=0,alt=false;
  for(var i=digits.length-1;i>=0;i--){var d=Number(digits[i]);
    if(alt){d*=2;if(d>9)d-=9;}sum+=d;alt=!alt;}
  return sum%10===0;}
function luhnCheckDigit(partial){var digits=String(partial).replace(/\D/g,'');
  for(var c=0;c<=9;c++)if(luhnValid(digits+c))return c;return 0;}
function cardBrand(number){var d=String(number).replace(/\D/g,'');
  if(/^4/.test(d))return'Visa';
  if(/^(5[1-5]|2[2-7])/.test(d))return'Mastercard';
  if(/^3[47]/.test(d))return'Amex';
  if(/^6/.test(d))return'Discover';
  if(/^35/.test(d))return'JCB';
  if(/^62/.test(d))return'UnionPay';
  return'Card';}
function formatCardNumber(number){var d=String(number).replace(/\D/g,'').slice(0,19);
  if(cardBrand(d)==='Amex')return d.replace(/(\d{4})(\d{0,6})(\d{0,5})/,function(m,a,b,c){
    return[a,b,c].filter(Boolean).join(' ');});
  return d.replace(/(\d{4})(?=\d)/g,'$1 ');}
function maskCard(number){var d=String(number).replace(/\D/g,'');
  return'•••• •••• •••• '+d.slice(-4);}
function validateExpiry(mm,yy,now){now=now||new Date();
  var m=Number(mm),y=Number(yy);if(y<100)y+=2000;
  if(!(m>=1&&m<=12))return{ok:false,error:'Month must be 01–12'};
  if(y<now.getFullYear()||(y===now.getFullYear()&&m<now.getMonth()+1))
    return{ok:false,error:'Card is expired'};
  if(y>now.getFullYear()+15)return{ok:false,error:'Expiry year looks wrong'};
  return{ok:true};}
function validateCard(input,now){var errors=[];
  var digits=String(input.number||'').replace(/\D/g,'');
  if(digits.length<13||digits.length>19)errors.push('Card number must be 13–19 digits');
  else if(!luhnValid(digits))errors.push('Card number fails the Luhn check');
  if(!String(input.name||'').trim())errors.push('Cardholder name is required');
  var exp=validateExpiry(input.expMonth,input.expYear,now);
  if(!exp.ok)errors.push(exp.error);
  var cvc=String(input.cvc||'');
  var need=cardBrand(digits)==='Amex'?4:3;
  if(!new RegExp('^\\d{'+need+'}$').test(cvc))errors.push('CVC must be '+need+' digits');
  return{ok:errors.length===0,errors:errors,brand:cardBrand(digits)};}
function makeCard(input){return{id:'card-'+Date.now().toString(36)+Math.floor(Math.random()*9999),
  brand:cardBrand(input.number),last4:String(input.number).replace(/\D/g,'').slice(-4),
  name:String(input.name).trim(),expMonth:String(input.expMonth).padStart(2,'0'),
  expYear:String(input.expYear),design:input.design||0,balance:Math.round(20000+Math.random()*80000),
  limit:150000,added:new Date().toISOString()};}
function seeded(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function generateTransactions(seed,count,endDate){var rnd=seeded(seed),out=[],end=endDate||new Date();
  for(var i=0;i<(count||60);i++){var m=MERCHANTS[Math.floor(rnd()*MERCHANTS.length)];
    var amount=Math.max(30,Math.round(m.typical*(0.4+rnd()*1.8)));
    var when=new Date(end.getTime()-Math.floor(rnd()*90)*86400000-Math.floor(rnd()*86400000));
    out.push({id:'tx-'+i,merchant:m.name,category:m.category,amount:amount,
      date:when.toISOString(),cardLast4:'4242',status:rnd()<0.04?'refunded':'completed'});}
  return out.sort(function(a,b){return b.date.localeCompare(a.date);});}
function spendingByCategory(txs){var out={};CATEGORIES.forEach(function(c){out[c]=0;});
  txs.forEach(function(t){if(t.status==='completed')out[t.category]=(out[t.category]||0)+t.amount;});
  return out;}
function spendingByMonth(txs){var out={};
  txs.forEach(function(t){if(t.status!=='completed')return;var k=t.date.slice(0,7);out[k]=(out[k]||0)+t.amount;});
  return Object.keys(out).sort().map(function(k){return{month:k,total:out[k]};});}
function totalSpent(txs){return txs.reduce(function(s,t){return s+(t.status==='completed'?t.amount:0);},0);}
function topMerchants(txs,n){var m={};
  txs.forEach(function(t){if(t.status==='completed')m[t.merchant]=(m[t.merchant]||0)+t.amount;});
  return Object.keys(m).sort(function(a,b){return m[b]-m[a];}).slice(0,n||5)
    .map(function(k){return{merchant:k,total:m[k]};});}
function budgetStatus(spent,budget){var pct=budget?spent/budget*100:0;
  return{pct:Math.round(pct*10)/10,remaining:budget-spent,
    level:pct>=100?'over':pct>=80?'warning':'ok'};}
function searchTransactions(txs,q,cat){q=String(q||'').toLowerCase();
  return txs.filter(function(t){return(!cat||cat==='all'||t.category===cat)&&
    (!q||t.merchant.toLowerCase().indexOf(q)>=0);});}
function hashString(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function qrMatrix(text,size){size=size||25;var rnd=seeded(hashString(String(text)));
  var m=[];for(var y=0;y<size;y++){var row=[];for(var x=0;x<size;x++)row.push(rnd()<0.46?1:0);m.push(row);}
  function finder(fx,fy){for(var y=-1;y<8;y++)for(var x=-1;x<8;x++){
    var px=fx+x,py=fy+y;if(px<0||py<0||px>=size||py>=size)continue;
    var edge=x===0||x===6||y===0||y===6,core=x>=2&&x<=4&&y>=2&&y<=4;
    m[py][px]=(edge||core)?1:0;}}
  finder(0,0);finder(size-7,0);finder(0,size-7);
  for(var i=8;i<size-8;i++){m[6][i]=i%2?0:1;m[i][6]=i%2?0:1;}
  return m;}
function barcodeBars(text){var rnd=seeded(hashString(String(text))+99),bars=[];
  for(var i=0;i<60;i++)bars.push(1+Math.floor(rnd()*4));return bars;}
function formatMoney(n){return'NT$'+Math.round(n).toLocaleString('en-US');}
function passById(passes,id){for(var i=0;i<passes.length;i++)if(passes[i].id===id)return passes[i];return null;}
var Module={MERCHANTS:MERCHANTS,PASSES_SEED:PASSES_SEED,DESIGNS:DESIGNS,CATEGORIES:CATEGORIES,luhnValid:luhnValid,
 luhnCheckDigit:luhnCheckDigit,cardBrand:cardBrand,formatCardNumber:formatCardNumber,maskCard:maskCard,
 validateExpiry:validateExpiry,validateCard:validateCard,makeCard:makeCard,generateTransactions:generateTransactions,
 spendingByCategory:spendingByCategory,spendingByMonth:spendingByMonth,totalSpent:totalSpent,topMerchants:topMerchants,
 budgetStatus:budgetStatus,searchTransactions:searchTransactions,hashString:hashString,qrMatrix:qrMatrix,
 barcodeBars:barcodeBars,formatMoney:formatMoney,passById:passById};
/* ---------- UI ---------- */
function h(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function btn(label,cls,fn){var b=h('button','appsb-btn '+(cls||''),label);b.type='button';b.addEventListener('click',fn);return b;}
function open(el,ctx){ctx=ctx||{};var storage=ctx.storage||null;
  function get(k,d){try{return storage?storage.get(k,d):d;}catch(e){return d;}}
  function set(k,v){try{if(storage)storage.set(k,v);}catch(e){}}
  var cards=get('wallet-cards',null);
  if(!cards){cards=[makeCard({number:'4242424242424242',name:'WHISKY BOSS',expMonth:'12',expYear:'29',design:0}),
    makeCard({number:'5555555555554444',name:'WHISKY BOSS',expMonth:'08',expYear:'28',design:3})];
    cards[0].balance=86420;cards[1].balance=23150;set('wallet-cards',cards);}
  var passes=get('wallet-passes',PASSES_SEED.slice(0,10));
  var txs=generateTransactions(777,90);
  var budget=get('wallet-budget',60000);
  var view='cards',selectedCard=cards[0]&&cards[0].id,selectedPass=null,txQuery='',txCat='all';
  el.innerHTML='';var root=h('div','appsb-root appsb-wallet');el.appendChild(root);
  var side=h('aside','appsb-side'),main=h('section','appsb-main');root.appendChild(side);root.appendChild(main);
  function drawQr(canvas,text){var m=qrMatrix(text,25),g=canvas.getContext('2d');
    var cell=canvas.width/25;g.fillStyle='#fff';g.fillRect(0,0,canvas.width,canvas.height);
    g.fillStyle='#111';m.forEach(function(row,y){row.forEach(function(v,x){
      if(v)g.fillRect(x*cell,y*cell,cell,cell);});});}
  function drawBarcode(canvas,text){var bars=barcodeBars(text),g=canvas.getContext('2d');
    g.fillStyle='#fff';g.fillRect(0,0,canvas.width,canvas.height);g.fillStyle='#111';
    var total=bars.reduce(function(s,b){return s+b+1;},0),unit=canvas.width/total,x=0;
    bars.forEach(function(b){g.fillRect(x,4,b*unit,canvas.height-8);x+=(b+1)*unit;});}
  function renderSide(){side.innerHTML='';side.appendChild(h('h2','appsb-h','👛 Wallet'));
    side.appendChild(h('div','appsb-warn','模擬錢包（示意）— demo only, no real cards or payments.'));
    [['cards','💳 Cards'],['passes','🎟 Passes'],['activity','🧾 Activity'],['insights','📊 Insights']].forEach(function(v){
      side.appendChild(btn(v[1],'appsb-nav'+(view===v[0]?' appsb-active':''),function(){view=v[0];render();}));});
    side.appendChild(h('div','appsb-card','Total balance: '+formatMoney(cards.reduce(function(s,c){return s+c.balance;},0))));
    side.appendChild(h('div','appsb-muted appsb-small',cards.length+' cards · '+passes.length+' passes'));}
  function cardEl(card){var d=DESIGNS[card.design%DESIGNS.length]||DESIGNS[0];
    var el2=h('div','appsb-bank-card'+(card.id===selectedCard?' appsb-selected':''));
    el2.style.background='linear-gradient(135deg,'+d.gradient[0]+','+d.gradient[1]+')';
    el2.appendChild(h('div','appsb-bank-brand',card.brand));
    el2.appendChild(h('div','appsb-bank-chip','▭'));
    el2.appendChild(h('div','appsb-bank-number','•••• •••• •••• '+card.last4));
    var row=h('div','appsb-bank-row');
    row.appendChild(h('span','',card.name));row.appendChild(h('span','','EXP '+card.expMonth+'/'+card.expYear));
    el2.appendChild(row);
    el2.appendChild(h('div','appsb-small','Balance '+formatMoney(card.balance)+' · limit '+formatMoney(card.limit)));
    el2.addEventListener('click',function(){selectedCard=card.id;render();});
    return el2;}
  function renderMain(){main.innerHTML='';
    if(view==='cards'){main.appendChild(h('h3','appsb-sub','💳 Your cards'));
      var stack=h('div','appsb-card-stack');cards.forEach(function(c){stack.appendChild(cardEl(c));});main.appendChild(stack);
      var sel=cards.filter(function(c){return c.id===selectedCard;})[0];
      if(sel){var actions=h('div','appsb-toolbar');
        actions.appendChild(btn('Pay NT$100 (simulated)','appsb-primary',function(){
          if(sel.balance>=100){sel.balance-=100;set('wallet-cards',cards);
            txs.unshift({id:'tx-'+Date.now(),merchant:'WhiskyBossPad Store',category:'shopping',amount:100,
              date:new Date().toISOString(),cardLast4:sel.last4,status:'completed'});
            if(ctx.notify)ctx.notify('Wallet','Paid NT$100 with '+sel.brand+' •••• '+sel.last4+' （示意）');render();}
          else if(ctx.notify)ctx.notify('Wallet','Insufficient simulated balance');}));
        actions.appendChild(btn('Top up NT$1,000','',function(){sel.balance+=1000;set('wallet-cards',cards);render();}));
        actions.appendChild(btn('Remove card','appsb-danger',function(){
          cards=cards.filter(function(c){return c.id!==sel.id;});selectedCard=cards[0]&&cards[0].id;
          set('wallet-cards',cards);render();}));
        main.appendChild(actions);
        var qr=h('canvas','appsb-qr');qr.width=150;qr.height=150;main.appendChild(qr);
        drawQr(qr,sel.brand+'-'+sel.last4+'-'+sel.name);
        main.appendChild(h('div','appsb-muted appsb-small','Demo QR-ish code for this card （示意，非真實付款碼）'));}
      renderAddCard();}
    else if(view==='passes'){main.appendChild(h('h3','appsb-sub','🎟 Passes'));
      if(selectedPass){var p=passById(passes,selectedPass);
        if(p){var big=h('div','appsb-pass-big');big.style.borderTop='8px solid '+p.color;
          big.appendChild(h('div','appsb-muted appsb-small',p.type.toUpperCase()));
          big.appendChild(h('h3','',p.title));big.appendChild(h('p','',p.detail));
          var qr2=h('canvas','appsb-qr');qr2.width=180;qr2.height=180;big.appendChild(qr2);drawQr(qr2,p.code);
          var bc=h('canvas','appsb-barcode');bc.width=280;bc.height=56;big.appendChild(bc);drawBarcode(bc,p.code);
          big.appendChild(h('div','appsb-muted appsb-small',p.code+' （示意）'));
          big.appendChild(btn('← All passes','',function(){selectedPass=null;render();}));
          main.appendChild(big);}}
      var grid=h('div','appsb-grid');
      passes.forEach(function(p){var card=h('div','appsb-pass');card.style.borderLeft='8px solid '+p.color;
        card.appendChild(h('div','appsb-muted appsb-small',p.type.toUpperCase()));
        card.appendChild(h('div','appsb-card-title',p.title));
        card.appendChild(h('div','appsb-small',p.detail));
        card.addEventListener('click',function(){selectedPass=p.id;render();});grid.appendChild(card);});
      main.appendChild(grid);
      main.appendChild(h('h3','appsb-sub','Add from catalogue'));
      var grid2=h('div','appsb-grid');
      PASSES_SEED.filter(function(p){return!passById(passes,p.id);}).forEach(function(p){
        var card=h('div','appsb-pass');card.style.borderLeft='8px solid '+p.color;
        card.appendChild(h('div','appsb-card-title',p.title));
        card.appendChild(btn('+ Add pass','appsb-small-btn',function(){passes.push(p);set('wallet-passes',passes);render();}));
        grid2.appendChild(card);});
      main.appendChild(grid2);}
    else if(view==='activity'){main.appendChild(h('h3','appsb-sub','🧾 Activity （示意）'));
      var bar=h('div','appsb-toolbar');
      var search=h('input','appsb-search');search.placeholder='Search merchants…';search.value=txQuery;
      search.addEventListener('input',function(){txQuery=search.value;renderMain();
        var s=main.querySelector('.appsb-search');if(s){s.focus();s.setSelectionRange(s.value.length,s.value.length);}});
      bar.appendChild(search);
      var sel=h('select','appsb-select');
      ['all'].concat(CATEGORIES).forEach(function(c){var o=h('option','',c);o.value=c;if(c===txCat)o.selected=true;sel.appendChild(o);});
      sel.addEventListener('change',function(){txCat=sel.value;renderMain();});bar.appendChild(sel);
      main.appendChild(bar);
      var list=searchTransactions(txs,txQuery,txCat);
      main.appendChild(h('div','appsb-muted appsb-small',list.length+' transactions · total '+formatMoney(totalSpent(list))));
      list.slice(0,60).forEach(function(t){var row=h('div','appsb-tx-row');
        row.appendChild(h('span','appsb-tx-merchant',t.merchant));
        row.appendChild(h('span','appsb-muted appsb-small',t.category+' · '+t.date.slice(0,10)+' · •••• '+t.cardLast4));
        row.appendChild(h('strong','appsb-tx-amount',(t.status==='refunded'?'+':'−')+formatMoney(t.amount)+
          (t.status==='refunded'?' (refunded)':'')));
        main.appendChild(row);});}
    else{main.appendChild(h('h3','appsb-sub','📊 Insights （示意）'));
      var byCat=spendingByCategory(txs),maxCat=Math.max.apply(null,Object.values(byCat).concat([1]));
      CATEGORIES.forEach(function(c){if(!byCat[c])return;var row=h('div','appsb-insight-row');
        row.appendChild(h('span','appsb-insight-label',c));
        var barWrap=h('div','appsb-bar-wrap');var fill=h('div','appsb-bar-fill');
        fill.style.width=(byCat[c]/maxCat*100)+'%';barWrap.appendChild(fill);row.appendChild(barWrap);
        row.appendChild(h('span','',formatMoney(byCat[c])));main.appendChild(row);});
      main.appendChild(h('h3','appsb-sub','By month'));
      spendingByMonth(txs).forEach(function(m){main.appendChild(h('div','appsb-stat-row',m.month+': '+formatMoney(m.total)));});
      main.appendChild(h('h3','appsb-sub','Top merchants'));
      topMerchants(txs,6).forEach(function(m){main.appendChild(h('div','appsb-stat-row',m.merchant+': '+formatMoney(m.total)));});
      var thisMonth=spendingByMonth(txs).slice(-1)[0];
      var spent=thisMonth?thisMonth.total:0,st=budgetStatus(spent,budget);
      main.appendChild(h('h3','appsb-sub','Monthly budget'));
      var row2=h('div','appsb-toolbar');row2.appendChild(h('span','','Budget NT$'));
      var bInput=h('input','appsb-search');bInput.type='number';bInput.value=budget;
      bInput.addEventListener('change',function(){budget=parseFloat(bInput.value)||budget;set('wallet-budget',budget);render();});
      row2.appendChild(bInput);main.appendChild(row2);
      main.appendChild(h('p','appsb-'+st.level,'Spent '+formatMoney(spent)+' of '+formatMoney(budget)+
        ' ('+st.pct+'%) · remaining '+formatMoney(st.remaining)));}}
  function renderAddCard(){var form=h('div','appsb-card');form.appendChild(h('h3','appsb-sub','＋ Add a card (demo)'));
    form.appendChild(h('p','appsb-muted appsb-small','Try 4242 4242 4242 4242 (Visa test number). Numbers are validated locally and never sent anywhere; only brand + last 4 digits are stored.'));
    function field(label,placeholder){var wrap=h('label','appsb-field');wrap.appendChild(h('span','appsb-small',label));
      var input=h('input','appsb-search');input.placeholder=placeholder;wrap.appendChild(input);
      form.appendChild(wrap);return input;}
    var num=field('Card number','4242 4242 4242 4242');
    var brandEl=h('div','appsb-muted appsb-small');form.appendChild(brandEl);
    num.addEventListener('input',function(){num.value=formatCardNumber(num.value);
      brandEl.textContent=num.value?('Detected: '+cardBrand(num.value)+(luhnValid(num.value)?' · Luhn ✓':' · Luhn ✗')):'';});
    var name=field('Cardholder name','WHISKY BOSS');
    var expM=field('Expiry month (MM)','12'),expY=field('Expiry year (YY)','29'),cvc=field('CVC','123');
    var designSel=h('select','appsb-select');
    DESIGNS.forEach(function(d,i){var o=h('option','',d.name);o.value=i;designSel.appendChild(o);});
    form.appendChild(designSel);
    var errors=h('div','appsb-errors');form.appendChild(errors);
    form.appendChild(btn('Add card','appsb-primary',function(){
      var result=validateCard({number:num.value,name:name.value,expMonth:expM.value,expYear:expY.value,cvc:cvc.value});
      if(!result.ok){errors.innerHTML='';result.errors.forEach(function(e){errors.appendChild(h('div','appsb-error','⚠ '+e));});return;}
      var card=makeCard({number:num.value,name:name.value,expMonth:expM.value,expYear:expY.value,design:Number(designSel.value)});
      cards.push(card);selectedCard=card.id;set('wallet-cards',cards);
      if(ctx.notify)ctx.notify('Wallet','Added '+card.brand+' •••• '+card.last4);
      render();}));
    main.appendChild(form);}
  function render(){renderSide();renderMain();}
  render();
  return{destroy:function(){el.innerHTML='';}};}
Module.open=open;
if(typeof WBP!=='undefined'){WBP.Wallet=Module;WBP.registerApp({id:'wallet',name:'Wallet',icon:'👛',category:'Finance',open:open});}
})();
