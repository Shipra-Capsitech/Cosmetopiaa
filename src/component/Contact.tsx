
import Background from "../Background.png";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

function Contact() {
  return (
    <div className="w-full bg-[#f8f3e8] text-[#211b16]">

      <section
        className="relative w-full overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${Background})`,
        }}
      >

        {/* BACKGROUND OVERLAY */}
        <div className="absolute inset-0 bg-[#f8f3e8]/90" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24">

          {/* MAIN FOOTER CONTENT */}

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">

            {/* LEFT - BRAND */}

            <div className="text-center lg:text-left">

              <h2 className="font-serif text-4xl font-medium italic text-[#89672e] sm:text-5xl">
                Cosmetopia
              </h2>

              <div className="mx-auto mt-5 h-[2px] w-16 bg-[#c19a55] lg:mx-0" />

              <p className="mx-auto mt-6 max-w-[300px] text-sm leading-8 text-[#71685c] lg:mx-0">
                Good skin is important, so all of our products
                have been carefully designed to bring out the
                best in you.
              </p>

              <p className="mt-6 font-serif text-base italic text-[#89672e]">
                Beauty begins with self-care.
              </p>

            </div>


            {/* CENTER - SUBSCRIBE */}

            <div className="rounded-2xl border border-[#e5d9c5] bg-[#fffdf7] p-7 text-center shadow-lg shadow-[#89672e]/5 sm:p-9">

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#89672e]">
                ✦ Stay Connected
              </span>

              <h2 className="mt-4 font-serif text-3xl font-medium text-[#211b16] sm:text-4xl">
                Keep In Touch
              </h2>

              <div className="mx-auto mt-4 h-[2px] w-12 bg-[#c19a55]" />

              <p className="mt-5 text-sm leading-7 text-[#71685c]">
                Subscribe to receive new product updates, be the
                first to know about sales, and discover your
                favourite beauty essentials.
              </p>

              <div className="mx-auto mt-8 flex w-full items-center gap-2 border-b border-[#cbb994] pb-3 transition focus-within:border-[#89672e]">

                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#30271b] outline-none placeholder:text-[#a69a86]"
                />

                <a
                  href="/login"
                  className="shrink-0 rounded-full bg-[#89672e] px-4 py-3 text-[10px] font-bold tracking-wider text-white transition duration-300 hover:bg-[#725323] sm:px-5 sm:text-xs"
                >
                  SUBSCRIBE
                </a>

              </div>

            </div>


            {/* RIGHT - MORE INFO */}

            <div className="text-center md:col-span-2 lg:col-span-1 lg:pl-8 lg:text-left">

              <h3 className="font-serif text-2xl font-semibold tracking-wide text-[#30271b]">
                More Information
              </h3>

              <div className="mx-auto mb-7 mt-5 h-[2px] w-12 bg-[#c19a55] lg:mx-0" />

              <div className="space-y-4 text-sm text-[#71685c]">

                {[
                  "Shipping & Delivery",
                  "Refund Policy",
                  "Partner Program",
                  "Wholesale Portal",
                  "You Buy, We Donate",
                  "Privacy Policy",
                  "Terms & Conditions",
                ].map((item) => (
                  <p
                    key={item}
                    className="cursor-pointer transition-all duration-300 hover:translate-x-1 hover:text-[#89672e]"
                  >
                    {item}
                  </p>
                ))}

              </div>

            </div>

          </div>


          {/* BOTTOM FOOTER */}

          <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-[#e5d9c5] pt-8 sm:mt-20 md:flex-row">

            {/* SOCIAL ICONS */}

            <div className="flex items-center gap-6 text-[#89672e]">

              <a
                href="#"
                aria-label="Instagram"
                className="transition duration-300 hover:-translate-y-1 hover:text-[#bd3975]"
              >
                <FaInstagram size={19} />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="transition duration-300 hover:-translate-y-1 hover:text-[#bd3975]"
              >
                <FaFacebook size={19} />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="transition duration-300 hover:-translate-y-1 hover:text-[#bd3975]"
              >
                <FaTwitter size={19} />
              </a>

              <a
                href="#"
                aria-label="Pinterest"
                className="transition duration-300 hover:-translate-y-1 hover:text-[#bd3975]"
              >
                <FaPinterest size={19} />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="transition duration-300 hover:-translate-y-1 hover:text-[#bd3975]"
              >
                <FaYoutube size={19} />
              </a>

            </div>


            {/* COPYRIGHT */}

            <p className="text-center text-xs text-[#71685c] sm:text-sm">

              © 2026,{" "}

              <span className="font-serif font-bold italic tracking-wide text-[#89672e]">
                COSMETOPIA
              </span>

              . All Rights Reserved.

            </p>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Contact;
