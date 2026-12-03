import { useLanguage } from "../../i18n/LanguageContext";

const ITEMS = [
  {
    src: "/images/nasser.jpg",
    en: "Lake Nasser and the Nile near Aswan, photographed from the International Space Station",
    ar: "بحيرة ناصر والنيل قرب أسوان، بعدسة رائد فضاء من محطة الفضاء الدولية",
    credit: "NASA Johnson Space Center / Zena Cardman",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Lake_Nasser,_created_by_the_Aswan_High_Dam_in_southern_Egypt_(iss073e0879542).jpg",
  },
  {
    src: "/images/nile.jpg",
    en: "The Nile seen by NASA's MODIS satellite (2022-09-06)",
    ar: "نهر النيل كما يراه القمر الصناعي MODIS التابع لناسا (2022-09-06)",
    credit: "MODIS Land Rapid Response Team, NASA GSFC",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Nile_River_(MODIS_2022-09-06).jpg",
  },
  {
    src: "/images/landfill.jpg",
    en: "Aerial view of a landfill (Quincy, USA, 1993). Example of what waste sites look like from above",
    ar: "منظر جوي لمدفن نفايات (كوينسي، الولايات المتحدة، 1993). مثال على شكل مواقع النفايات من الأعلى",
    credit: "Massachusetts Dept. of Environmental Protection",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    page: "https://commons.wikimedia.org/wiki/File:1993-06-15_-_aerial_-_QUINCY_Landfill_-_001.jpg",
  },
  {
    src: "/images/pet.jpg",
    en: "Baled PET plastic bottles ready for recycling",
    ar: "بالات زجاجات PET البلاستيكية جاهزة لإعادة التدوير",
    credit: "Grendelkhan",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    page: "https://commons.wikimedia.org/wiki/File:Bales_of_PET_bottles_stacked.jpg",
  },
  {
    src: "/images/campus.jpg",
    en: "Cairo University campus, an example of the campus setting",
    ar: "حرم جامعة القاهرة، مثال على بيئة الحرم الجامعي",
    credit: "Faris knight",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    page: "https://commons.wikimedia.org/wiki/File:Cairo_University-3.JPG",
  },
];

export default function Gallery() {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  return (
    <section id="gallery" className="scroll-mt-24 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-primary">{ar ? "صور من العالم الحقيقي" : "Pictures from the real world"}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-slate-600">
          {ar
            ? "هذه صور مرخّصة للاستخدام الحر من ويكيميديا كومنز، وليست من تصويرنا ولا نتاج نظامنا. نعرضها لتوضيح السياق فقط، وكل صورة عليها اسم صاحبها والترخيص."
            : "These are freely licensed pictures from Wikimedia Commons. They are not our own work and not output of our system. They show the context only, and each one is credited with its author and license."}
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it) => (
            <figure key={it.src} className="overflow-hidden rounded-2xl bg-cream shadow-soft">
              <img src={it.src} alt={ar ? it.ar : it.en} loading="lazy" className="h-52 w-full object-cover" />
              <figcaption className="p-4 text-sm text-primary">
                <p className="font-medium">{ar ? it.ar : it.en}</p>
                <p className="mt-2 text-xs text-slate-600">
                  {ar ? "المصدر: " : "Credit: "}{it.credit} ·{" "}
                  {it.licenseUrl ? <a className="underline" href={it.licenseUrl} target="_blank" rel="noreferrer">{it.license}</a> : it.license} ·{" "}
                  <a className="underline" href={it.page} target="_blank" rel="noreferrer">Wikimedia Commons</a>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
