export interface StateDistrictEntry {
  state: string;
  districts: string[];
}

export const INDIAN_STATES_AND_DISTRICTS: StateDistrictEntry[] = [
  {
    state: 'Andhra Pradesh',
    districts: ['Visakhapatnam', 'Vijayawada (NTR)', 'Guntur', 'Tirupati', 'Kurnool', 'Kakinada'],
  },
  {
    state: 'Assam',
    districts: ['Kamrup Metropolitan', 'Dibrugarh', 'Jorhat', 'Silchar (Cachar)', 'Nagaon'],
  },
  {
    state: 'Bihar',
    districts: ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur', 'Darbhanga', 'Purnia'],
  },
  {
    state: 'Chhattisgarh',
    districts: ['Raipur', 'Bilaspur', 'Durg', 'Korba', 'Jagdalpur (Bastar)'],
  },
  {
    state: 'Delhi (NCT)',
    districts: ['New Delhi', 'Central Delhi', 'South Delhi', 'North Delhi', 'East Delhi', 'West Delhi'],
  },
  {
    state: 'Gujarat',
    districts: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Gandhinagar'],
  },
  {
    state: 'Haryana',
    districts: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Hisar', 'Karnal'],
  },
  {
    state: 'Jharkhand',
    districts: ['Ranchi', 'East Singhbhum (Jamshedpur)', 'Dhanbad', 'Bokaro', 'Hazaribagh'],
  },
  {
    state: 'Karnataka',
    districts: ['Bengaluru Urban', 'Mysuru', 'Dharwad', 'Dakshina Kannada (Mangaluru)', 'Belagavi'],
  },
  {
    state: 'Kerala',
    districts: ['Thiruvananthapuram', 'Ernakulam', 'Kozhikode', 'Thrissur', 'Kollam'],
  },
  {
    state: 'Madhya Pradesh',
    districts: ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Rewa'],
  },
  {
    state: 'Maharashtra',
    districts: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Chhatrapati Sambhajinagar', 'Kolhapur', 'Solapur'],
  },
  {
    state: 'Odisha',
    districts: ['Khordha (Bhubaneswar)', 'Cuttack', 'Puri', 'Sambalpur', 'Sundargarh'],
  },
  {
    state: 'Punjab',
    districts: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda'],
  },
  {
    state: 'Rajasthan',
    districts: ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner'],
  },
  {
    state: 'Tamil Nadu',
    districts: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli'],
  },
  {
    state: 'Telangana',
    districts: ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Rangareddy'],
  },
  {
    state: 'Uttar Pradesh',
    districts: ['Lucknow', 'Kanpur Nagar', 'Varanasi', 'Agra', 'Prayagraj', 'Meerut', 'Gorakhpur'],
  },
  {
    state: 'Uttarakhand',
    districts: ['Dehradun', 'Haridwar', 'Nainital', 'Udham Singh Nagar', 'Almora'],
  },
  {
    state: 'West Bengal',
    districts: ['Kolkata', 'Howrah', 'Darjeeling', 'North 24 Parganas', 'Paschim Bardhaman'],
  },
  {
    state: 'Other State / Union Territory',
    districts: ['Enter District Manually'],
  },
];
