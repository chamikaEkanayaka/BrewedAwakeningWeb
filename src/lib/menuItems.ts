export type MenuItemRow = {
  name: string;
  description: string;
  price: string;
};

export const MENU_ITEMS_BY_CATEGORY: Record<string, readonly MenuItemRow[]> = {
  "coffee-espresso": [
    {
      name: "Espresso",
      description: "Strong single shot, rich golden crema",
      price: "LKR 350",
    },
    {
      name: "Cappuccino",
      description: "Espresso with steamed milk and foam",
      price: "LKR 550",
    },
    {
      name: "Latte",
      description: "Smooth espresso with silky steamed milk",
      price: "LKR 600",
    },
    {
      name: "Flat White",
      description: "Double shot with velvety microfoam",
      price: "LKR 650",
    },
    {
      name: "Americano",
      description: "Espresso with hot water, bold and clean",
      price: "LKR 450",
    },
    {
      name: "Mocha",
      description: "Espresso with chocolate and steamed milk",
      price: "LKR 700",
    },
  ],
  "cold-drinks": [
    {
      name: "Iced Latte",
      description: "Chilled espresso over ice with milk",
      price: "LKR 700",
    },
    {
      name: "Iced Caramel Latte",
      description: "Iced latte with rich caramel drizzle",
      price: "LKR 800",
    },
    {
      name: "Cold Brew",
      description: "Slow steeped cold coffee, smooth taste",
      price: "LKR 750",
    },
    {
      name: "Mango Smoothie",
      description: "Fresh mango blended with yogurt",
      price: "LKR 650",
    },
    {
      name: "Strawberry Lemonade",
      description: "Fresh strawberries and zesty lemon",
      price: "LKR 600",
    },
  ],
  "pastries-bakery": [
    {
      name: "Butter Croissant",
      description: "Flaky golden buttery classic croissant",
      price: "LKR 450",
    },
    {
      name: "Chocolate Cake Slice",
      description: "Rich dark chocolate with cream frosting",
      price: "LKR 550",
    },
    {
      name: "Blueberry Muffin",
      description: "Soft muffin loaded with fresh blueberries",
      price: "LKR 400",
    },
    {
      name: "Cinnamon Roll",
      description: "Warm soft roll with cinnamon glaze",
      price: "LKR 500",
    },
    {
      name: "Banana Bread",
      description: "Moist homemade banana bread slice",
      price: "LKR 420",
    },
  ],
  "light-meals": [
    {
      name: "Avocado Toast",
      description: "Sourdough with smashed avocado and eggs",
      price: "LKR 950",
    },
    {
      name: "Chicken Sandwich",
      description: "Grilled chicken with lettuce and sauce",
      price: "LKR 1100",
    },
    {
      name: "Veggie Wrap",
      description: "Fresh vegetables in a whole wheat wrap",
      price: "LKR 850",
    },
    {
      name: "Caesar Salad",
      description: "Crisp romaine with classic Caesar dressing",
      price: "LKR 900",
    },
    {
      name: "Eggs Benedict",
      description: "Poached eggs on English muffin with hollandaise",
      price: "LKR 1200",
    },
  ],
  "vegan-options": [
    {
      name: "Oat Milk Latte",
      description: "Smooth latte with creamy oat milk",
      price: "LKR 700",
    },
    {
      name: "Vegan Banana Bread",
      description: "Egg free moist banana bread slice",
      price: "LKR 420",
    },
    {
      name: "Acai Bowl",
      description: "Fresh acai with granola and fresh fruits",
      price: "LKR 1050",
    },
    {
      name: "Veggie Wrap",
      description: "Fresh vegetables in a whole wheat wrap",
      price: "LKR 850",
    },
  ],
};
