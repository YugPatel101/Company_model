"use client";

import { motion } from "framer-motion";

export default function Companies() {
  const companyLogos = [
    {
      name: "Google",
      svg: (
        <svg className="h-6 w-auto fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-6.887 4.114-4.832 0-8.76-3.928-8.76-8.76s3.928-8.76 8.76-8.76c2.256 0 4.133.793 5.56 2.138l3.125-3.125C18.91 1.705 15.897 0 12.24 0 5.48 0 0 5.48 0 12.24s5.48 12.24 12.24 12.24c7.056 0 11.727-4.962 11.727-11.935 0-.806-.073-1.583-.209-2.28H12.24z"/>
        </svg>
      ),
      hoverColor: "hover:text-[#4285F4]"
    },
    {
      name: "Microsoft",
      svg: (
        <svg className="h-6 w-auto fill-current" viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0h11v11H0zM12 0h11v11H12zM0 12h11v11H0zM12 12h11v11H12z"/>
        </svg>
      ),
      hoverColor: "hover:text-[#F25022]"
    },
    {
      name: "Amazon",
      svg: (
        <svg className="h-6 w-auto fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M18.847 16.536c-1.547.886-3.957 1.482-5.918 1.482-2.83 0-5.365-.92-6.903-2.39-.182-.172-.03-.437.2-.338 2.052.88 4.772 1.39 6.84 1.39 1.777 0 3.864-.377 5.547-1.162.29-.136.52.19.234.418zM23.6 22.046c-.456.345-1.127.168-1.564-.23-1.92-1.745-4.48-3.415-8.528-3.415-.224 0-.422-.162-.422-.387 0-.306.27-.478.497-.478 4.45 0 7.37 1.83 9.4 3.737.408.383.67.72.616.773zM18.423 14.526l-.427.53c-.347.426-.957.3-1.042-.23l-.117-.743c-.156-.98-.678-3.136-2.585-3.136-1.528 0-2.22 1.258-2.316 2.39-.08 1 .43 2.164 1.39 2.164.673 0 1.107-.46 1.364-1 .116-.245.418-.21.482.062l.22 1.025c.063.284-.136.556-.41.67-.787.33-1.583.473-2.355.473-2.356 0-4.04-1.79-4.04-4.528 0-3.324 2.217-5.267 5.12-5.267 2.348 0 3.72 1.48 4.098 3.528l.22 1.22c.11 0 .22-.04.29-.11l.36-.45c.24-.316.635-.07.48.27l-.87 2.073z"/>
        </svg>
      ),
      hoverColor: "hover:text-[#FF9900]"
    },
    {
      name: "NVIDIA",
      svg: (
        <svg className="h-6 w-auto fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm6.75 16.5c0 .414-.336.75-.75.75h-3.5c-.414 0-.75-.336-.75-.75v-1.5c0-.414.336-.75.75-.75h3.5c.414 0 .75.336.75.75v1.5zm.3-3.79c-.198.81-.66 1.5-1.305 1.95v-1.89h1.305v-.06c0-.52-.09-.99-.27-1.44l.87-.87c.45.69.705 1.47.705 2.31 0 1.002-.315 1.902-.855 2.625l-.45-.625zm-2.85-2.21c-.342.342-.816.552-1.35.552h-.45v-1.8h.45c.534 0 1.008.21 1.35.552l.666-.666c-.516-.516-1.224-.834-2.016-.834h-1.35v3.6h1.35c.792 0 1.5-.318 2.016-.834l-.666-.666zm-.9-2c-.378.378-.9.6-1.476.6h-.774V7.29h.774c.576 0 1.098.222 1.476.6l.72-.72c-.564-.564-1.344-.9-2.196-.9h-1.774v3.6h1.774c.852 0 1.632-.336 2.196-.9l-.72-.72zm-2.1-2.1c-.414.414-.99.666-1.62.666h-1.08V3.87h1.08c.63 0 1.206.252 1.62.666l.756-.756c-.612-.612-1.458-.99-2.376-.99h-2.08v3.6h2.08c.918 0 1.764-.378 2.376-.99l-.756-.756z"/>
        </svg>
      ),
      hoverColor: "hover:text-[#76B900]"
    },
    {
      name: "Adobe",
      svg: (
        <svg className="h-6 w-auto fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.966 2.506L24 22.44h-6.242l-3.32-6.953H8.384L13.966 2.506zM9.543 12.83h5.92L12.35 6.442 9.543 12.83zM0 2.506l8.47 19.934h6.052L0 2.506z"/>
        </svg>
      ),
      hoverColor: "hover:text-[#FF0000]"
    },
    {
      name: "Meta",
      svg: (
        <svg className="h-6 w-auto fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M15.42 6.002a6.388 6.388 0 00-4.992 2.352L9.42 9.68a6.398 6.398 0 000 8.64l1.008 1.326a6.39 6.39 0 004.992 2.352 6.396 6.396 0 004.992-10.998 6.388 6.388 0 00-4.992-2.352zm6.654 2.352A8.396 8.396 0 0115.42 24a8.388 8.388 0 01-6.552-3.084L7.86 19.59a8.398 8.398 0 010-11.18l1.008-1.326A8.39 8.39 0 0115.42 4a8.396 8.396 0 016.654 4.354zM2.08 11.238L8.632 2.65A8.398 8.398 0 002.08 11.238zm19.84 1.524L15.368 21.35a8.398 8.398 0 006.552-8.588z"/>
        </svg>
      ),
      hoverColor: "hover:text-[#0081FB]"
    },
    {
      name: "Netflix",
      svg: (
        <svg className="h-6 w-auto fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M5.598 0h4.596v20.485c-1.57-.044-3.136-.08-4.596-.11V0zm12.804 0h-4.596v20.485c1.46.03 3.026.066 4.596.11V0zM10.194 0h3.612l4.596 20.485c-1.46-.03-2.924-.055-4.384-.085L10.194 0z"/>
        </svg>
      ),
      hoverColor: "hover:text-[#E50914]"
    },
    {
      name: "Apple",
      svg: (
        <svg className="h-6 w-auto fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.042-2.04.033-3.917 1.183-4.965 3.003-2.122 3.667-.542 9.104 1.51 12.067 1.007 1.452 2.2 3.087 3.774 3.03 1.524-.06 2.1-.983 3.949-.983 1.83 0 2.351.983 3.949.95 1.63-.03 2.673-1.478 3.673-2.937 1.157-1.687 1.637-3.313 1.664-3.398-.036-.017-3.187-1.222-3.218-4.805-.027-2.99 2.455-4.428 2.569-4.498-1.4-2.05-3.56-2.285-4.326-2.336-2.012-.163-3.92 1.233-4.939 1.233zM15.938 3.864c.823-1.002 1.375-2.4 1.22-3.864-1.2.048-2.653.799-3.513 1.8-1.12 1.285-1.4 2.685-1.205 3.985 1.345.105 2.673-.616 3.498-1.921z"/>
        </svg>
      ),
      hoverColor: "hover:text-[#A2AAAD]"
    }
  ];

  return (
    <section className="py-16 relative overflow-hidden bg-zinc-950/20 border-b border-zinc-900/60">
      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10 text-center">
        
        <h4 className="text-xs uppercase tracking-widest text-zinc-500 font-bold mb-10">
          Helping candidates prepare for interviews at
        </h4>

        {/* Logo flex container */}
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 md:gap-x-16 max-w-5xl mx-auto">
          {companyLogos.map((logo, idx) => (
            <motion.div
              key={logo.name}
              className={`text-zinc-600 ${logo.hoverColor} transition-all duration-300 transform hover:scale-108 cursor-pointer flex items-center justify-center`}
              title={logo.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              {logo.svg}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
