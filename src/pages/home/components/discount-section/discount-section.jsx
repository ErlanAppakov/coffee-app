import { useEffect, useState } from "react";
import style from "./discount.module.css";
import { productsAPI } from "../../../../services/api";

export const DiscountSection = () => {
  const [discountProducts, setDiscountProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productsDb = await productsAPI.getAll();
        // API возвращает объект с полями tea, coffee, healthy, vending
        // собираем все скидочные товары со всех категорий и табов
        const discount = Object.entries(productsDb)
          .filter(([key]) => ['tea', 'coffee', 'healthy', 'vending'].includes(key))
          .flatMap(([categoryName, category]) =>
            Object.entries(category?.products || {}).flatMap(([groupName, group]) =>
              (Array.isArray(group) ? group : [])
                .filter((p) => p.discount)
                .map((p) => ({ ...p, categoryName, groupName }))
            )
          );
        setDiscountProducts(discount);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className={style.discount}>
        <div className="container">
          <p>Загрузка...</p>
        </div>
      </section>
    );
  }

  return (
    <section className={style.discount}>
      <div className="container">
        <h2 className={style.discountTitle}>Товары со скидкой</h2>
        <p className={style.discountSubTitle}>
          Наша компания предлагает покупать товар со скидкой не только в дни
          распродаж, но и пользоваться скидками постоянно!
        </p>

        <div className={style.productCardWrapper}>
          {discountProducts.map((product, index) => (
            <div
              className={style.productCard}
              key={`${product.categoryName}-${product.id}-${index}`}
            >
              <div className={style.productsStarAndSelect}>
                <div className={style.productsStar}>
                  {"★"
                    .repeat(5)
                    .split("")
                    .map((star, i) => (
                      <span key={i} className={style.star}>
                        {star}
                      </span>
                    ))}
                </div>
              </div>

              <p className={style.gradeAndReviews}>
                {product.gradeAndReviews}
                <span className={style.reviews}>{product.reviews}</span>
              </p>

              <div className={style.cardImage}>
                <img src={product.cardImage} alt={product.cardTitle} />
              </div>

              <p className={style.cardTitle}>{product.cardTitle}</p>
              <p className={style.cardDescription}>{product.cardDescription}</p>

              <div className={style.cardPriceAnDButtonWrapper}>
                <p className={style.cardPrice}>
                  {Object.values(product.weights)[0]} ₽
                </p>
                <button className={style.cardButton}>В корзину</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
