const API_URL = "http://localhost:5001/api/v2/users";


// get users with pagination
export const getUsers = async (page = 1, limit = 5) => {
    const res = await fetch(`${API_URL}?page=${page}&limit=${limit}`, {
  credentials: "include",
});

    
    if (!res.ok) throw new Error("Failed to fetch users");

    return res.json();
};

//Search users
export const searchUsers = async (term = "", page = 1, limit = 5) => {
    const res = await fetch(
        `${API_URL}/search?search=${encodeURIComponent(term)}&page=${page}&limit=${limit}`, {
    credentials: "include",
  });

    if (!res.ok) throw new Error("Failed to search users");
    return res.json();
};


//Get stats
export const getStats = async () => {
    const res = await fetch(`${API_URL}/status` , {
    credentials: "include",});
    if(!res.ok) throw new Error("Failed to fetch stats");
    return res.json();
};

// add new user
export const addUser = async (data) => {
   const res = await fetch(API_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify(data),
});


    const text = await res.text(); // 

    console.log("RAW RESPONSE:", text);

    let result;
    try {
        result = JSON.parse(text);
    } catch (e) {
        throw new Error("Server did not return JSON. Check backend/API_URL");
    }

    if (!res.ok) {
        throw new Error(result.message || "Failed to add user");
    }

    return result;
};


// update existing user
export const updateUser = async (id, data) => {
    const res = await fetch(`${API_URL}/${id}`, {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify(data),
});

    const result = await res.json();

    if (!res.ok) {
        throw new Error(result.message || "Failed to update user");
    }

    return result;
};

//delete user
export const deleteUser = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
  method: "DELETE",
  credentials: "include",
});


    if(!res.ok) throw new Error("Failed to delete users");
    return res.json();
};

