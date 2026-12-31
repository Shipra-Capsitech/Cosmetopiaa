
import Dior from "../Dior.png";
import { Truck, BadgeCheck, CreditCard } from "lucide-react";

const Service = () => {
  const collections = [
    {
      name: "Intense Black Eye Pencil",
      price: "₹299",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiUSaxCBO2wsYlj3XKve6p7lMZZBJXCRfiQUx9kCsGiA&s",
    },
    {
      name: "Volumizing Black Mascara",
      price: "₹499",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgQIXXWaiixSchYPRS9o5xjhoRl26UNhkDZA_Rg2RDKQ&s=10",
    },
    {
      name: "Champagne Shimmer Eyeshadow",
      price: "₹399",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjxlIpbZDnEJ1DEgSFvR8bKzEl0aB5jPUDaQYS-2x6OQ&s=10",
    },
    {
      name: "Purple Dream Eyeshadow Palette",
      price: "₹699",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWbSgxOfmR44l1m8R1uHVUyjMw_nfS69ud1VTHbjh79A&s=10",
    },
    {
      name: "Berry Crush Eyeshadow Palette",
      price: "₹799",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbfrgUXBzSKGxunI1aAwR_dlsyFQDQ-oSb-hIHErT3jQ&s=10",
    },
    {
      name: "Matte Black Eyeliner",
      price: "₹299",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkx1jzvmzGFDJjx-dwXxuPYJiu0nwDJsjn9J41e-b5LQ&s",
    },
  ];

  return (
    <section className="w-full overflow-hidden bg-[#f8f3e8] text-[#211b16]">

      {/* ================= SERVICE INTRODUCTION ================= */}

      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT IMAGE */}

          <div className="relative mx-auto h-[350px] w-full max-w-xl sm:h-[450px] lg:h-[520px]">

            <div className="absolute left-0 top-0 h-[90%] w-[80%] rounded-[30px] bg-[#eadbc3]" />

            <img
              src={Dior}
              alt="Cosmetopia beauty collection"
              loading="lazy"
              className="absolute left-[10%] top-8 h-[85%] w-[85%] rounded-[25px] border border-[#d8c6a5] object-cover shadow-xl sm:left-[15%] sm:top-10 sm:w-[80%]"
            />

            <div className="absolute bottom-0 left-0 rotate-[-5deg] rounded-full border border-[#dfd1b5] bg-[#fffdf2] px-5 py-3 text-xs font-bold tracking-wider text-[#89672e] shadow-md">
              ✦ LOVE YOUR SKIN
            </div>

          </div>

          {/* RIGHT CONTENT */}

          <div className="w-full">

            <span className="inline-block rounded-full border border-[#dfd1b5] bg-[#f4ead5] px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#89672e]">
              ✦ Beauty starts here
            </span>

            <h1 className="mb-6 mt-7 font-serif text-5xl font-medium leading-tight text-[#211b16] sm:text-6xl lg:text-7xl">

              Take care of
              <br />
              your own
              <br />

              <span className="text-[#89672e]">
                skin.
              </span>

            </h1>

            <p className="mb-5 max-w-md text-sm leading-7 text-[#71685c] sm:text-base">
              Your beauty, your rules! Discover beauty essentials
              that make every day a little more special.
            </p>

            <p className="mb-5 max-w-md text-sm leading-7 text-[#71685c] sm:text-base">
              From everyday skincare to statement makeup,
              find products that celebrate your individuality.
            </p>

            <p className="mb-8 text-sm font-semibold text-[#89672e] sm:text-base">
              ✦ Made for your everyday beauty routine.
            </p>

            <a
              href="/About"
              className="inline-block rounded-full border border-[#89672e] bg-[#89672e] px-8 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#725323] hover:shadow-lg"
            >
              BROWSE OUR RANGE →
            </a>

          </div>

        </div>

      </div>


      {/* ================= NEW COLLECTION ================= */}

      <section className="border-y border-[#e6dac5] bg-[#f1e7d6] px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADER */}

          <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#89672e]">
                Fresh arrivals ✦
              </span>

              <h2 className="mt-5 font-serif text-4xl font-medium leading-tight text-[#211b16] sm:text-5xl lg:text-6xl">

                New collections
                <br />

                <span className="text-[#89672e]">
                  of Cosmetopia.
                </span>

              </h2>

              <p className="mt-4 text-sm text-[#71685c] sm:text-base">
                Your next beauty obsession starts here.
              </p>

            </div>

            <a
              href="/About"
              className="inline-block w-fit rounded-full border border-[#89672e] bg-[#fffdf2] px-7 py-3 text-xs font-bold tracking-wide text-[#89672e] transition hover:bg-[#89672e] hover:text-white sm:text-sm"
            >
              VIEW ALL PRODUCTS →
            </a>

          </div>


          {/* PRODUCT GRID */}

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">

            {collections.map((product, index) => (

              <div
                key={index}
                className="group min-w-0 overflow-hidden rounded-2xl border border-[#e5d9c5] bg-[#fffdf7] p-3 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-5"
              >

                {/* PRODUCT IMAGE */}

                <div className="aspect-square w-full overflow-hidden rounded-xl bg-[#f1e8d8]">

                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                </div>

                {/* PRODUCT DETAILS */}

                <p className="mt-5 break-words font-serif text-sm font-semibold leading-6 text-[#30271b] sm:text-lg">
                  {product.name}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2">

                  <p className="text-base font-bold text-[#89672e] sm:text-xl">
                    {product.price}
                  </p>

                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#b58c4c] sm:text-xs">
                    ✦ Beauty
                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= BEST SERVICES ================= */}

      <section className="px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}

          <div className="mb-14 text-center">

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#89672e]">
              We care about you
            </span>

            <h2 className="mt-5 font-serif text-4xl font-medium text-[#211b16] sm:text-5xl lg:text-6xl">
              Our best services
              <span className="text-[#89672e]">.</span>
            </h2>

            <p className="mt-5 text-sm text-[#71685c] sm:text-base">
              A beautiful shopping experience, made just for you.
            </p>

            <div className="mx-auto mt-7 h-[2px] w-20 bg-[#89672e]" />

          </div>


          {/* SERVICE CARDS */}

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-3">

            {/* SHIPPING */}

            <div className="group rounded-2xl border border-[#e5d9c5] bg-[#f1e7d6] p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#dfd1b5] bg-[#fffdf7] text-[#89672e] transition duration-300 group-hover:scale-110">
                <Truck size={29} strokeWidth={1.5} />
              </div>

              <h3 className="font-serif text-xl font-semibold text-[#30271b]">
                Worldwide Shipping
              </h3>

              <div className="mx-auto my-4 h-[2px] w-12 bg-[#c19a55]" />

              <p className="text-sm leading-7 text-[#71685c]">
                Beauty delivered right to your doorstep.
              </p>

            </div>


            {/* GUARANTEE */}

            <div className="group rounded-2xl border border-[#e5d9c5] bg-[#fffdf7] p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#dfd1b5] bg-[#f1e7d6] text-[#89672e] transition duration-300 group-hover:scale-110">
                <BadgeCheck size={29} strokeWidth={1.5} />
              </div>

              <h3 className="font-serif text-xl font-semibold text-[#30271b]">
                30 Days Guarantee
              </h3>

              <div className="mx-auto my-4 h-[2px] w-12 bg-[#c19a55]" />

              <p className="text-sm leading-7 text-[#71685c]">
                Shop with confidence and peace of mind.
              </p>

            </div>


            {/* PAYMENTS */}

            <div className="group rounded-2xl border border-[#e5d9c5] bg-[#f1e7d6] p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#dfd1b5] bg-[#fffdf7] text-[#89672e] transition duration-300 group-hover:scale-110">
                <CreditCard size={29} strokeWidth={1.5} />
              </div>

              <h3 className="font-serif text-xl font-semibold text-[#30271b]">
                Secured Payments
              </h3>

              <div className="mx-auto my-4 h-[2px] w-12 bg-[#c19a55]" />

              <p className="text-sm leading-7 text-[#71685c]">
                Enjoy a safe and secure checkout experience.
              </p>

            </div>

          </div>

        </div>

      </section>

    </section>
  );
};

export default Service;
