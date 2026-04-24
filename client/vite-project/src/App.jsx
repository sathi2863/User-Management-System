import React, { useEffect, useState } from "react";
import { Users, Plus, Check, X } from "lucide-react";


// UI part components
import StatsCard from "./components/StatsCard";
import SearchBar from "./components/SearchBar";
import UserTable from "./components/UserTable";
import UserModel from "./components/UserModel";


// API backend connection
import {
  getUsers,
  searchUsers,
  getStats,
  addUser,
  updateUser,
  deleteUser,
} from "./api/userApi";

function App() {
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);

  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
  });
  console.log("STATS STATE:", stats);

  const [searchTerm, setSearchTerm] = useState("");
  const [isModelOpen, setIsModelOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    status: "Active",
  });

  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  const statusOptions = ["Active", "Inactive"];

  // ================= FETCH USERS =================
  const fetchUsers = async () => {
    try {
      const data = await getUsers(currentPage, itemsPerPage);

      setUsers(data?.users || []);
      setTotalPages(data?.totalPages || 1);
      setTotalUsers(data?.totalUsers || 0);

    } catch (error) {
      console.log("FETCH USERS ERROR:", error);
      setUsers([]);
    }
  };

  // ================= FETCH STATS =================
  const fetchStats = async () => {
  try {
    const data = await getStats();

     console.log("STATS DATA FROM API:", data);// 👈 MUST ADD

    setStats({
      total: data.total || 0,
      active: data.active || 0,
      inactive: data.inactive || 0,
    });

  } catch (error) {
    console.log("STATS ERROR:", error);
  }
};


  // ================= SEARCH =================
  const handleSearch = async (page = 1) => {
  try {
    setCurrentPage(page);

    // যদি search term empty হয়
    if (!searchTerm.trim()) {
      fetchUsers();
      return;
    }

    const data = await searchUsers(searchTerm, page, itemsPerPage);

    setUsers(data?.users || []);
    setTotalPages(data?.totalPages || 1);
    setTotalUsers(data?.totalUsers || 0);
  } catch (error) {
    console.log("SEARCH ERROR:", error);
    setUsers([]);
  }
};



  // ================= SUBMIT =================
  const handleSubmit = async () => {
  if (!formData.name || !formData.email || !formData.phone) {
    alert("Fill all fields");
    return;
  }

  setLoading(true);

  try {
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      status: formData.status,
    };

    if (editingItem?._id) {
      await updateUser(editingItem._id, payload);
    } else {
      await addUser(payload);
    }

    closeModel();
    fetchUsers();
    fetchStats(); 
  } catch (error) {
    console.log("SUBMIT ERROR:", error);
    alert(error.message || "Something went wrong");
  } finally {
    setLoading(false);
  }
};

  // ================= DELETE =================
  const handleDelete = async (id) => {
  try {
    if (window.confirm("Are you sure?")) {
      await deleteUser(id);
      fetchUsers();
      fetchStats(); 
    }
  } catch (error) {
    console.log("DELETE ERROR:", error);
  }
};


  // ================= OPEN MODEL =================
  const openModel = (item = null) => {
    setIsModelOpen(true);

    if (item) {
      setEditingItem(item);
      setFormData({
        name: item?.name || "",
        email: item?.email || "",
        phone: item?.phone || "",
        status: item?.status || "Active",
      });
    } else {
      setEditingItem(null);
      setFormData({
        name: "",
        email: "",
        phone: "",
        status: "Active",
      });
    }
  };

  // ================= CLOSE MODEL =================
  const closeModel = () => {
    setIsModelOpen(false);
    setEditingItem(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      status: "Active",
    });
  };

  // ================= EFFECT =================
useEffect(() => {
  if (searchTerm.trim()) {
    handleSearch(currentPage);
  } else {
    fetchUsers();
  }
}, [currentPage, itemsPerPage, searchTerm]);

useEffect(() => {
  const delay = setTimeout(() => {
    handleSearch(1);
  }, 300); // debounce

  return () => clearTimeout(delay);
}, [searchTerm]);


useEffect(() => {
  fetchStats();
}, [users]);



  return (
    <div className="min-h-screen bg-gray-950">

      {/* HEADER */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500 rounded-lg">
              <Users className="text-gray-900" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                User Management
              </h1>
              <p className="text-gray-400">MERN Stack App</p>
            </div>
          </div>

          <button
            onClick={() => openModel()}
            className="flex items-center gap-2 bg-green-500 text-gray-900 px-4 py-2 rounded-lg font-semibold"
          >
            <Plus size={18} /> Add User
          </button>

        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-4 py-8">

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <StatsCard
            title="Total Users"
            value={{ number: stats.total }}
            icon={Users}
            bgIcon="bg-indigo-500"
            gradient="from-indigo-900 to-indigo-700"
          />

          <StatsCard
            title="Active Users"
            value={{ number: stats.active }}
            icon={Check}
            bgIcon="bg-green-500"
            gradient="from-green-900 to-green-700"
          />

          <StatsCard
            title="Inactive Users"
            value={{ number: stats.inactive }}
            icon={X}
            bgIcon="bg-red-500"
            gradient="from-red-900 to-red-700"
          />

        </div>

        {/* SEARCH */}
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          onClear={() => {
            setSearchTerm("");
            setCurrentPage(1);
          }}
          itemsPerpage={itemsPerPage}
          onItemPerPageChange={(val) => {
            setItemsPerPage(Number(val));
            setCurrentPage(1);
          }}
          currentPage={currentPage}
          totalUsers={totalUsers}
        />

        {/* TABLE */}
        <UserTable
          users={users}
          onEdit={openModel}
          onDelete={handleDelete}
          currentPage={currentPage}
          totalPages={totalPages}
          onPagechange={setCurrentPage}
        />

        {/* MODAL */}
        <UserModel
          isOpen={isModelOpen}
          onClose={closeModel}
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          loading={loading}
          status={statusOptions}
        />

      </main>
    </div>
  );
}

export default App;
