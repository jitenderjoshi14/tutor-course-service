const axios = require('axios');

async function fetchProfileForCourse(userId) {
  if (!userId) return null;

  // Convert userId to string if it's an ObjectId
  const userIdString = userId.toString();

  try {
    const response = await axios.get(`http://localhost:5001/fetch-profile-for-course/${userIdString}`);

    return response.data;
  } catch (err) {
    console.error('Error fetching profile for course creator:', err.message || err);
    return null;
  }
}

module.exports = { fetchProfileForCourse };
