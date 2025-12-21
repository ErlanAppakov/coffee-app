import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";
import style from "./products.module.css";
import { productsAPI } from "../../services/api";

import productsBackHero from "../../images/products-img.png";
import heroTea from "../../images/hero-tea.png";
import heroCoffee from "../../images/hero-coffee.png";
import heroCoffee2 from "../../images/hero-coffee-2.png";
import heroHealthy from "../../images/hero-zoj.png";
import heroVending from "../../images/hero-wending.png";

const buttonImageMap: Record<string, string> = {
  "src/images/hero-coffee.png": heroCoffee,
  "src/images/hero-coffee-2.png": heroCoffee2,
  "src/images/hero-tea.png": heroTea,
  "src/images/hero-zoj.png": heroHealthy,
  "src/images/hero-wending.png": heroVending,
};

const heroImages: Record<string, string> = {
  tea: heroTea,
  coffee: heroCoffee,
  healthy: heroHealthy,
  vending: heroVending,
};

interface Product {
  id: string | number;
  gradeAndReviews: string;
  reviews: string;
  cardImage: string;
  cardTitle: string;
  cardDescription: string;
  weights: Record<string, number>;
  discount?: boolean;
}

interface CategoryData {
  title: string;
  buttons: string[];
  buttonImages?: Record<string, string>;
  products: Record<string, Product[]>;
}

interface ProductsData {
  [key: string]: CategoryData;
}

const ProductCard = ({ product }: { product: Product }) => {
  const { category } = useParams<{ category: string }>();
  const dispatch = useDispatch();
  const [selectedWeight, setSelectedWeight] = useState<string>("");

  useEffect(() => {
    if (Object.keys(product.weights).length > 0) {
      setSelectedWeight(Object.keys(product.weights)[0]);
    }
  }, [product.weights]);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!selectedWeight) return;

    const weightKey = selectedWeight;
    const price = product.weights[weightKey];

    dispatch(
      addToCart({
        id: product.id,
        title: product.cardTitle,
        description: product.cardDescription,
        image: product.cardImage,
        price: price,
        weight: weightKey,
        quantity: 1,
        discount: product.discount || false,
        category: category || "",
      })
    );
  };

  const handleWeightChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedWeight(e.target.value);
  };

  const firstPrice = Object.values(product.weights)[0] || 0;
  const selectedPrice = selectedWeight ? product.weights[selectedWeight] : firstPrice;

  return (
    <Link to={`/catalog/${category}/${String(product.id)}`} className={style.cardLink}>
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
            <select value={selectedWeight} onChange={handleWeightChange} onClick={(e) => e.stopPropagation()}>
              {Object.keys(product.weights).map((weight) => (
                <option key={weight} value={weight}>
                  {weight}гр
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className={style.gradeAndReviews}>
          {product.gradeAndReviews}
          <span className={style.reviews}>{product.reviews}</span>
        </p>

        <div className={style.cardImage}>
          <img 
            src={product.cardImage.startsWith('/') ? product.cardImage : `/${product.cardImage}`} 
            alt={product.cardTitle}
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              if (!target.src.includes('discount-1.png')) {
                target.src = '/src/images/discount-1.png';
              }
            }}
          />
        </div>

        <p className={style.cardTitle}>{product.cardTitle}</p>
        <p className={style.cardDescription}>{product.cardDescription}</p>

        <div className={style.cardPriceAnDButtonWrapper}>
          <p className={style.cardPrice}>
            {selectedPrice} ₽
          </p>
          <button className={style.cardButton} onClick={handleAddToCart}>
            В корзину
          </button>
        </div>
      </div>
    </Link>
  );
};

const generateProducts = (baseProducts: Product[], buttonName: string, categoryName: string): Product[] => {
  const generated: Product[] = [];
  const productNames = [
    "Премиум", "Классический", "Эксклюзивный", "Традиционный", "Ароматный",
    "Насыщенный", "Нежный", "Бодрящий", "Успокаивающий", "Освежающий",
    "Пряный", "Сладкий", "Горький", "Кислый", "Дымный",
    "Цветочный", "Фруктовый", "Ореховый", "Шоколадный", "Ванильный",
    "Карамельный", "Медовый", "Цитрусовый", "Ягодный", "Травяной",
    "Душистый", "Богатый", "Изысканный", "Уникальный", "Особенный",
    "Редкий", "Отборный", "Высококачественный", "Элитный", "Премиальный",
    "Люкс", "Престижный", "Идеальный", "Лучший", "Топовый"
  ];
  
  const descriptions = [
    "Высококачественный продукт с насыщенным вкусом и ароматом",
    "Идеальное сочетание вкуса и качества для истинных ценителей",
    "Премиальный продукт, созданный по традиционным рецептам",
    "Уникальный вкус, который не оставит вас равнодушными",
    "Натуральный продукт без искусственных добавок",
    "Отборное сырье и бережная обработка для идеального результата",
    "Классический вкус, проверенный временем",
    "Современная интерпретация традиционного рецепта",
    "Эксклюзивная смесь для особых моментов",
    "Богатый и насыщенный вкус с долгим послевкусием"
  ];

  const defaultProduct: Product = {
    id: 0,
    gradeAndReviews: "4.0",
    reviews: "32 (отзыва)",
    cardImage: "src/images/discount-1.png",
    cardTitle: "Продукт",
    cardDescription: "Высококачественный продукт",
    weights: { "100": 250, "200": 450, "500": 950 },
    discount: false
  };

  const baseCount = baseProducts.length > 0 ? baseProducts.length : 1;
  const productsToUse = baseProducts.length > 0 ? baseProducts : [defaultProduct];
  
  for (let i = 0; i < 40; i++) {
    const baseProduct = productsToUse[i % baseCount];
    const nameIndex = i % productNames.length;
    const descIndex = i % descriptions.length;
    
    const basePrice = 200 + (i * 45) % 1800;
    const weights: Record<string, number> = {
      "100": basePrice,
      "200": Math.round(basePrice * 1.8),
      "500": Math.round(basePrice * 3.8),
      "1000": basePrice > 1000 ? Math.round(basePrice * 6.5) : Math.round(basePrice * 7.2)
    };

    generated.push({
      id: `${categoryName}_${buttonName}_${i + 1}`,
      gradeAndReviews: (4.0 + (i % 10) * 0.1).toFixed(1),
      reviews: `${20 + (i % 30)} (${i % 2 === 0 ? 'отзывов' : 'отзыва'})`,
      cardImage: baseProduct.cardImage || "src/images/discount-1.png",
      cardTitle: `${productNames[nameIndex]} ${buttonName}`,
      cardDescription: descriptions[descIndex],
      weights: weights,
      discount: i % 3 === 0,
    });
  }

  return generated;
};

export const Products = () => {
  const { category } = useParams<{ category: string }>();
  const [productsData, setProductsData] = useState<ProductsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedButton, setSelectedButton] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productsAPI.getAll();
        setProductsData(data);
        if (category && data[category] && data[category].buttons && data[category].buttons.length > 0) {
          setSelectedButton(data[category].buttons[0]);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    if (category) {
      fetchProducts();
    }
  }, [category]);

  useEffect(() => {
    setVisibleCount(12);
  }, [selectedButton]);

  if (loading || !productsData || !category || !productsData[category]) {
    return <div>Загрузка...</div>;
  }

  const currentCategory = productsData[category];
  const heroImage = heroImages[category];

  const baseProductsForTab = (currentCategory.products && currentCategory.products[selectedButton || ''] || []) as Product[];
  
  const realProducts = baseProductsForTab;
  
  let generatedProducts: Product[] = [];
  
  if (realProducts.length < 40) {
    const fullGenerated = generateProducts(realProducts, selectedButton || '', category);
    const neededCount = 40 - realProducts.length;
    generatedProducts = fullGenerated.slice(0, neededCount);
  }
  
  const realDiscounted = realProducts.filter((p) => p.discount);
  const realRegular = realProducts.filter((p) => !p.discount);
  const generatedDiscounted = generatedProducts.filter((p) => p.discount);
  const generatedRegular = generatedProducts.filter((p) => !p.discount);
  
  const sortedProducts = [
    ...realDiscounted,
    ...realRegular,
    ...generatedDiscounted,
    ...generatedRegular
  ];
  
  const visibleProducts = sortedProducts.slice(0, visibleCount);
  const showAll = visibleCount >= sortedProducts.length;

  return (
    <div className={style.products}>
      <div
        className={style.productsInner}
        style={{ backgroundImage: `url(${productsBackHero})` }}
      >
        <div className="container">
          <section className={style.productsHero}>
            <h1 className={style.productsHeading}>{currentCategory.title}</h1>
            <div className={style.productHeroImageWrap}>
              <img src={heroImage} alt="" className={style.productHeroImage} loading="lazy" />
            </div>
          </section>
        </div>
      </div>

      <div className={style.productsContent}>
        <div className="container">
          <section className={style.selectBtnsWrapper}>
            {currentCategory.buttons.map((button) => {
              const buttonImagePath = currentCategory.buttonImages?.[button];
              const buttonImage = buttonImagePath ? (buttonImageMap[buttonImagePath] || `/${buttonImagePath}`) : null;
              return (
                <div key={button} className={style.buttonCard}>
                  <button
                    onClick={() => setSelectedButton(button)}
                    className={`${style.switchProductBtn} ${
                      button === selectedButton ? style.active : ""
                    }`}
                  >
                    {buttonImage && (
                      <img 
                        src={buttonImage}
                        alt={button}
                        className={style.buttonImage}
                        loading="lazy"
                        onError={(e) => {
                          console.error('Ошибка загрузки изображения кнопки:', buttonImagePath, '->', e.target);
                          const target = e.target as HTMLImageElement;
                          console.error('Попытка загрузки:', target.src);
                          target.style.display = 'none';
                        }}
                        onLoad={() => {
                          console.log('✅ Изображение загружено:', buttonImagePath);
                        }}
                      />
                    )}
                    <span className={style.buttonText}>{button}</span>
                  </button>
                </div>
              );
            })}
          </section>

          <div className={style.productCardWrapper}>
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {sortedProducts.length > 12 && (
            <div className={style.showMoreWrapper}>
              <button
                className={style.showMoreBtn}
                onClick={() => {
                  if (showAll) {
                    setVisibleCount(12);
                  } else {
                    setVisibleCount((prev) => Math.min(prev + 4, sortedProducts.length));
                  }
                }}
              >
                {showAll ? "Скрыть все" : "Показать еще"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

