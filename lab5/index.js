let order = {
  user: {
    name: 'Павел',
    surname: 'Волков',
    email: 'p-volkoff@mail.ru',
    phone: '8(912)555-55-55',
  },
  order_info: {
    order_date: '07.01.2026',
    delivery_type: 'По адресу',
    discount: '10%',
    total_price: '',
    address: {
      city: 'Москва',
      street: 'Белореченская улица',
      house: '31',
    },
  },
  products: [
    {
      articul: 'RTLACB138001',
      name: 'Носки из хлопка SUPIMA',
      brand: 'UNIQLO',
      color: 'Синий',
      season: 'Мульти',
      price: 399,
      quantity: 3,
      cost: '',
    },
    {
      articul: 'MP002XM0984Y',
      name: 'Брюки',
      brand: "O'stin",
      color: 'Черный',
      season: 'Демисезон',
      price: 3799,
      quantity: 1,
      cost: '',
    },
    {
      articul: 'MP002XM0984Y',
      name: 'Дубленка CLAUDE',
      brand: 'Mango Man',
      color: 'Коричневый',
      season: 'Мульти',
      price: 11190,
      quantity: 1,
      cost: '',
    },
  ],
};

// жсон представление
let orderJSON = JSON.stringify(order, null, 2);
console.log('JSON-представление заказа:');
console.log(orderJSON);

// жсон в жаба скрипт объект
let orderObj = JSON.parse(orderJSON);

// считаем стоимость
let totalBeforeDiscount = 0;

orderObj.products.forEach((product) => {
  product.cost = product.price * product.quantity;
  totalBeforeDiscount += product.cost;
});

// стоимость с скидочкой
let discountValue = parseInt(orderObj.order_info.discount);
let totalAfterDiscount = totalBeforeDiscount - (totalBeforeDiscount * discountValue) / 100;

orderObj.order_info.total_price = totalAfterDiscount;

// рендерим
renderOrder(orderObj, totalBeforeDiscount, totalAfterDiscount);

// заказик в консоль
console.log('JS-объект заказа после расчётов:');
console.log(orderObj);

function renderOrder(order, totalBeforeDiscount, totalAfterDiscount) {
  const body = document.body;

  const header = document.createElement('div');
  header.className = 'wrapper';
  header.innerHTML = `
    <div class="user_order_header">
      <h2>Заказ пользователя: ${order.user.name} ${order.user.surname}</h2>
    </div>
  `;
  body.insertBefore(header, body.firstChild);

  // пользователь и заказ
  const userData = document.createElement('div');
  userData.className = 'wrapper user_data';
  userData.innerHTML = `
    <div class="user_personal_data">
      <div class="order_item">
        <span class="order_item_title">Номер телефона</span>
        <span class="order_item_border">${order.user.phone}</span>
      </div>
      <div class="order_item">
        <span class="order_item_title">E-mail</span>
        <span class="order_item_border">${order.user.email}</span>
      </div>
    </div>
    <div class="user_order_data">
      <div class="order_item">
        <span class="order_item_title">Дата заказа</span>
        <span class="order_item_border">${order.order_info.order_date}</span>
      </div>
      <div class="order_item">
        <span class="order_item_title">Тип доставки</span>
        <span class="order_item_border">
          ${order.order_info.delivery_type} (${order.order_info.address.city}, 
          ${order.order_info.address.street}, ${order.order_info.address.house})
        </span>
      </div>
      <div class="order_item">
        <span class="order_item_title">Скидка</span>
        <span class="order_item_border">${order.order_info.discount}</span>
      </div>
    </div>
  `;
  body.insertBefore(userData, body.children[1]);

  // карточки
  const products = document.createElement('div');
  products.className = 'wrapper products';

  order.products.forEach((product) => {
    const card = document.createElement('div');
    card.className = 'product_card';
    card.innerHTML = `
      <div class="product_card_info">
        <p>Артикул: ${product.articul}</p>
        <p>Название: ${product.name}</p>
        <p>Бренд: ${product.brand}</p>
        <p>Цвет: ${product.color}</p>
        <p>Сезон: ${product.season}</p>
        <p>Цена: ${product.price} ₽</p>
      </div>
      <div class="product_card_quantity">
        <span class="quantity_adjust">-</span>
        <span>${product.quantity}</span>
        <span class="quantity_adjust">+</span>
      </div>
      <div class="product_card_cost">
        <span>${product.cost} ₽</span>
      </div>
    `;
    products.appendChild(card);
  });

  body.insertBefore(products, body.children[2]);

  // итог
  const total = document.createElement('div');
  total.className = 'wrapper';
  total.innerHTML = `
    <div class="total_price">
      Итого: <span class="total_price_number">${totalBeforeDiscount} ₽</span>
    </div>
    <div class="total_price">
      Итого (со скидкой): <span class="total_price_number">${totalAfterDiscount} ₽</span>
    </div>
  `;
  body.insertBefore(total, body.children[3]);
}
