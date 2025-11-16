// import style from "./products.module.css";
// import products from "../../../products.json";
// import { useParams } from "react-router-dom";
// import productsBackHero from "../../images/products-img.png";
// import heroTea from "../../images/hero-tea.png";
// import heroCoffee from "../../images/hero-coffee.png";
// import heroHealthy from "../../images/hero-zoj.png";
// import heroVending from "../../images/hero-wending.png";

// const heroImages = {
//   tea: heroTea,
//   coffee: heroCoffee,
//   healthy: heroHealthy,
//   vending: heroVending,
// };

// export const Products = () => {
//   const { category } = useParams();

//   const currentCategory = products[category];
//   const heroImage = heroImages[category];

//   return (
//     <div className={style.products}>
//       <div
//         className={style.productsInner}
//         style={{ backgroundImage: `url(${productsBackHero})` }}
//       >
//         <div className="container">
//           <section className={style.productsHero}>
//             <h1 className={style.productsHeading}>{currentCategory.title}</h1>
//             <div className={style.productHeroImageWrap}>
//               <img src={heroImage} alt="" className={style.productHeroImage} />
//             </div>
//           </section>
//         </div>
//       </div>
//       <div className={style.productsContent}>

//       <div className="container">
//         <section className={style.selectBtnsWrapper}>
//           {currentCategory.buttons.map((button) => (
//             <div className={style.buttonCard}>
//               {/* <img src="" alt="" /> */}
//               <button className={style.switchProductBtn}>{button}</button>
//             </div>
//           ))}
//         </section>
//         <div className={style.productCardWrapper}>
//           {currentCategory.products.map(
//             ({
//               id,
//               categoryName,
//               gradeAndReview,
//               reviews,
//               cardImage,
//               cardTitle,
//               cardDescription,
//               cardPrice,
//             }) => {
//               return (
//                 <div
//                   className={style.productCard}
//                   key={`${categoryName}-${id}`}
//                 >
//                   <div className={style.productsStarAndSelect}>
//                     <div className={style.productsStar}>
//                       <span className={style.star}>★</span>
//                       <span className={style.star}>★</span>
//                       <span className={style.star}>★</span>
//                       <span className={style.star}>★</span>
//                       <span className={style.star}>★</span>
//                     </div>
//                     <div className={style.productsSelect}>
//                       <select name="" id="">
//                         <option value="">100гр</option>
//                         <option value="">150гр</option>
//                         <option value="">165гр</option>
//                         <option value="">200гр</option>
//                         <option value="">500гр</option>
//                         <option value="">1000гр</option>
//                       </select>
//                     </div>
//                   </div>
//                   <p className={style.gradeAndReviews}>
//                     {gradeAndReview}
//                     <span className={style.reviews}>{reviews}</span>
//                   </p>
//                   <div className={style.cardImage}>
//                     <img src={cardImage} alt="" />
//                   </div>
//                   <p className={style.cardTitle}>{cardTitle}</p>
//                   <p className={style.cardDescription}>{cardDescription}</p>
//                   <div className={style.cardPriceAnDButtonWrapper}>
//                     <p className={style.cardPrice}>{cardPrice}</p>
//                     <button className={style.cardButton}>В корзину</button>
//                   </div>
//                 </div>
//               );
//             }
//           )}
//         </div>
//       </div>
//       </div>
//     </div>
//   );
// };
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import style from "./products.module.css";
import { productsAPI } from "../../services/api";

import productsBackHero from "../../images/products-img.png";
import heroTea from "../../images/hero-tea.png";
import heroCoffee from "../../images/hero-coffee.png";
import heroHealthy from "../../images/hero-zoj.png";
import heroVending from "../../images/hero-wending.png";

const heroImages = {
  tea: heroTea,
  coffee: heroCoffee,
  healthy: heroHealthy,
  vending: heroVending,
};

export const Products = () => {
  const { category } = useParams();
  const [productsData, setProductsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedButton, setSelectedButton] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productsAPI.getAll();
        setProductsData(data);
        if (data[category] && data[category].buttons && data[category].buttons.length > 0) {
          setSelectedButton(data[category].buttons[0]);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  if (loading || !productsData || !productsData[category]) {
    return <div>Загрузка...</div>;
  }

  const currentCategory = productsData[category];
  const heroImage = heroImages[category];

  // 🟢 2. Получаем товары для активного таба
  const productsForTab = (currentCategory.products && currentCategory.products[selectedButton]) || [];

  // 🟢 3. Фильтруем товары по скидке
  const discountedProducts = productsForTab.filter((p) => p.discount);
  const regularProducts = productsForTab.filter((p) => !p.discount);

  return (
    <div className={style.products}>
      {/* hero блок */}
      <div
        className={style.productsInner}
        style={{ backgroundImage: `url(${productsBackHero})` }}
      >
        <div className="container">
          <section className={style.productsHero}>
            <h1 className={style.productsHeading}>{currentCategory.title}</h1>
            <div className={style.productHeroImageWrap}>
              <img src={heroImage} alt="" className={style.productHeroImage} />
            </div>
          </section>
        </div>
      </div>

      {/* контент */}
      <div className={style.productsContent}>
        <div className="container">
          {/* 🟢 кнопки как табы */}
          <section className={style.selectBtnsWrapper}>
            {currentCategory.buttons.map((button) => (
              <div key={button} className={style.buttonCard}>
                <button
                  onClick={() => setSelectedButton(button)}
                  className={`${style.switchProductBtn} ${
                    button === selectedButton ? style.active : ""
                  }`}
                >
                  {button}
                </button>
              </div>
            ))}
          </section>

          {/* 🟢 товары со скидкой */}
          {discountedProducts.length > 0 && (
            <>
              <div className={style.productCardWrapper}>
                {discountedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}

          {/* 🟢 остальные товары */}
          <div className={style.productCardWrapper}>
            {regularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 🟢 Вынес карточку в отдельный подкомпонент (можешь оставить внутри файла)
const ProductCard = ({ product }) => {
  const { category } = useParams();
  return (
    <Link to={`/catalog/${category}/${product.id}`} className={style.cardLink}>
      <div className={style.productCard}>
        <div className={style.productsStarAndSelect}>
          <div className={style.productsStar}>
            <span className={style.star}>★</span>
            <span className={style.star}>★</span>
            <span className={style.star}>★</span>
            <span className={style.star}>★</span>
            <span className={style.star}>★</span>
          </div>
          <div className={style.productsSelect}>
            <select>
              <option>100гр</option>
              <option>150гр</option>
              <option>200гр</option>
              <option>500гр</option>
              <option>1000гр</option>
            </select>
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
          <p className={style.cardPrice}>{product.cardPrice}</p>
          <button className={style.cardButton}>В корзину</button>
        </div>
      </div>
    </Link>
  );
};
