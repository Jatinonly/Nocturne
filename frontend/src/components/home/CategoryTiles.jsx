import { Link } from 'react-router-dom'
import { site } from '@/config/site'
import { CATEGORIES } from '@/data/categories'

const CATEGORY_IMAGES = {
  women: '/cat_women',
  men: '/cat_men',
  bags: '/bag',
  shoes: '/shoes',
  jewellery: '/jewellery',
}

export function CategoryTiles() {
  return (
    <section aria-labelledby="categories-title">
      <h2 id="categories-title" className="sr-only">
        Shop by category
      </h2>
      <ul className="grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
        {site.homeCategories.map((slug, index) => {
          const category = CATEGORIES[slug]
          const image = CATEGORY_IMAGES[slug]
          return (
            <li key={slug} className={index === 0 ? 'col-span-2 sm:col-span-1' : undefined}>
              <Link to={`/shop/${slug}`} className="group block bg-bg">
                <div className="aspect-[4/5] overflow-hidden bg-surface">
                  <img
                    src={`${image}-800.webp`}
                    srcSet={`${image}-480.webp 480w, ${image}-800.webp 800w, ${image}-1200.webp 1200w`}
                    sizes={`(min-width: 1024px) 20vw, (min-width: 640px) 33vw, ${index === 0 ? '100vw' : '50vw'}`}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between px-3 py-3">
                  <span className="text-sm font-medium uppercase">{category.label}</span>
                  <span className="label text-muted group-hover:text-ink">Shop →</span>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
