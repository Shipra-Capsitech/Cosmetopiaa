
import About from "./About";
import Service from "./Service";
import Contact from "./Contact";
import Navbar from "./Navbar";
import API from "../api/axios";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductType {
  id?: string | number;
  _id?: string | number;
  brand: string;
  name: string;
  price: string | number;
}

const images = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQySz6c1rXXOmfVZEkrfAQIM2zZecmxXg4ZFxv7CCl97g&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQv3A32uZO9-wWiZaTEmjzsRIVW24FRNJZyVc-0photA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCzVtC-s6VtZo4qTJUt0_8UFV-E7LtBadFH1kMaig7cA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4t0SwrCvs1W3MP4nxWBbDTlmww45gF3zyc3zP_8_c6Q&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXF3c2vWoydIkyslRxfdHzLELmaXqWP9C6Tn9zu6bnBg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7WEkPyXFS-VhJJM-nTJygJVX125muGFFdslV23xb65Q&s=10",
];

function Home() {
  const [current, setCurrent] = useState(0);

  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName") || "User";

  const [userProducts, setUserProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(false);

  const previousSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  // AUTOMATIC IMAGE SLIDER
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // FETCH PRODUCTS
  useEffect(() => {
    if (!token) {
      setUserProducts([]);
      return;
    }

    setLoading(true);

    API.get<ProductType[]>("/Products")
      .then((res) => {
        setUserProducts(res.data);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f8f3e8] text-[#211b16]">

      <Navbar />

      {/* ================= HERO SECTION ================= */}

      {!token ? (
        <section className="relative w-full overflow-hidden bg-[#f8f3e8]">

          <div className="mx-auto grid min-h-[680px] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-2 lg:px-10">

            {/* LEFT CONTENT */}

            <div className="relative z-10">

              {/* COLLECTION BADGE */}

              <span className="inline-flex items-center gap-2 rounded-full border border-[#e3d9c5] bg-[#f6efdd] px-5 py-2 text-sm font-semibold text-[#30271b] shadow-sm">
                ✦ New: the Juicy Drip collection
              </span>

              {/* MAIN HEADING */}

              <h1 className="mt-8 font-serif text-6xl font-normal leading-[1.05] tracking-tight text-[#191512] sm:text-7xl lg:text-[88px]">

                Makeup that

                <br />

                <span className="text-[#88672e]">
                  plays loud.
                </span>

              </h1>

              {/* DESCRIPTION */}

              <p className="mt-7 max-w-lg text-base leading-7 text-[#625b51] sm:text-lg">
                Juicy glosses, punchy blush and colour that refuses
                to be boring. Swipe it on, turn it up, have fun with
                your face.
              </p>

              {/* BUTTONS */}

              <div className="mt-8 flex flex-wrap items-center gap-4">

                <a
                  href="/Lips"
                  className="rounded-full border border-[#89672e] bg-[#89672e] px-8 py-4 font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#725322]"
                >
                  Shop now
                </a>

                <a
                  href="/About"
                  className="rounded-full border border-[#30271b] bg-transparent px-8 py-4 font-semibold text-[#211b16] transition-all duration-300 hover:bg-[#30271b] hover:text-white"
                >
                  Why Cosmetopia
                </a>

              </div>

              {/* CUSTOMER RATING */}

              <div className="mt-8 flex flex-wrap items-center gap-3">

                <span className="text-2xl tracking-wider text-[#89672e]">
                  ★★★★★
                </span>

                <span className="text-sm font-semibold text-[#30271b]">
                  Loved by makeup fans everywhere
                </span>

              </div>

            </div>

            {/* RIGHT IMAGE SECTION */}

            <div className="relative mx-auto flex w-full max-w-[480px] items-center justify-center py-8 md:py-0">

              {/* VEGAN BADGE */}

              <div className="absolute -left-3 top-0 z-20 flex h-24 w-24 -rotate-6 flex-col items-center justify-center rounded-full border border-[#e1d6be] bg-[#f7efd9] font-serif text-lg text-[#30271b] shadow-md sm:-left-5 sm:h-28 sm:w-28">

                <span className="text-xl font-bold">
                  100%
                </span>

                <span>
                  vegan
                </span>

              </div>

              {/* IMAGE CONTAINER */}

              <div className="relative h-[420px] w-full overflow-hidden rounded-[28px] bg-[#f42b83] shadow-lg sm:h-[520px]">

                {/* DECORATIVE SHAPES */}

                <span className="absolute left-5 top-12 z-10 text-7xl text-yellow-300">
                  ✦
                </span>

                <span className="absolute right-5 top-24 z-10 text-7xl text-purple-900">
                  ●
                </span>

                <span className="absolute bottom-12 left-5 z-10 text-6xl text-purple-900">
                  ●
                </span>

                <span className="absolute bottom-5 right-10 z-10 text-7xl text-yellow-300">
                  ✦
                </span>

                {/* PRODUCT IMAGE SLIDER */}

                <img
                  key={current}
                  src={images[current]}
                  alt="Cosmetopia makeup collection"
                  className="relative z-[1] h-full w-full object-cover transition-opacity duration-500"
                />

                {/* PREVIOUS BUTTON */}

                <button
                  onClick={previousSlide}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#30271b] shadow-md transition hover:bg-white"
                >
                  <ChevronLeft size={22} />
                </button>

                {/* NEXT BUTTON */}

                <button
                  onClick={nextSlide}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#30271b] shadow-md transition hover:bg-white"
                >
                  <ChevronRight size={22} />
                </button>

              </div>

              {/* CRUELTY FREE BADGE */}

              <div className="absolute -bottom-2 right-0 z-20 rotate-[-4deg] rounded-full border border-[#e3d9c5] bg-[#f7efd9] px-5 py-3 font-semibold text-[#30271b] shadow-md sm:right-[-10px]">
                🤎 Cruelty-free
              </div>

            </div>

          </div>
        </section>

      ) : (

        /* LOGGED IN USER SECTION */

        <main className="mx-auto mt-8 w-full max-w-7xl px-6">

          <h2 className="text-3xl font-bold text-[#30271b]">
            Welcome back, {userName}!
          </h2>

          <p className="mt-2 text-[#766b5d]">
            Discover your favourite beauty products.
          </p>

          {loading ? (
            <p className="mt-8 text-[#89672e]">
              Loading products...
            </p>
          ) : (
            <div className="mt-8">
              {/* Keep your existing user products UI here */}
            </div>
          )}

        </main>
      )}

      {/* OTHER SECTIONS */}

      <About />
      <Service />
      <Contact />

    </div>
  );
}

export default Home;
