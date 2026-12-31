
const categories = [
  {
    id: 1,
    name: "Lips",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY1r15dyLLDdcJIGNDPn6BsS97drM3dFuA5qU2EKzhSg&s",
    link: "/Lips",
  },
  {
    id: 2,
    name: "Eyes",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxgWUcy9hD9u6MUlwFE-_t_WvpKnoZwCTu598QaxogwA&s",
    link: "/Eyes",
  },
  {
    id: 3,
    name: "Face",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb5Zy8XrmipvAknRMrUG1J_ltOrSx27wIK1587tiESXg&s=10",
    link: "/Face",
  },
  {
    id: 4,
    name: "Hair",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr0ry5RvZx_lyyFjWZ7EWexlNDx2KpdilZpaWilJpKZw&s=10",
    link: "/Hair",
  },
  {
    id: 5,
    name: "Fragrance",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNGuGajmrPTmxnMQyT0zo8A3WP4DDyaJJsWr9TEjdg_A&s=10",
    link: "/Fragrance",
  },
  {
    id: 6,
    name: "Everyday",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxW6z_CBsg1SyhbmhFVYdcX5eFbiq5GKLyRkJRrRbAKA&s",
    link: "/Everyday",
  },
];

function About() {
  return (
    <div className="w-full overflow-hidden bg-[#f8f3e8] text-[#211b16]">

      {/* OUR PRODUCTS */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <div className="mb-16 text-center">

            <span className="inline-block rounded-full border border-[#dfd1b5] bg-[#f4ead5] px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#89672e]">
              ✦ Explore our collection
            </span>

            <h1 className="mt-6 font-serif text-4xl font-medium text-[#211b16] sm:text-5xl lg:text-6xl">
              Beauty begins
              <span className="text-[#89672e]"> with you.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#71685c] sm:text-base">
              Everything you need to express your beauty, your style and your
              personality. Discover a collection made for every version of you.
            </p>

            <div className="mx-auto mt-7 h-[2px] w-20 bg-[#89672e]" />

          </div>

          {/* PRODUCT CATEGORIES */}
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">

            {categories.map((product) => (

              <a
                href={product.link}
                key={product.id}
                className="group min-w-0 text-center"
              >

                {/* IMAGE CARD */}
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#e7dcc8] bg-[#f1e8d8] shadow-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">

                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-[#89672e]/0 transition duration-300 group-hover:bg-[#89672e]/5" />

                </div>

                <h2 className="mt-5 font-serif text-xl font-semibold text-[#30271b] transition group-hover:text-[#bd3975] sm:text-2xl">
                  {product.name}
                </h2>

                <span className="mt-2 inline-block text-[11px] font-semibold uppercase tracking-wider text-[#89672e]">
                  Explore collection →
                </span>

              </a>

            ))}

          </div>

        </div>

      </section>


      {/* WHY CHOOSE US */}
      <section className="border-y border-[#e6dac5] bg-[#f1e7d6] px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto max-w-7xl">

          {/* HEADING */}
          <div className="mb-14 text-center">

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#89672e]">
              The Cosmetopia difference
            </span>

            <h2 className="mt-5 font-serif text-4xl font-medium text-[#211b16] sm:text-5xl">
              Why choose Cosmetopia?
            </h2>

            <p className="mt-5 text-sm text-[#71685c] sm:text-base">
              A little colour, a little confidence and a lot of beauty.
            </p>

          </div>

          {/* FEATURES */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {/* CARD 1 */}
            <div className="group rounded-2xl border border-[#e5d9c5] bg-[#fffdf7] p-9 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#f7e3e8] text-3xl transition group-hover:scale-110">
                💄
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#30271b]">
                Premium Products
              </h3>

              <div className="mx-auto my-4 h-[2px] w-12 bg-[#c19a55]" />

              <p className="text-sm leading-7 text-[#71685c]">
                Carefully selected beauty products for you.
              </p>

            </div>

            {/* CARD 2 */}
            <div className="group rounded-2xl border border-[#e5d9c5] bg-[#fffdf7] p-9 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#eee6d5] text-3xl transition group-hover:scale-110">
                🌸
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#30271b]">
                Natural Beauty
              </h3>

              <div className="mx-auto my-4 h-[2px] w-12 bg-[#c19a55]" />

              <p className="text-sm leading-7 text-[#71685c]">
                Products designed to enhance your natural beauty.
              </p>

            </div>

            {/* CARD 3 */}
            <div className="group rounded-2xl border border-[#e5d9c5] bg-[#fffdf7] p-9 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:col-span-2 lg:col-span-1">

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#f7e8c9] text-3xl transition group-hover:scale-110">
                ✨
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#30271b]">
                Quality You Trust
              </h3>

              <div className="mx-auto my-4 h-[2px] w-12 bg-[#c19a55]" />

              <p className="text-sm leading-7 text-[#71685c]">
                Beauty essentials with quality you can rely on.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* OFFER BANNER */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-[28px] border border-[#725323] bg-[#89672e] px-6 py-20 text-center text-white shadow-lg sm:px-10 lg:py-24">

            {/* DECORATIVE ELEMENTS */}
            <span className="absolute -left-8 -top-12 font-serif text-[180px] text-[#c8a96e] opacity-20">
              ✦
            </span>

            <span className="absolute -bottom-20 -right-5 font-serif text-[180px] text-[#f6d9a4] opacity-20">
              ✦
            </span>

            <div className="relative z-10">

              <span className="inline-block rounded-full border border-white/40 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em]">
                ✦ A little treat for you
              </span>

              <h2 className="mt-8 font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
                Get 20% off
                <br />
                your first order!
              </h2>

              <p className="mx-auto mb-9 mt-6 max-w-lg text-sm leading-7 text-[#f5ead7] sm:text-base">
                Discover your new beauty favorites today. It's time to add a
                little colour to your life!
              </p>

              <a
                href="/Lips"
                className="inline-block rounded-full border border-white bg-[#fffdf2] px-9 py-4 text-sm font-bold text-[#89672e] transition-all duration-300 hover:-translate-y-1 hover:bg-[#f5e7d0] hover:shadow-lg"
              >
                EXPLORE PRODUCTS →
              </a>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default About;
