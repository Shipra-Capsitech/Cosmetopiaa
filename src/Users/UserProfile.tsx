import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../api/axios";

interface UserProfileData {
  userId: string;
  username: string;
  email: string;
  fullName?: string;
  phoneNumber?: string;
  joinedAt?: string;
}

interface UpdateUserPayload {
  name: string;
  email: string;
}

function UserProfile() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [isEditing, setIsEditing] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editForm, setEditForm] = useState<UpdateUserPayload>({
    name: "",
    email: "",
  });
  const [successMessage, setSuccessMessage] = useState("");

  const token = localStorage.getItem("token");
  const storedUserId = localStorage.getItem("userId");

  // ==========================================
  // 1. GET PROFILE - useQuery
  // ==========================================

  const {
    data: profile,
    isLoading,
    isError,
    error,
  } = useQuery<UserProfileData, Error>({
    queryKey: ["userProfile", storedUserId],

    queryFn: async () => {
      if (!token || !storedUserId) {
        throw new Error("Session expired. Please login again.");
      }

      const response = await API.get<UserProfileData>(
        `/auth/GetMe?id=${storedUserId}`,
        {
          headers: {
            Authorization: `Bearer ${token.trim()}`,
          },
        }
      );

      return response.data;
    },

    enabled: !!token && !!storedUserId,
  });

  // Update edit form when profile data arrives
  useEffect(() => {
    if (profile) {
      setEditForm({
        name: profile.username,
        email: profile.email,
      });
    }
  }, [profile]);

  // Redirect if session is missing
  useEffect(() => {
    if (!token || !storedUserId) {
      const timer = setTimeout(() => {
        navigate("/login");
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [token, storedUserId, navigate]);

  // ==========================================
  // 2. UPDATE PROFILE - useMutation
  // ==========================================

  const updateProfileMutation = useMutation({
    mutationFn: async (updatedData: UpdateUserPayload) => {
      if (!token || !storedUserId) {
        throw new Error("Session expired. Please login again.");
      }

      const response = await API.put(
        `/auth/UpdateMe/${storedUserId}`,
        updatedData,
        {
          headers: {
            Authorization: `Bearer ${token.trim()}`,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    },

    onSuccess: (response, updatedData) => {
      // Update React Query cache
      queryClient.setQueryData<UserProfileData>(
        ["userProfile", storedUserId],
        (oldData) =>
          oldData
            ? {
                ...oldData,
                username: updatedData.name,
                email: updatedData.email,
              }
            : oldData
      );

      // Update localStorage username
      localStorage.setItem("userName", updatedData.name);

      setSuccessMessage(
        response?.message || "Profile updated successfully!"
      );

      setIsEditing(false);

      // Refresh profile data from backend
      queryClient.invalidateQueries({
        queryKey: ["userProfile", storedUserId],
      });

      setTimeout(() => {
        setSuccessMessage("");
      }, 4000);
    },

    onError: (err: any) => {
      console.error("Profile Update Error:", err);
    },
  });

  // ==========================================
  // 3. FORM INPUT CHANGE
  // ==========================================

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // 4. HANDLE PROFILE UPDATE
  // ==========================================

  const handleProfileUpdate = (e: FormEvent) => {
    e.preventDefault();
    setSuccessMessage("");

    updateProfileMutation.mutate(editForm);
  };

  // ==========================================
  // 5. LOGOUT
  // ==========================================

  const handleGlobalLogout = () => {
    localStorage.clear();

    queryClient.clear();

    navigate("/login");
  };

  // ==========================================
  // 6. LOADING
  // ==========================================

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f4e9] px-4">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#ded5c5] border-t-[#89652d] rounded-full animate-spin mx-auto"></div>

          <p className="mt-4 text-[#665e52] font-medium">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // 7. ERROR
  // ==========================================

  const errorMessage = isError
    ? (error as any)?.response?.data?.message ||
      (error as any)?.response?.data ||
      error.message ||
      "Unable to load profile."
    : !token || !storedUserId
      ? "Session expired. Please login again."
      : updateProfileMutation.isError
        ? (updateProfileMutation.error as any)?.response?.data?.message ||
          (updateProfileMutation.error as any)?.response?.data ||
          updateProfileMutation.error.message ||
          "Unable to update profile."
        : "";

  return (
    <div className="min-h-screen bg-[#f8f4e9] text-[#30271d] font-sans">

      {/* MOBILE HEADER */}
      <header className="lg:hidden bg-[#fffdf7] border-b-4 border-[#89652d] px-5 py-4 flex justify-between items-center">
        <Link to="/">
          <h1 className="text-2xl font-extrabold italic text-[#89652d]">
            Cosmetopia
          </h1>
        </Link>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-2xl text-[#30271d] px-2"
          aria-label="Toggle navigation"
        >
          {sidebarOpen ? "✕" : "☰"}
        </button>
      </header>

      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside
          className={`
          fixed lg:sticky top-0 left-0 z-40
          w-64 h-screen bg-[#fffdf7]
          border-r-4 border-[#89652d]
          p-5
          transform transition-transform duration-300
          lg:translate-x-0 lg:flex-shrink-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        >
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            <h1 className="text-3xl font-extrabold italic text-[#89652d]">
              Cosmetopia
            </h1>
          </Link>

          {/* MENU */}
          <div className="mt-10 space-y-3">

            <Link
              to="/user"
              onClick={() => setSidebarOpen(false)}
              className="block px-4 py-3 rounded-xl text-[#30271d] font-medium transition-all hover:bg-[#f5ead8] hover:text-[#89652d]"
            >
              My Orders
            </Link>

            <Link
              to="/UserProfile"
              onClick={() => setSidebarOpen(false)}
              className="block px-4 py-3 rounded-xl bg-[#89652d] text-white font-semibold border border-[#89652d] shadow-[3px_3px_0px_#ded5c5]"
            >
              Profile
            </Link>

            <Link
              to="/"
              onClick={() => setSidebarOpen(false)}
              className="block px-4 py-3 rounded-xl text-[#30271d] font-medium transition-all hover:bg-[#f5ead8] hover:text-[#89652d]"
            >
              Products
            </Link>

            <button
              onClick={handleGlobalLogout}
              className="block w-full text-left px-4 py-3 rounded-xl text-[#30271d] font-medium transition-all hover:bg-red-50 hover:text-red-500"
            >
              Logout
            </button>

          </div>
        </aside>

        {/* MOBILE OVERLAY */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-[#30271d]/40 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* MAIN CONTENT */}
        <main
          className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10
        bg-[#f8f4e9]
        bg-[radial-gradient(#ded5c5_0.7px,transparent_0.7px)]
        bg-[size:14px_14px]"
        >

          <div className="max-w-5xl">

            {/* PAGE HEADER */}
            <header className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#30271d]">
                Account Overview
              </h2>

              <p className="text-[#665e52] mt-2 text-sm sm:text-base">
                Manage your profile information.
              </p>
            </header>

            {/* ERROR MESSAGE */}
            {errorMessage && (
              <div className="bg-red-50 border border-red-300 text-red-700 px-5 py-4 rounded-xl max-w-2xl mb-6">
                {typeof errorMessage === "string"
                  ? errorMessage
                  : "Something went wrong."}
              </div>
            )}

            {/* SUCCESS MESSAGE */}
            {successMessage && (
              <div className="bg-[#e5f6e9] border border-green-300 text-green-700 px-5 py-4 rounded-xl max-w-2xl mb-6">
                {successMessage}
              </div>
            )}

            {/* PROFILE CARD */}
            {profile && (
              <div className="bg-[#fffdf7] border border-[#89652d] rounded-2xl shadow-[6px_6px_0px_#89652d] p-5 sm:p-7 md:p-8 w-full max-w-3xl">

                {/* CARD HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pb-6 mb-6 border-b border-[#ded5c5]">

                  <div className="flex items-center gap-4 min-w-0">

                    {/* AVATAR */}
                    <div className="w-14 h-14 rounded-full bg-[#f5ead8] border border-[#89652d] flex items-center justify-center text-[#89652d] text-xl font-bold uppercase flex-shrink-0">
                      {profile.username?.charAt(0) || "U"}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-xl font-bold text-[#30271d] break-words">
                        {profile.username}
                      </h3>

                      <p className="text-sm text-[#665e52]">
                        Customer Account
                      </p>
                    </div>

                  </div>

                  {/* EDIT BUTTON */}
                  {!isEditing && (
                    <button
                      onClick={() => {
                        setIsEditing(true);
                        setSuccessMessage("");
                        updateProfileMutation.reset();
                      }}
                      className="w-full sm:w-auto px-6 py-3 bg-[#89652d] text-white font-semibold rounded-xl border border-[#89652d] shadow-[3px_3px_0px_#ded5c5] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_#ded5c5] transition-all"
                    >
                      Edit Profile
                    </button>
                  )}

                </div>

                {/* EDIT MODE */}
                {isEditing ? (
                  <form
                    onSubmit={handleProfileUpdate}
                    className="space-y-5"
                  >

                    {/* NAME */}
                    <div>
                      <label className="block text-sm font-semibold text-[#30271d] mb-2">
                        Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={editForm.name}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#fffdf7] border border-[#ded5c5] rounded-xl px-4 py-3 text-sm sm:text-base text-[#30271d] outline-none focus:border-[#89652d] focus:ring-2 focus:ring-[#f5ead8] transition"
                      />
                    </div>

                    {/* EMAIL */}
                    <div>
                      <label className="block text-sm font-semibold text-[#30271d] mb-2">
                        Email
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={editForm.email}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-[#fffdf7] border border-[#ded5c5] rounded-xl px-4 py-3 text-sm sm:text-base text-[#30271d] outline-none focus:border-[#89652d] focus:ring-2 focus:ring-[#f5ead8] transition"
                      />
                    </div>

                    {/* BUTTONS */}
                    <div className="flex flex-col sm:flex-row justify-end gap-4 pt-4">

                      <button
                        type="submit"
                        disabled={updateProfileMutation.isPending}
                        className="px-7 py-3 bg-[#89652d] text-white font-semibold rounded-xl border border-[#89652d] shadow-[3px_3px_0px_#ded5c5] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_#ded5c5] transition-all disabled:opacity-50"
                      >
                        {updateProfileMutation.isPending
                          ? "Saving..."
                          : "Save Changes"}
                      </button>

                      <button
                        type="button"
                        disabled={updateProfileMutation.isPending}
                        onClick={() => {
                          setIsEditing(false);

                          setEditForm({
                            name: profile.username,
                            email: profile.email,
                          });

                          updateProfileMutation.reset();
                        }}
                        className="px-7 py-3 bg-[#f0e8d7] text-[#30271d] font-semibold rounded-xl border border-[#89652d] hover:bg-[#ded5c5] transition-all"
                      >
                        Cancel
                      </button>

                    </div>
                  </form>

                ) : (

                  /* VIEW MODE */
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    {/* USERNAME */}
                    <div className="bg-[#f8f4e9] rounded-xl p-4 border border-[#ded5c5]">
                      <p className="text-sm text-[#665e52] mb-2">
                        Username
                      </p>

                      <p className="text-base sm:text-lg font-bold text-[#30271d] break-words">
                        {profile.username}
                      </p>
                    </div>

                    {/* EMAIL */}
                    <div className="bg-[#f8f4e9] rounded-xl p-4 border border-[#ded5c5]">
                      <p className="text-sm text-[#665e52] mb-2">
                        Email
                      </p>

                      <p className="text-base sm:text-lg font-bold text-[#30271d] break-all">
                        {profile.email}
                      </p>
                    </div>

                    {/* USER ID */}
                    <div className="bg-[#f8f4e9] rounded-xl p-4 border border-[#ded5c5] sm:col-span-2">
                      <p className="text-sm text-[#665e52] mb-2">
                        User ID
                      </p>

                      <p className="text-sm font-mono text-[#30271d] break-all">
                        {profile.userId}
                      </p>
                    </div>

                  </div>
                )}

              </div>
            )}

          </div>
        </main>

      </div>
    </div>
  );
}

export default UserProfile;