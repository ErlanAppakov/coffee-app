import { useParams } from "react-router-dom";
import { useState } from "react";
import products from "../../../products.json";
import style from "./product-detail.module.css";

export const ProductDetail = () => {
  const { category, productId } = useParams();
  const currentCategory = products[category];

  const product =
    currentCategory &&
    Object.values(currentCategory.products)
      .flat()
      .find((p) => p.id === Number(productId));

  // хуки ВСЕГДА вызываются без условий
  const [selectedWeight, setSelectedWeight] = useState(
    product ? Object.keys(product.weights)[0] : ""
  );
  const [quantity, setQuantity] = useState(1);

  // вычисляем цену (0, если товара нет)
  const price =
    product && selectedWeight ? product.weights[selectedWeight] * quantity : 0;

  // защита от отсутствия данных
  if (!currentCategory) return <p>Категория не найдена</p>;
  if (!product) return <p>Товар не найден</p>;

  return (
    <section className={style.product}>
      <div className="container">
        <div className={style.wrapper}>
          <div className={style.imageBlock}>
            <img src={product.cardImage} alt={product.cardTitle} />
          </div>

          <div className={style.infoBlock}>
            <h1 className={style.title}>{product.cardTitle}</h1>

            <div className={style.rating}>
              <span className={style.stars}>★★★★☆</span>
              <span className={style.grade}>{product.gradeAndReviews}</span>
              <span className={style.reviews}>({product.reviews})</span>
            </div>

            <p className={style.description}>{product.cardDescription}</p>

            <div className={style.weights}>
              {Object.entries(product.weights).map(([grams]) => (
                <label
                  key={grams}
                  className={`${style.weightOption} ${
                    selectedWeight === grams ? style.active : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="weight"
                    value={grams}
                    checked={selectedWeight === grams}
                    onChange={() => setSelectedWeight(grams)}
                  />
                  {grams} г.
                  
                </label>
                
              ))}
            </div>

            <div className={style.quantity}>
              <div className={style.quantityBtnWrap}>
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className={style.counterBtn}
              >
                −
              </button>
              <span className={style.quantityNum}>{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className={style.counterBtn}
              >
                +
              </button>
              </div>
            <button className={style.buyBtn}>Купить за {price} ₽</button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
