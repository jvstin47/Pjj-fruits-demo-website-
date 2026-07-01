"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import ProductModal from "../../components/ProductModal";
import Image from "next/image";

const flipFruits = [
  {
    name: "Persimmon",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLtYDZv4OnrFfvkK6ZV_svjpkdZoDKUa6cz8ltWqQSJZChTgoeOZeBjiz92CS1MH399F3B-fpxvdyEwLLRrTS1GkG4i0642K-jN5Tn54TM2aosjYKcCVEOKix7mSLoDRWNcyBMs6ajwbL1lgkf1WcidEqx2j1PPTM5OXzhP6utxV1ixix0j2AJxc2Epn8gy1Eeq5-qA2dND91cyiugVQObdRRwhKr-NW_EGUcicRj-d-g-ZyzFJSPLIb",
    origin: "Shizuoka Highlands",
    season: "Late Autumn Peak",
    spec: "Brix 18+ Non-Astringent",
    icon: "eco",
  },
  {
    name: "Grapes",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLsCbf90N_087LTUCNTM6cEQpcFhF4-RuTmkl680y0yfy_rGOIe7x8qPeBDvOHfqt5seuldhWCOw0FYJEh2Np8noDyevzRb0knpv0jcWNHZyJ6fRhtz3TwdAx_Si3B7F2ZqWtsiJkHxAfrPp99Rj91QU9g5mxHIp_ohWuTn99QCD2SgtlreoLj4LAnTeS3L-uxgqm9pq_SCyATWy7XkA4OwkyqxmLYk6KebSEJ4CExYHm01rDynbyaNpJw",
    origin: "Napa Valley Reserve",
    season: "Late Summer",
    spec: "Seedless Muscat Varietal",
    icon: "wine_bar",
  },
  {
    name: "Bananas",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLt4Tp6nQsT1BmjvHhfMRf0H5Lyv2Mih_7Fd9B3DV8NjoTSLWNUkLKoAobzyniCUJD5Mde0zwKN2oEZvc6HAANsYodzYvG7CIVW4zoFhMDWVrNBHydcFyD44dw6THqnWFMWlnBs5PHfYMov0k0QBUeWRjCeDD7KqKSAbblfyYU9c79fZTtOrgDGuf4vB112UJIffOowedPZI7z5KfG1wyUF0gxNH4W7q7yTDvq9VdAgwk8CK0ZGBJyMhytg",
    origin: "Emerald Equator",
    season: "Perennial Luxury",
    spec: "Ethically Certified Organic",
    icon: "sunny",
  },
  {
    name: "Rambutan",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLtOTgMOkh-sWWfvKaCbn-_oZ-oqRgSG2BFB5OXOffUgyfPm4bfCNqadkZej6PlIjxvp6iXH4tEBH5E1E_76i59hIgCN-NDbHgcJqvqBJsGpJ-XkBJWehe7KouO2IrJLlbOtZHPHnNSj1U4lsdjR5poXOKMO61QyPwXo0Samb9uS7lfdDRyk3z_14g2a_y-ZlTJmcDyZ81w9A_nDJSOjlTG-M2Mc1ZgHUuCRsY9DXfLim6Ma0iX0zqu3Kg",
    origin: "Chanthaburi Groves",
    season: "Monsoon Yield",
    spec: "Hand-Peeled Perfection",
    icon: "star",
  },
  {
    name: "Blueberries",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLsTXgH6CXGcZSZySsGi20EWXjMOns8Xbt_LheIFT2d26iNy0s8xsTjGd8swRW5M-C35pjk38zGe5p_kM23WcS_kbxwd5C6fYK6NPp-9UEE9KBX2Xu_GXOs35ppgxvEfTOHgiIld9ES7T-kYtGYjsNvKM2BdJ8awWuO7dhZXM6tlWHbtk08tKlTvMJ-Da5wuGEncxCgQQ_xskOI87axMzxZmOsinrHR_mOh-Cgq254GCC-l6ujBLWZ26EJo",
    origin: "Patagonian Wilds",
    season: "Mid-Winter Harvest",
    spec: "High-Antioxidant Select",
    icon: "brightness_high",
  },
  {
    name: "Plums",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLtBmuj5a7iz5XIK0eCussakbQXPm5mqhCDEOWjIG2IOsLuUPS8NvWuz6dVfkKwpefwIclC2qa7aCig1OYH7jePBVKAyftxW95p6Ex7wQWUOvDZ1JER4g-jvidjoVbVnxEn1g4q1LfYOGoP9toetYs0m83sog730DlYHNmktG8dtJIEw0dfsYdPwFI8QtmcMNuWGlvJy8dQxb_6xliL2366GhfiVjtsYltiOU7N45CHYNMFnLgmdwfyfvQ",
    origin: "Provence Orchards",
    season: "Summer Solstice",
    spec: "Velvet-Skinned Sweetness",
    icon: "water_drop",
  },
  {
    name: "Lychees",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLuPJN0rhic3Fswqfo6kUS9UrUxr2lYAsm9fk1m6QGBanJnebkNTzOW-rH8Di-4cTYt6GQsFdZTGWEcrHTwMxnFVIqA2zMpf59T1nPK_uxFcSI_75dHr2_iEH9JDwddQxNTJQJrllRWHzAsQY7JSECLCcBnrMuJI7dngM5n2vVPmGi5z5HmC8yJIqKHnxsHXWhIrB0u0PBfttEPJtcA_k-qCs1vezFwDYzTQcK-UBcOIZm1YGrqaP3SSWeE",
    origin: "Imperial Yunnan",
    season: "Spring Blossom",
    spec: "Transparent Pulp Grade AA",
    icon: "cloud",
  },
  {
    name: "Mandarin",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLuLWhHgIzleXH1C5S5Cf6L263UYZKvkn1sfNhY10avrvJXeko7ISweW_nm4t367-ADo5BZ4xOGHqK-BFebli8h5j7AHL2VA5ItAynMmmDoBdQzfj05bdm-HKvkV45CwCHeKs3ZiFmqv3THq5GDUBAxneLqPuv97O8Ipu1AsTPVM5ETnT8YQdfu4K6tXS36eWGaqdv97utMpxFtHFjRPb29pAwF1kXyNMbcHSYnx23BV9JHUpG1J1eA4hRE",
    origin: "Seville Sun-Drenched",
    season: "Winter Zest",
    spec: "Easy-Peel Seedless Royal",
    icon: "auto_awesome",
  },
  {
    name: "Mango",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLuJ6lpnpnSSLpKA8eD914dG--RRf-xggxaR5zWulfpcZOHdkzKsYBwmIYLOHAIyaiTTmYWsKw6QF5WO8gW3-dwD9ZvMindxQwwxwJLmEZ3rUH8DL6u0mFWbcPCvETyKRTQ4HFW7_BofnRzlLxnA1egvp6p8pFrFUY1gbJOajl6b7GZ1c6dFEyZpbRHkEISfuReMBX3esLi8Cnb_z2dlOpD8YxyhGO3qXOnCaw39JfeoAH-fs8ZWwaBnaQo",
    origin: "Ratnagiri Alphonso",
    season: "Peak Summer",
    spec: "Fiber-Free Golden Flesh",
    icon: "park",
  },
  {
    name: "Pomegranate",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLs1skUeq8PY7ekRLct4bAunERx9cqRxdUhbRKRMHsoTMzju-DdyHMY9HubQ3zIkrcfC66FenJPIO1CpNVBj1BwySlAmnmJ0CyEv5aVmlGeg8OiGd5TKYs9bZPUUvZLURf_6HKmtc9v9f-vTs2taxhpHth0YIelCk__FIaJxmaIEaPZu5M8GMyzw-cBX8vXfX-c_OR1mBOxlcHCIO3cInvY8480MPx-QSSvU_LAweFzFd_bgWc7w0kSJwHw",
    origin: "Kandahar Orchards",
    season: "Autumn Jewels",
    spec: "Deep-Ruby Arils",
    icon: "diamond",
  },
  {
    name: "Papaya",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLtQYirj5MoTRTKQfkjCd84zv2CT9Nc1YHs7iMnGQubaw8luAHtn7XMMaq1x5_mRM57l5FRY9EcGdmPJEA3Ep0DmRDfZvxHa8u98fEt6U4YGjR3dHXsYyZ890_tfK4VIthPh1KbIyge_Q1ZSdn0bMAQKLTQvvVthp4qAywjLepSykZ07EqlJzUSW0f4xvErWYkmzDlgPBCwCAJvsrXIpZGxf0RP1PxilRX7gqTat4qv_f7azEEUMS4xvHg",
    origin: "Belize Coastal Plain",
    season: "Year-Round Tropical",
    spec: "Rich Salmon-Flesh Grade",
    icon: "local_florist",
  },
  {
    name: "Guava",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLtcTOqJ1e3e3bU00iVrHU5RYuyYON87a3ZQKoXy32zma2lwIf0OAlPIxcxJbVkYgfH8V7C8IWJzjTVeHQ-FfieVFTI71VLDGyEYszJ5pOkwf8jZtzOog8mxsOKmsKGif6Lzwy0q20Dn7AQHULn2ndGcIKKe3K0O-UA6MGX8TBQ-qBVlDB3lpUuiVZbEpTTOGeSEhsGBvsYRb-HxMHdqRS3vh2XFHJL3NEU1Pl2BbesCp0tASBPRsEaz_w",
    origin: "Taiwanese Valley",
    season: "Mid-Winter",
    spec: "Crystal King Hybrid",
    icon: "spa",
  },
  {
    name: "Pineapple",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLs507UZf3Ja5BxW8t4RF_qFqzb5PBuOMxmRcv8cfIFAmhOOpGT9F3aPlPZE5OfXfMThtydSG3xBoWhxcYwRfdVyD2OKEHMAjJNQjDrRqrs_8f3VHAeRcSOb1pZV7u9e2Hfh0PaaUxk18jF3bQAhZHlPqo1SmYtRadcxCXacfrsER8-QbEgCsU_siGf3EFL6s98e3X8tp76SC956K_aB1w7zSk-rWDmlzxrwuvEJ1Aog7bvOLGmlsAzB6A",
    origin: "Costa Rica Highlands",
    season: "Yearly Harvest",
    spec: "MD2 Gold Standard",
    icon: "military_tech",
  },
  {
    name: "Avocado",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLs11um2UOEPc0Kbw4dPz0h9mE9oDKj8zIhn4vK-sAmUcbmTzeU5JdQSTbNiIn_Krw2g5M-Hm0EkOSlsE7nVRkzJHuAEtpG58IrylYo7qMjPGY_Uvmcu22R2FEnguqotTTk78v4if23tpvgcDMeWJXB0FpRNjQ9VWtegaW3I286BYd6ho88Wll6ynq_DxinzYN8QtXZsDF2xmDQ4sZefkt0PqXysnmUDOjYasdUvN3J-LmSHB6uR4tJtEwY",
    origin: "Michoacán Volcanic Soil",
    season: "Perennial Peak",
    spec: "Hass Grade A Export",
    icon: "shield",
  },
  {
    name: "Dragon Fruit",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLuXA5skTLxnP2RiBrmGn4MjboO4W63pe8lUexkAvGkly4pWkil22Wd03DEZn5SpLyaZydWO0OGssGhhKpZho59oLs3ofUY7ZfF2QF7Hg-mxKfXCKiTwxvftzlUfHUsyhdrA-KsD6Kx4qd8Ym7d8RdsI7dD7OlWYrx5kFZ-bnDsKm_6qZPzEhO8mJjdHb7sUiVDb4BiBv-2GwUgrM_mwAwESXaC3pQ1YIp_vj4uV_v12RyvVEZF33gMioQ",
    origin: "Vietnam Red Earth",
    season: "Tropical Summer",
    spec: "Red-Flesh Pitaya Royal",
    icon: "magic_button",
  },
  {
    name: "Mangosteen",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLsDcdjI9KPM1eZcuKYj5XhvjX6O7Shy0c0t2BV9Ec6ckx5esCd5alUYuwJyBjoNeXsQnkJ8T-4ny0XKmx5YHTyHeRtigRCt05LpefJy-_jnMBSEMfouvwD4A6bwTP2BKo0viaFIkUZ5_SUxfFc6vGRCLDhjAxAoMRU2UjehCeaUlrEQyY083OHUjL7MLlodMNSmTXR4HiMRn6O3Pnvt2HebApYZMfQ-q3KUgQf_gYxXm-iyl-_bLiab10U",
    origin: "Sumatran Rainforest",
    season: "Monsoon End",
    spec: "The Queen of Fruits",
    icon: "crown",
  },
  {
    name: "Watermelon",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLt6PfIm7VQP8PRfAlo2wVk42MbkIlnFt10TiA-OdqzNPaPgTD00AhjNKVdF8Vgj1JJE7bkyzSghSe0VjYVfdDNlHb-H_LyYbu3Ty-rU8qU9SozEGNNIhm807FTl3rqCRN-ocmRvL4rAVaXR9ytXMV3N8k_k3kkPSEpcnUWej8oH6Fk_9bPm7RLf1DXxyMBf85LL3Hf0T-GfkzA-zi4mUgkkKoqvGpIEWYxGsz-UuEjCrRx4crI0O8r3tQ",
    origin: "Kalahari Sands",
    season: "High Summer",
    spec: "Triple-Tested Hydration",
    icon: "water",
  },
  {
    name: "Passion Fruit",
    img: "https://lh3.googleusercontent.com/aida/AP1WRLugjzeOvQkeGLd-SwT7QqhTV-LxCVxzDMVE-woHsO1C3AKtMifvrvHnXrQ1QWOPUKz9HI_j9q-P4thJ1cGPDmsJhMy-fv2dvO32El0HE5xb66MyDIt--pRsmUP8IXSoLi3ST2fB6XQekJPu5khq7M8_Ye97bD49finViy3IjOskg-PRi2JHDUDvfYcHpWeawQhzoVX93d7bbiNTRZl9cc1WnBCgNl70YsaSFKPrHGGabUBa-mbNmPsrxjc",
    origin: "Amazonian Basin",
    season: "Spring Rains",
    spec: "Aromatic Intensity Grade",
    icon: "favorite",
  }
];

export default function Catalog() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <main className="min-h-screen pt-32 pb-32 px-6 lg:px-16" style={{ background: "#111" }}>
      {/* Material Symbols Font */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0');
      `}} />

      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sun-gold text-[12px] font-bold tracking-[0.2em] uppercase block mb-4"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Curated Selection
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="text-5xl lg:text-7xl font-bold text-white mb-6 tracking-tight"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            Exquisite Harvest
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto font-light leading-relaxed text-lg"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            The PJJ Fruits curation process is an exercise in patient luxury. We partner with the world's most disciplined orchards to bring you a seasonal portfolio defined by meticulous brix testing, hand-selection, and carbon-neutral logistics.
          </motion.p>
        </div>

        {/* 3D Flip Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {flipFruits.map((fruit, index) => (
            <motion.div
              key={fruit.name}
              initial={{ opacity: 0, y: 40 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: (index % 4) * 0.1,
              }}
              className="flip-card perspective-1000 group h-[480px]"
            >
              <div className="flip-card-inner relative w-full h-full preserve-3d shadow-2xl rounded-2xl">
                
                {/* Front Face */}
                <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-black/40 border border-white/10">
                  <Image
                    src={fruit.img}
                    alt={fruit.name}
                    fill
                    priority={index < 8}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                    <h3 className="text-3xl font-bold text-white tracking-tight" style={{ fontFamily: "var(--font-poppins)" }}>
                      {fruit.name}
                    </h3>
                  </div>
                </div>

                {/* Back Face */}
                <div 
                  className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-sun-gold/20 p-8 flex flex-col justify-center items-center text-center"
                  style={{ background: "#1a1a1a" }}
                >
                  <span className="material-symbols-outlined text-sun-gold mb-6 text-5xl">
                    {fruit.icon}
                  </span>
                  
                  <h3 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: "var(--font-poppins)" }}>
                    {fruit.name}
                  </h3>
                  
                  <div className="space-y-6 w-full flex-1">
                    <div>
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-1" style={{ fontFamily: "var(--font-nunito)" }}>Origin</p>
                      <p className="text-sm text-white/90 font-medium" style={{ fontFamily: "var(--font-inter)" }}>{fruit.origin}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-1" style={{ fontFamily: "var(--font-nunito)" }}>Season</p>
                      <p className="text-sm text-white/90 font-medium" style={{ fontFamily: "var(--font-inter)" }}>{fruit.season}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-1" style={{ fontFamily: "var(--font-nunito)" }}>Luxury Spec</p>
                      <p className="text-sm text-white/90 font-medium" style={{ fontFamily: "var(--font-inter)" }}>{fruit.spec}</p>
                    </div>
                  </div>

                  {/* Open Product Modal Button */}
                  <button 
                    onClick={() => setSelectedProduct({ ...fruit, desc: `Luxury ${fruit.spec} from ${fruit.origin}. Perfect for ${fruit.season}.` })}
                    className="w-full mt-6 py-4 rounded-xl border border-sun-gold/40 text-sun-gold font-bold hover:bg-sun-gold/10 transition-colors text-sm uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-nunito)" }}
                  >
                    Inquire Now
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <ProductModal 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </main>
  );
}
