interface Product {
  type: 'product',
  id: number;
  name: string;
  price: number;
}

interface Gadget extends Product {
  batteryLife: number;
}

type OrderStatus = 'pending' | 'shipped' | 'delivered';

interface Product {
  description: string;
}

interface Quantifiable {
  quantity: number;
}

type CartItem = Product & Quantifiable;
type Cart = CartItem[] | 'empty';

// type ImmutableProduct = Readonly<Product>;
type CartProduct = Readonly<Pick<Product, 'id'>>
  & Partial<Pick<Product, 'description'>>
  & Omit<Product, 'id' | 'description'>
