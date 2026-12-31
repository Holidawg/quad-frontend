// Handles API calls to the users database
const API_URL = "https://disc-assignment-5-users-api-aq7m.onrender.com/api/users"

// Request users
export async function getAllUsers(){
    const response = await fetch(API_URL)

    if (!response.ok){
        throw new Error("Could not load users")
    }

    const data = await response.json()

    return data
}