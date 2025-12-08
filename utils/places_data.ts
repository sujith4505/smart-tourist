interface StateData {
  touristPlaces: string[];
  hotels: string[];
  policeStations: string[];
  hospitals: string[];
}

export const placesData: { [key: string]: StateData } = {
  // Populated States (Existing)
  "Delhi": {
    touristPlaces: ["India Gate", "Qutub Minar", "Humayun's Tomb", "Red Fort", "Lotus Temple"],
    hotels: ["The Leela Palace", "The Oberoi", "Taj Mahal Hotel", "ITC Maurya"],
    policeStations: ["Connaught Place Police Station", "Parliament Street Police Station", "Chanakyapuri Police Station"],
    hospitals: ["AIIMS, New Delhi", "Sir Ganga Ram Hospital", "Max Healthcare Saket"],
  },
  "Maharashtra": {
    touristPlaces: ["Gateway of India, Mumbai", "Ajanta & Ellora Caves", "Shirdi", "Mahabaleshwar"],
    hotels: ["The Taj Mahal Palace, Mumbai", "The Oberoi, Mumbai", "JW Marriott Pune"],
    policeStations: ["Colaba Police Station, Mumbai", "Pune City Police Station", "Nagpur City Police"],
    hospitals: ["Kokilaben Dhirubhai Ambani Hospital", "Jaslok Hospital", "Deenanath Mangeshkar Hospital"],
  },
  "Goa": {
    touristPlaces: ["Calangute Beach", "Basilica of Bom Jesus", "Dudhsagar Falls", "Fort Aguada"],
    hotels: ["Taj Exotica Resort & Spa", "W Goa", "The Leela Goa"],
    policeStations: ["Panaji Town Police Station", "Calangute Police Station", "Margao Town Police Station"],
    hospitals: ["Goa Medical College and Hospital", "Manipal Hospital Goa", "Apollo Victor Hospital"],
  },
  "Rajasthan": {
    touristPlaces: ["Hawa Mahal, Jaipur", "City Palace, Udaipur", "Mehrangarh Fort, Jodhpur", "Jaisalmer Fort"],
    hotels: ["Umaid Bhawan Palace, Jodhpur", "Rambagh Palace, Jaipur", "The Oberoi Udaivilas"],
    policeStations: ["Jaipur Commissionerate", "Udaipur District Police", "Jodhpur Police"],
    hospitals: ["SMS Hospital, Jaipur", "Fortis Escorts Hospital, Jaipur", "AIIMS Jodhpur"],
  },
  "Uttar Pradesh": {
    touristPlaces: ["Taj Mahal, Agra", "Varanasi Ghats", "Agra Fort", "Fatehpur Sikri"],
    hotels: ["The Oberoi Amarvilas, Agra", "Jaypee Palace Hotel, Agra", "Taj Ganges, Varanasi"],
    policeStations: ["Lucknow Police Station", "Varanasi Cantt Police Station", "Agra Tourist Police Station"],
    hospitals: ["Sanjay Gandhi Postgraduate Institute of Medical Sciences", "Medanta Hospital Lucknow", "BHU Hospital"],
  },
  "West Bengal": {
    touristPlaces: ["Victoria Memorial, Kolkata", "Darjeeling Himalayan Railway", "Sundarbans National Park", "Howrah Bridge"],
    hotels: ["The Oberoi Grand, Kolkata", "ITC Sonar, Kolkata", "Mayfair Darjeeling"],
    policeStations: ["Lalbazar Police Headquarters", "Park Street Police Station", "Darjeeling Sadar Police Station"],
    hospitals: ["Apollo Gleneagles Hospital", "Fortis Hospital, Kolkata", "Peerless Hospital"],
  },
  "Kerala": {
    touristPlaces: ["Alleppey Backwaters", "Munnar Tea Gardens", "Fort Kochi", "Periyar National Park"],
    hotels: ["Kumarakom Lake Resort", "Brunton Boatyard, Kochi", "The Leela Kovalam"],
    policeStations: ["Thiruvananthapuram City Police", "Kochi City Police", "Munnar Police Station"],
    hospitals: ["Aster Medcity, Kochi", "Amrita Hospital", "KIMS Hospital Trivandrum"],
  },
  
  // Newly Added States & UTs
  "Andaman and Nicobar Islands": {
    touristPlaces: ["Cellular Jail", "Radhanagar Beach, Havelock", "Ross Island", "Chidiya Tapu"],
    hotels: ["Taj Exotica Resort & Spa, Havelock", "SeaShell, Port Blair", "Barefoot at Havelock"],
    policeStations: ["Aberdeen Police Station, Port Blair", "Havelock Police Station"],
    hospitals: ["G.B. Pant Hospital, Port Blair", "CHC Havelock"],
  },
  "Andhra Pradesh": {
    touristPlaces: ["Tirumala Temple, Tirupati", "Borra Caves, Visakhapatnam", "Araku Valley", "Sri Durga Malleswara Swamy Varla Devasthanam"],
    hotels: ["Novotel Visakhapatnam Varun Beach", "The Gateway Hotel, Visakhapatnam", "Marasa Sarovar Premiere, Tirupati"],
    policeStations: ["Visakhapatnam City Police Commissionerate", "Vijayawada City Police"],
    hospitals: ["Apollo Hospitals, Visakhapatnam", "Manipal Hospital, Vijayawada", "SVIMS, Tirupati"],
  },
  "Arunachal Pradesh": {
    touristPlaces: ["Tawang Monastery", "Ziro Valley", "Sela Pass", "Namdapha National Park"],
    hotels: ["Hotel Pemaling, Tawang", "Donyi Hango Homestay, Ziro", "Hotel Donyi Polo Ashok, Itanagar"],
    policeStations: ["Itanagar Police Station", "Tawang Police Station"],
    hospitals: ["Tomo Riba Institute of Health & Medical Sciences", "Ramakrishna Mission Hospital, Itanagar"],
  },
  "Assam": {
    touristPlaces: ["Kaziranga National Park", "Kamakhya Temple, Guwahati", "Majuli Island", "Umananda Temple"],
    hotels: ["Vivanta Guwahati", "Radisson Blu Hotel Guwahati", "IORA - The Retreat, Kaziranga"],
    policeStations: ["Guwahati City Police", "Dispur Police Station"],
    hospitals: ["Gauhati Medical College and Hospital", "Apollo Hospitals, Guwahati"],
  },
  "Bihar": {
    touristPlaces: ["Mahabodhi Temple, Bodh Gaya", "Nalanda University Ruins", "Patna Sahib Gurudwara", "Vikramshila"],
    hotels: ["Hotel Maurya, Patna", "Lemon Tree Premier, Patna", "The Royal Residency, Bodh Gaya"],
    policeStations: ["Patna Police Headquarters", "Gaya Police Station"],
    hospitals: ["AIIMS Patna", "Paras HMRI Hospital, Patna", "Indira Gandhi Institute of Medical Sciences"],
  },
  "Chandigarh": {
    touristPlaces: ["Rock Garden", "Sukhna Lake", "Rose Garden", "Capitol Complex"],
    hotels: ["Hyatt Regency Chandigarh", "The Lalit Chandigarh", "JW Marriott Hotel Chandigarh"],
    policeStations: ["Chandigarh Police Headquarters, Sector 9", "Sector 17 Police Station"],
    hospitals: ["PGIMER", "Fortis Hospital, Mohali (nearby)", "Government Medical College & Hospital, Sector 32"],
  },
  "Chhattisgarh": {
    touristPlaces: ["Chitrakote Falls", "Bastar Palace", "Kanger Valley National Park", "Danteshwari Temple"],
    hotels: ["Hyatt Raipur", "Babylon International", "Courtyard by Marriott, Raipur"],
    policeStations: ["Raipur District Police", "Bilaspur Police Station"],
    hospitals: ["AIIMS Raipur", "Ramkrishna Care Hospitals, Raipur"],
  },
  "Dadra and Nagar Haveli and Daman and Diu": {
    touristPlaces: ["Devka Beach, Daman", "Jampore Beach, Daman", "Diu Fort", "Ghoghla Beach, Diu"],
    hotels: ["The Deltin, Daman", "Radhika Beach Resort, Diu", "Miramar Hotel, Daman"],
    policeStations: ["Daman Police Station", "Diu Police Station", "Silvassa Police Station"],
    hospitals: ["Government Hospital, Daman", "Government Hospital, Diu", "Shri Vinoba Bhave Civil Hospital, Silvassa"],
  },
  "Gujarat": {
    touristPlaces: ["Statue of Unity", "Rann of Kutch", "Somnath Temple", "Gir National Park"],
    hotels: ["Hyatt Regency Ahmedabad", "The Grand Bhagwati", "Neelkanth Sarovar Premiere"],
    policeStations: ["Ahmedabad City Police", "Surat Police Commissionerate"],
    hospitals: ["Apollo Hospitals, Ahmedabad", "Sterling Hospital", "Civil Hospital, Ahmedabad"],
  },
  "Haryana": {
    touristPlaces: ["Kingdom of Dreams, Gurugram", "Sultanpur National Park", "Kurukshetra", "Yadavindra Gardens, Pinjore"],
    hotels: ["The Oberoi, Gurugram", "Trident, Gurugram", "The Leela Ambience Gurugram Hotel"],
    policeStations: ["Gurugram Police Commissionerate", "Faridabad Police"],
    hospitals: ["Medanta - The Medicity", "Fortis Memorial Research Institute", "Artemis Hospital"],
  },
  "Himachal Pradesh": {
    touristPlaces: ["Shimla Mall Road", "Rohtang Pass, Manali", "Dharamshala (McLeod Ganj)", "Spiti Valley"],
    hotels: ["The Oberoi Cecil, Shimla", "Wildflower Hall, Shimla", "Hyatt Regency Dharamshala Resort"],
    policeStations: ["Shimla District Police", "Kullu District Police", "Kangra Police"],
    hospitals: ["Indira Gandhi Medical College (IGMC), Shimla", "Fortis Hospital, Kangra", "Dr. Rajendra Prasad Government Medical College"],
  },
  "Jammu and Kashmir": {
    touristPlaces: ["Dal Lake, Srinagar", "Gulmarg Gondola", "Vaishno Devi Temple, Katra", "Pahalgam"],
    hotels: ["The Lalit Grand Palace, Srinagar", "Khyber Himalayan Resort & Spa, Gulmarg", "Vivanta Dal View, Srinagar"],
    policeStations: ["Jammu & Kashmir Police Headquarters", "Srinagar Police Control Room"],
    hospitals: ["SKIMS, Soura", "Government Medical College, Jammu", "Shri Mata Vaishno Devi Narayana Superspeciality Hospital"],
  },
  "Jharkhand": {
    touristPlaces: ["Dassam Falls, Ranchi", "Betla National Park", "Jagannath Temple, Ranchi", "Parasnath Hill"],
    hotels: ["Radisson Blu Hotel, Ranchi", "Chanakya BNR Hotel", "Le Lac Sarovar Portico"],
    policeStations: ["Ranchi Police", "Jamshedpur Police"],
    hospitals: ["Rajendra Institute of Medical Sciences (RIMS)", "Medica Superspecialty Hospital, Ranchi", "Tata Main Hospital"],
  },
  "Karnataka": {
    touristPlaces: ["Hampi Ruins", "Mysore Palace", "Coorg (Madikeri)", "Gokarna Beaches"],
    hotels: ["The Oberoi, Bengaluru", "ITC Gardenia, a Luxury Collection Hotel", "Evolve Back, Coorg"],
    policeStations: ["Bengaluru City Police", "Mysuru City Police"],
    hospitals: ["NIMHANS", "Manipal Hospital, Bangalore", "Fortis Hospital, Bannerghatta Road"],
  },
  "Ladakh": {
    touristPlaces: ["Pangong Tso Lake", "Nubra Valley", "Magnetic Hill", "Leh Palace"],
    hotels: ["The Grand Dragon Ladakh", "The Zen Ladakh", "Ladakh Sarai Resort"],
    policeStations: ["Leh Police Station", "Kargil Police Station"],
    hospitals: ["Sonam Norboo Memorial Hospital, Leh", "District Hospital, Kargil"],
  },
  "Lakshadweep": {
    touristPlaces: ["Agatti Island", "Bangaram Atoll", "Kavaratti Island", "Minicoy Island"],
    hotels: ["Bangaram Island Resort", "Agatti Island Beach Resort", "Kadmat Beach Resort"],
    policeStations: ["Kavaratti Police Station", "Minicoy Police Station"],
    hospitals: ["Indira Gandhi Hospital, Kavaratti", "Government Hospital, Agatti"],
  },
  "Madhya Pradesh": {
    touristPlaces: ["Khajuraho Temples", "Sanchi Stupa", "Kanha National Park", "Gwalior Fort"],
    hotels: ["Jehan Numa Palace Hotel, Bhopal", "Taj Lakefront, Bhopal", "Radisson Blu Hotel, Indore"],
    policeStations: ["Bhopal Police", "Indore Police"],
    hospitals: ["AIIMS Bhopal", "Bansal Hospital, Bhopal", "Choithram Hospital, Indore"],
  },
  "Manipur": {
    touristPlaces: ["Loktak Lake", "Kangla Fort", "Ima Keithel (Mother's Market)", "Dzukou Valley (shared with Nagaland)"],
    hotels: ["Classic Grande, Imphal", "The Sangai Hotel", "Hotel Imphal"],
    policeStations: ["Imphal City Police", "Manipur Police Headquarters"],
    hospitals: ["Jawaharlal Nehru Institute of Medical Sciences (JNIMS)", "Shija Hospitals and Research Institute"],
  },
  "Meghalaya": {
    touristPlaces: ["Cherrapunji (Sohra)", "Dawki River", "Living Root Bridges", "Umiam Lake"],
    hotels: ["Ri Kynjai - Serenity By The Lake", "Hotel Polo Towers, Shillong", "Vivanta Meghalaya, Shillong"],
    policeStations: ["Shillong Police", "East Khasi Hills District Police"],
    hospitals: ["NEIGRIHMS", "Bethany Hospital, Shillong", "Woodland Hospital"],
  },
  "Mizoram": {
    touristPlaces: ["Vantawng Falls", "Phawngpui National Park", "Solomon's Temple, Aizawl", "Reiek Tlang"],
    hotels: ["Hotel Regency, Aizawl", "The Grand Hotel, Aizawl", "Hotel Floria"],
    policeStations: ["Aizawl Police Station", "Mizoram Police Headquarters"],
    hospitals: ["Zoram Medical College (ZMC)", "Ebenezer Medical Center", "Synod Hospital"],
  },
  "Nagaland": {
    touristPlaces: ["Dzukou Valley", "Hornbill Festival Venue (Kisama Heritage Village)", "Kohima War Cemetery", "Khonoma Village"],
    hotels: ["Hotel Japfu, Kohima", "Vivor Hotel, Kohima", "Niathu Resort, Dimapur"],
    policeStations: ["Kohima Police", "Dimapur Police"],
    hospitals: ["Naga Hospital Authority Kohima (NHAK)", "CIHSR (Referral Hospital), Dimapur"],
  },
  "Odisha": {
    touristPlaces: ["Konark Sun Temple", "Jagannath Temple, Puri", "Chilika Lake", "Lingaraj Temple"],
    hotels: ["Mayfair Lagoon, Bhubaneswar", "Trident, Bhubaneswar", "Mayfair Heritage, Puri"],
    policeStations: ["Bhubaneswar-Cuttack Police Commissionerate", "Puri District Police"],
    hospitals: ["AIIMS Bhubaneswar", "Apollo Hospitals, Bhubaneswar", "SCB Medical College and Hospital, Cuttack"],
  },
  "Puducherry": {
    touristPlaces: ["French Quarter (White Town)", "Auroville", "Paradise Beach", "Aurobindo Ashram"],
    hotels: ["Palais de Mahe - CGH Earth", "The Promenade", "Le Dupleix"],
    policeStations: ["Puducherry Police Headquarters", "Orleanpet Police Station"],
    hospitals: ["JIPMER", "Indira Gandhi Government General Hospital & Post Graduate Institute"],
  },
  "Punjab": {
    touristPlaces: ["Golden Temple, Amritsar", "Jallianwala Bagh", "Wagah Border Ceremony", "Virasat-e-Khalsa"],
    hotels: ["Hyatt Regency Amritsar", "Taj Swarna, Amritsar", "Radisson Blu Hotel, Ludhiana"],
    policeStations: ["Amritsar City Police", "Ludhiana Police Commissionerate"],
    hospitals: ["Dayanand Medical College & Hospital (DMCH), Ludhiana", "Fortis Hospital, Ludhiana", "Post Graduate Institute of Medical Education & Research (PGIMER), Chandigarh (nearby)"],
  },
  "Sikkim": {
    touristPlaces: ["Tsomgo Lake", "Nathula Pass", "Rumtek Monastery", "Gurudongmar Lake"],
    hotels: ["Mayfair Spa Resort & Casino, Gangtok", "The Elgin Nor-Khill, Gangtok", "Tashiling Residency Hotel & Spa"],
    policeStations: ["Gangtok Sadar Police Station", "Sikkim Police Headquarters"],
    hospitals: ["STNM Hospital, Gangtok", "Central Referral Hospital (Manipal)"],
  },
  "Tamil Nadu": {
    touristPlaces: ["Meenakshi Amman Temple, Madurai", "Marina Beach, Chennai", "Ooty (Udhagamandalam)", "Ramanathaswamy Temple, Rameswaram"],
    hotels: ["Taj Coromandel, Chennai", "The Leela Palace, Chennai", "Heritage Madurai"],
    policeStations: ["Greater Chennai Police", "Madurai City Police"],
    hospitals: ["Apollo Hospitals, Chennai", "Christian Medical College (CMC), Vellore", "MIOT International"],
  },
  "Telangana": {
    touristPlaces: ["Charminar, Hyderabad", "Golconda Fort", "Ramoji Film City", "Hussain Sagar Lake"],
    hotels: ["Taj Falaknuma Palace, Hyderabad", "Park Hyatt Hyderabad", "ITC Kohenur, a Luxury Collection Hotel"],
    policeStations: ["Hyderabad City Police", "Cyberabad Police Commissionerate"],
    hospitals: ["Nizam's Institute of Medical Sciences (NIMS)", "Yashoda Hospitals", "Apollo Hospitals, Jubilee Hills"],
  },
  "Tripura": {
    touristPlaces: ["Ujjayanta Palace", "Neermahal", "Unakoti", "Tripura Sundari Temple"],
    hotels: ["Hotel Polo Towers, Agartala", "Hotel Sonar Tori", "Ginger Agartala"],
    policeStations: ["Agartala Police", "West Tripura District Police"],
    hospitals: ["Govind Ballabh Pant (GBP) Hospital", "ILS Hospitals, Agartala", "Tripura Medical College & Dr. B.R. Ambedkar Memorial Teaching Hospital"],
  },
  "Uttarakhand": {
    touristPlaces: ["Nainital Lake", "Rishikesh (Laxman Jhula)", "Jim Corbett National Park", "Valley of Flowers"],
    hotels: ["JW Marriott Mussoorie Walnut Grove Resort & Spa", "Ananda in the Himalayas", "The Leela Palace, Rishikesh (coming soon)"],
    policeStations: ["Dehradun Police", "Nainital Police"],
    hospitals: ["AIIMS Rishikesh", "Max Super Speciality Hospital, Dehradun", "Himalayan Hospital, Jolly Grant"],
  },
};
