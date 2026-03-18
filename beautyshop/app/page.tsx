import { products } from "@/lib/products"
import HeroBanner from "@/components/sections/HeroBanner"
import Categories from "@/components/sections/Categories"
import PromoBanner from "@/components/sections/PromoBanner"
import ProductRow from "@/components/sections/ProductRow"

export default function HomePage() {
  const newProducts = products.filter(p => p.isNew)
  const hitProducts = products.filter(p => p.isHit)
  const saleProducts = products.filter(p => p.isSale)
  const drRashel = products.filter(p => p.brand === "dr-rashel")
  const estelin = products.filter(p => p.brand === "estelin")

  return (
    <main>
      <HeroBanner />
      <Categories />
      <PromoBanner />
      <ProductRow title="Новинки" products={newProducts} viewAllHref="/catalog?new=1" />
      <ProductRow title="Хиты продаж" products={hitProducts} viewAllHref="/catalog?hit=1" />

      {/* Gift banner */}
      <section className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div
            className="rounded-2xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6"
            style={{ background: "linear-gradient(135deg, #faf3e8 0%, #f0e4cc 100%)" }}
          >
            <div>
              <h3 className="font-serif text-[1.8rem] sm:text-[2.2rem] font-400 text-[#1a1510] leading-tight">
                Дарите эмоции!
              </h3>
              <p className="text-[14px] text-[#5a5040] mt-2">
                Подарочные карты вместо тысячи слов
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 mt-5 px-6 py-3 bg-[#1a1510] text-white rounded-xl text-[13px] font-500 hover:bg-[#c9a96e] transition-colors"
              >
                Подробнее →
              </a>
            </div>
            <div className="w-36 h-24 bg-[#c9a96e]/15 rounded-2xl border border-[#c9a96e]/25 flex items-center justify-center">
              <span className="font-serif text-[2rem] text-[#c9a96e]">🎁</span>
            </div>
          </div>
        </div>
      </section>

      <ProductRow title="Скидки" products={saleProducts} viewAllHref="/catalog?sale=1" />
      <ProductRow title="Dr. Rashel" products={drRashel} viewAllHref="/catalog?brand=dr-rashel" />
      <ProductRow title="Estelin" products={estelin} viewAllHref="/catalog?brand=estelin" />
    </main>
  )
}
