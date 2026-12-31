
import { useEffect, useState } from "react";
import { User, Menu, X } from "lucide-react";
import API from "../api/axios";

interface UserProfile {
  userId: string;
  name: string;
  email: string;
  role: string;
}

function Settings() {
  const [profile, setProfile] = useState<UserProfile>({
    userId: "",
    name: "",
    email: "",
    role: "User",
  });

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // GET LOGGED-IN USER
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedUser = localStorage.getItem("user");

        let userId = localStorage.getItem("userId") || "";

        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          userId = parsed.userId || parsed.id || userId;
        }

        if (!userId) {
          console.error("User ID not found");
          return;
        }

        const response = await API.get(
          `/auth/GetMe?id=${userId}`
        );

        const data = response.data;
        const fullName = data.username || data.name || "";

        setProfile({
          userId: data.userId || userId,
          name: fullName,
          email: data.email || "",
          role: localStorage.getItem("user_role") || "Admin",
        });

        const nameParts = fullName.trim().split(" ");

        setFirstName(nameParts[0] || "");
        setLastName(nameParts.slice(1).join(" ") || "");

      } catch (error) {
        console.error("Failed to load profile", error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  // SAVE PROFILE
  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage("");

      const fullName = `${firstName} ${lastName}`.trim();

      if (!fullName) {
        setMessage("Name cannot be empty");
        return;
      }

      if (!profile.email.trim()) {
        setMessage("Email cannot be empty");
        return;
      }

      await API.put(
        `/auth/UpdateMe/${profile.userId}`,
        {
          name: fullName,
          email: profile.email.trim(),
        }
      );

      setProfile((prev) => ({
        ...prev,
        name: fullName,
        email: profile.email.trim(),
      }));

      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const parsed = JSON.parse(storedUser);

        const updatedUser = {
          ...parsed,
          name: fullName,
          email: profile.email.trim(),
          role: profile.role,
          userId: profile.userId,
        };

        localStorage.setItem(
          "user",
          JSON.stringify(updatedUser)
        );
      }

      localStorage.setItem("user_name", fullName);
      localStorage.setItem("user_email", profile.email.trim());

      setMessage("Profile updated successfully!");

    } catch (error) {
      console.error("Failed to update profile", error);
      setMessage("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f1e5]">
        <p className="font-semibold tracking-wide text-[#896a32]">
          Loading profile...
        </p>
      </div>
    );
  }

  return (
    <div
      className="flex min-h-screen w-full bg-[#f7f1e5] text-[#211d17]"
      style={{
        backgroundImage:
          "radial-gradient(#ded5c5 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >

      {/* MOBILE HEADER */}
      <header className="sticky top-0 z-30 flex h-[70px] w-full items-center justify-between border-b border-[#e4dac7] bg-[#faf7ef] px-5 shadow-sm md:hidden">
        <a
          href="/"
          className="font-serif text-2xl italic text-[#896a32]"
        >
          Cosmetopia
        </a>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-full border border-[#9b7b3f] p-2 text-[#211d17] transition hover:bg-[#eee4d0]"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#211d17]/40 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-50
          h-screen w-64 shrink-0
          border-r border-[#e1d7c5]
          bg-[#faf7ef] p-6
          shadow-[3px_0px_12px_rgba(80,60,30,0.05)]
          transition-transform duration-300
          md:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* LOGO */}
        <div className="mb-12 flex items-center justify-between">
          <a
            href="/"
            className="font-serif text-3xl italic tracking-tight text-[#896a32]"
          >
            Cosmetopia<span className="text-[#211d17]">.</span>
          </a>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-full p-2 text-[#211d17] hover:bg-[#eee4d0] md:hidden"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#a18c68]">
          Main Menu
        </p>

        {/* NAVIGATION */}
        <nav className="space-y-3">

          <a
            href="/Dashboard"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-[#50483c] transition hover:border-[#e5d8bd] hover:bg-[#f1e9d9]"
          >
            Dashboard
          </a>

          <a
            href="/Index"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-[#50483c] transition hover:border-[#e5d8bd] hover:bg-[#f1e9d9]"
          >
            Products
          </a>

          <a
            href="/Order"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-[#50483c] transition hover:border-[#e5d8bd] hover:bg-[#f1e9d9]"
          >
            Orders
          </a>

          <a
            href="/Settings"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl border border-[#9b7b3f] bg-[#eee4d0] px-4 py-3 text-sm font-bold text-[#725522] shadow-sm"
          >
            <User size={18} />
            Settings
          </a>

          <a
            href="/"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-[#50483c] transition hover:border-[#e5d8bd] hover:bg-[#f1e9d9]"
          >
            Logout
          </a>

        </nav>

        {/* SIDEBAR BANNER */}
        <div className="absolute bottom-7 left-5 right-5 rounded-2xl border border-[#e5d9c4] bg-[#f1e8d7] p-5 text-center">
          <span className="text-3xl">✦</span>

          <h3 className="mt-3 font-serif text-lg italic text-[#896a32]">
            Stay Beautiful!
          </h3>

          <p className="mt-2 text-xs leading-5 text-[#786d5b]">
            Manage your Cosmetopia store with elegance.
          </p>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 w-full flex-1 p-5 sm:p-7 lg:p-10">

        {/* HEADER */}
        <div className="mb-8 flex items-center gap-4 border-b border-[#dfd4c0] pb-7">

          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-full border border-[#9b7b3f] bg-[#faf7ef] p-2 text-[#896a32] hover:bg-[#eee4d0] md:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={21} />
          </button>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9b7b3f]">
              ✦ Store management
            </span>

            <h1 className="mt-2 font-serif text-3xl italic text-[#211d17] sm:text-4xl">
              Settings<span className="text-[#896a32]">.</span>
            </h1>

            <p className="mt-2 text-sm text-[#786d5b]">
              Manage your account and preferences.
            </p>
          </div>

        </div>

        {/* ACCOUNT SETTINGS */}
        <div className="w-full max-w-5xl">

          <div className="overflow-hidden rounded-[25px] border border-[#e2d7c4] bg-[#faf7ef] shadow-[0px_8px_25px_rgba(80,60,30,0.05)]">

            {/* CARD HEADER */}
            <div className="border-b border-[#e5dac7] px-5 py-6 sm:px-8">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d9c7a4] bg-[#eee4d0] text-[#896a32]">
                  <User size={21} />
                </div>

                <div>
                  <h2 className="font-serif text-xl italic text-[#211d17] sm:text-2xl">
                    Account Settings
                  </h2>

                  <p className="mt-1 text-xs text-[#786d5b] sm:text-sm">
                    Manage your personal information and profile details.
                  </p>
                </div>

              </div>

            </div>

            {/* PROFILE INFORMATION */}
            <div className="px-5 py-6 sm:px-8">

              <div className="mb-8 flex items-center gap-4">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#cbb58b] bg-[#eee4d0] text-[#896a32]">
                  <User size={27} />
                </div>

                <div className="min-w-0">
                  <h3 className="break-words font-serif text-lg font-semibold text-[#211d17]">
                    {profile.name}
                  </h3>

                  <p className="mt-1 text-xs font-medium uppercase tracking-widest text-[#9b7b3f]">
                    {profile.role}
                  </p>
                </div>

              </div>

              {/* FORM */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {/* FIRST NAME */}
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#514735]">
                    First Name
                  </label>

                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="h-12 w-full rounded-xl border border-[#d9cdb8] bg-[#fffdf8] px-4 text-sm text-[#211d17] outline-none transition focus:border-[#9b7b3f] focus:ring-2 focus:ring-[#9b7b3f]/10"
                  />
                </div>

                {/* LAST NAME */}
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#514735]">
                    Last Name
                  </label>

                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="h-12 w-full rounded-xl border border-[#d9cdb8] bg-[#fffdf8] px-4 text-sm text-[#211d17] outline-none transition focus:border-[#9b7b3f] focus:ring-2 focus:ring-[#9b7b3f]/10"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#514735]">
                    Email
                  </label>

                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="h-12 w-full rounded-xl border border-[#d9cdb8] bg-[#fffdf8] px-4 text-sm text-[#211d17] outline-none transition focus:border-[#9b7b3f] focus:ring-2 focus:ring-[#9b7b3f]/10"
                  />
                </div>

                {/* ROLE */}
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#514735]">
                    Role
                  </label>

                  <input
                    type="text"
                    value={profile.role}
                    readOnly
                    className="h-12 w-full rounded-xl border border-[#e2d9c9] bg-[#f0ebdf] px-4 text-sm text-[#786d5b] outline-none"
                  />
                </div>

              </div>

              {/* SAVE SECTION */}
              <div className="mt-8 flex flex-col gap-4 border-t border-[#e5dac7] pt-6 sm:flex-row sm:items-center sm:justify-between">

                <p
                  className={`text-sm ${
                    message.includes("successfully")
                      ? "text-green-700"
                      : "text-red-600"
                  }`}
                >
                  {message}
                </p>

                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="rounded-full border border-[#896a32] bg-[#896a32] px-8 py-3 text-sm font-semibold text-white shadow-sm transition duration-300 hover:bg-[#725522] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>

            </div>
          </div>

        </div>

        {/* BOTTOM BANNER */}
        <div className="mt-9 overflow-hidden rounded-[22px] border border-[#e1d3b9] bg-[#eee4d0] px-6 py-8 text-center">

          <span className="text-2xl text-[#896a32]">✦</span>

          <h2 className="mt-3 font-serif text-2xl italic text-[#725522]">
            Beauty Begins With You.
          </h2>

          <p className="mt-2 text-sm text-[#786d5b]">
            Your beauty business, your style, your Cosmetopia.
          </p>

        </div>

      </main>
    </div>
  );
}

export default Settings;
