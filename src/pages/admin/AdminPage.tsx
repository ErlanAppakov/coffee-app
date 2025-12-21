import { useState, useEffect } from "react";
import { productsAPI, usersAPI } from "../../services/api";
import style from "./admin.module.css";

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

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: string;
  discount: number;
  ordersCount: number;
}

export const AdminPage = () => {
  const [activeTab, setActiveTab] = useState<"products" | "users">("products");
  const [productsData, setProductsData] = useState<ProductsData | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("tea");
  const [selectedButton, setSelectedButton] = useState<string>("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [formData, setFormData] = useState({
    cardTitle: "",
    cardDescription: "",
    cardImage: "src/images/discount-1.png",
    gradeAndReviews: "4.0",
    reviews: "0 (отзывов)",
    discount: false,
    weights: { "100": 0, "200": 0, "500": 0, "1000": 0 } as Record<string, number>,
  });

  useEffect(() => {
    fetchProducts();
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await usersAPI.getAllUsers();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    if (productsData && selectedCategory && productsData[selectedCategory]?.buttons?.length > 0) {
      setSelectedButton(productsData[selectedCategory].buttons[0]);
    }
  }, [productsData, selectedCategory]);

  const fetchProducts = async () => {
    try {
      const data = await productsAPI.getAll();
      setProductsData(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setFormData({
      cardTitle: "",
      cardDescription: "",
      cardImage: "src/images/discount-1.png",
      gradeAndReviews: "4.0",
      reviews: "0 (отзывов)",
      discount: false,
      weights: { "100": 0, "200": 0, "500": 0, "1000": 0 },
    });
    setShowForm(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      cardTitle: product.cardTitle,
      cardDescription: product.cardDescription,
      cardImage: product.cardImage,
      gradeAndReviews: product.gradeAndReviews,
      reviews: product.reviews,
      discount: product.discount || false,
      weights: { ...product.weights },
    });
    setShowForm(true);
  };

  const handleDeleteProduct = async (productId: string | number) => {
    if (!window.confirm("Вы уверены, что хотите удалить этот товар?")) return;

    if (!productsData || !selectedCategory || !selectedButton) return;

    const category = productsData[selectedCategory];
    const products = category.products[selectedButton] || [];
    const updatedProducts = products.filter((p) => p.id !== productId);

    const updatedData = {
      ...productsData,
      [selectedCategory]: {
        ...category,
        products: {
          ...category.products,
          [selectedButton]: updatedProducts,
        },
      },
    };

    try {
      await productsAPI.updateAll(updatedData);
      await fetchProducts();
      alert("Товар успешно удален! Изменения видны всем пользователям.");
    } catch (error: any) {
      console.error("Ошибка при удалении товара:", error);
      alert("Ошибка при удалении товара: " + error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!productsData || !selectedCategory || !selectedButton) return;

    const category = productsData[selectedCategory];
    const products = category.products[selectedButton] || [];

    const newProduct: Product = {
      id: editingProduct?.id || Date.now(),
      cardTitle: formData.cardTitle,
      cardDescription: formData.cardDescription,
      cardImage: formData.cardImage,
      gradeAndReviews: formData.gradeAndReviews,
      reviews: formData.reviews,
      discount: formData.discount,
      weights: formData.weights,
    };

    let updatedProducts: Product[];
    if (editingProduct) {
      updatedProducts = products.map((p) => (p.id === editingProduct.id ? newProduct : p));
    } else {
      updatedProducts = [...products, newProduct];
    }

    const updatedData = {
      ...productsData,
      [selectedCategory]: {
        ...category,
        products: {
          ...category.products,
          [selectedButton]: updatedProducts,
        },
      },
    };

    try {
      const result = await productsAPI.updateAll(updatedData);
      console.log("Товар сохранен в базу данных:", result);
      
      await fetchProducts();
      setShowForm(false);
      setEditingProduct(null);
      alert(editingProduct ? "Товар успешно обновлен! Изменения видны всем пользователям." : "Товар успешно добавлен! Он будет виден всем пользователям.");
    } catch (error: any) {
      console.error("Ошибка при сохранении товара:", error);
      alert("Ошибка при сохранении товара: " + error.message);
    }
  };

  const handleResetPassword = async (userId: string) => {
    if (!newPassword || newPassword.length < 4) {
      alert("Пароль должен содержать минимум 4 символа");
      return;
    }

    try {
      await usersAPI.resetUserPassword(userId, newPassword);
      alert("Пароль успешно сброшен!");
      setShowPasswordModal(false);
      setNewPassword("");
      setEditingUser(null);
    } catch (error: any) {
      alert("Ошибка при сбросе пароля: " + error.message);
    }
  };

  const handleUpdateRole = async (userId: string, newRole: string) => {
    if (!window.confirm(`Изменить роль пользователя на "${newRole}"?`)) return;

    try {
      await usersAPI.updateUserRole(userId, newRole);
      alert("Роль успешно изменена!");
      await fetchUsers();
    } catch (error: any) {
      alert("Ошибка при изменении роли: " + error.message);
    }
  };

  const currentProducts = productsData?.[selectedCategory]?.products?.[selectedButton] || [];

  if (loading) {
    return <div className={style.loading}>Загрузка...</div>;
  }

  return (
    <div className={style.adminPage}>
      <div className="container">
        <h1 className={style.title}>Панель администратора</h1>

        <div className={style.tabs}>
          <button
            className={`${style.tab} ${activeTab === "products" ? style.activeTab : ""}`}
            onClick={() => setActiveTab("products")}
          >
            Товары
          </button>
          <button
            className={`${style.tab} ${activeTab === "users" ? style.activeTab : ""}`}
            onClick={() => setActiveTab("users")}
          >
            Пользователи
          </button>
        </div>

        {activeTab === "products" && (
          <>
            <div className={style.controls}>
          <div className={style.selectGroup}>
            <label>Категория:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={style.select}
            >
              <option value="tea">Чай и кофейные напитки</option>
              <option value="coffee">Свежеобжаренный кофе</option>
              <option value="healthy">Здоровое питание</option>
              <option value="vending">Продукция для вендинга</option>
            </select>
          </div>

          {productsData?.[selectedCategory]?.buttons && (
            <div className={style.selectGroup}>
              <label>Подкатегория:</label>
              <select
                value={selectedButton}
                onChange={(e) => setSelectedButton(e.target.value)}
                className={style.select}
              >
                {productsData[selectedCategory].buttons.map((btn) => (
                  <option key={btn} value={btn}>
                    {btn}
                  </option>
                ))}
              </select>
            </div>
          )}

          <button onClick={handleAddProduct} className={style.addButton}>
            + Добавить товар
          </button>
        </div>

        {showForm && (
          <div className={style.formModal}>
            <div className={style.formContent}>
              <h2>{editingProduct ? "Редактировать товар" : "Добавить товар"}</h2>
              <form onSubmit={handleSubmit} className={style.form}>
                <div className={style.formGroup}>
                  <label>Название товара:</label>
                  <input
                    type="text"
                    value={formData.cardTitle}
                    onChange={(e) => setFormData({ ...formData, cardTitle: e.target.value })}
                    required
                    className={style.input}
                  />
                </div>

                <div className={style.formGroup}>
                  <label>Описание:</label>
                  <textarea
                    value={formData.cardDescription}
                    onChange={(e) => setFormData({ ...formData, cardDescription: e.target.value })}
                    required
                    className={style.textarea}
                    rows={3}
                  />
                </div>

                <div className={style.formGroup}>
                  <label>Изображение (путь):</label>
                  <input
                    type="text"
                    value={formData.cardImage}
                    onChange={(e) => setFormData({ ...formData, cardImage: e.target.value })}
                    required
                    className={style.input}
                  />
                </div>

                <div className={style.formRow}>
                  <div className={style.formGroup}>
                    <label>Рейтинг:</label>
                    <input
                      type="text"
                      value={formData.gradeAndReviews}
                      onChange={(e) => setFormData({ ...formData, gradeAndReviews: e.target.value })}
                      className={style.input}
                    />
                  </div>

                  <div className={style.formGroup}>
                    <label>Отзывы:</label>
                    <input
                      type="text"
                      value={formData.reviews}
                      onChange={(e) => setFormData({ ...formData, reviews: e.target.value })}
                      className={style.input}
                    />
                  </div>
                </div>

                <div className={style.formGroup}>
                  <label>
                    <input
                      type="checkbox"
                      checked={formData.discount}
                      onChange={(e) => setFormData({ ...formData, discount: e.target.checked })}
                    />
                    Товар со скидкой
                  </label>
                </div>

                <div className={style.weightsSection}>
                  <label>Цены по весам (₽):</label>
                  <div className={style.weightsGrid}>
                    {Object.keys(formData.weights).map((weight) => (
                      <div key={weight} className={style.weightInput}>
                        <label>{weight}г:</label>
                        <input
                          type="number"
                          value={formData.weights[weight] || 0}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              weights: {
                                ...formData.weights,
                                [weight]: Number(e.target.value),
                              },
                            })
                          }
                          min="0"
                          className={style.input}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className={style.formActions}>
                  <button type="submit" className={style.saveButton}>
                    {editingProduct ? "Сохранить изменения" : "Добавить товар"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingProduct(null);
                    }}
                    className={style.cancelButton}
                  >
                    Отмена
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className={style.tableWrapper}>
          <h2 className={style.tableTitle}>
            Товары: {productsData?.[selectedCategory]?.title} - {selectedButton}
          </h2>
          {currentProducts.length === 0 ? (
            <p className={style.emptyMessage}>Товары не найдены</p>
          ) : (
            <table className={style.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Название</th>
                  <th>Описание</th>
                  <th>Цены</th>
                  <th>Скидка</th>
                  <th>Действия</th>
                </tr>
              </thead>
              <tbody>
                {currentProducts.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.cardTitle}</td>
                    <td className={style.descriptionCell}>{product.cardDescription}</td>
                    <td>
                      {Object.entries(product.weights)
                        .map(([w, p]) => `${w}г: ${p}₽`)
                        .join(", ")}
                    </td>
                    <td>{product.discount ? "Да" : "Нет"}</td>
                    <td>
                      <button
                        onClick={() => handleEditProduct(product)}
                        className={style.editButton}
                      >
                        Редактировать
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className={style.deleteButton}
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
          </>
        )}

        {activeTab === "users" && (
          <div className={style.usersSection}>
            <h2 className={style.sectionTitle}>Управление пользователями</h2>
            {users.length === 0 ? (
              <p className={style.emptyMessage}>Пользователи не найдены</p>
            ) : (
              <table className={style.table}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Имя</th>
                    <th>Email</th>
                    <th>Телефон</th>
                    <th>Роль</th>
                    <th>Скидка</th>
                    <th>Заказов</th>
                    <th>Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td className={style.idCell}>{user.id.substring(0, 8)}...</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.phone || "-"}</td>
                      <td>
                        <select
                          value={user.role}
                          onChange={(e) => handleUpdateRole(user.id, e.target.value)}
                          className={style.roleSelect}
                        >
                          <option value="user">user</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                      <td>{user.discount}%</td>
                      <td>{user.ordersCount}</td>
                      <td>
                        <button
                          onClick={() => {
                            setEditingUser(user);
                            setShowPasswordModal(true);
                            setNewPassword("");
                          }}
                          className={style.resetPasswordButton}
                        >
                          Сбросить пароль
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {showPasswordModal && editingUser && (
          <div className={style.formModal}>
            <div className={style.formContent}>
              <h2>Сброс пароля для {editingUser.email}</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleResetPassword(editingUser.id);
                }}
                className={style.form}
              >
                <div className={style.formGroup}>
                  <label>Новый пароль:</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={4}
                    className={style.input}
                    placeholder="Минимум 4 символа"
                  />
                </div>
                <div className={style.formActions}>
                  <button type="submit" className={style.saveButton}>
                    Сбросить пароль
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPasswordModal(false);
                      setEditingUser(null);
                      setNewPassword("");
                    }}
                    className={style.cancelButton}
                  >
                    Отмена
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

