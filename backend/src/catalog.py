import json
import uuid
from datetime import datetime
from pathlib import Path
from typing import Any

# Product catalog
PRODUCTS = [
    {
        "id": "mug-001",
        "name": "Stoneware Coffee Mug",
        "description": "Classic white ceramic mug, perfect for your morning coffee",
        "price": 800,
        "currency": "INR",
        "category": "mug",
        "color": "white",
    },
    {
        "id": "mug-002",
        "name": "Blue Ceramic Mug",
        "description": "Beautiful blue glazed ceramic mug with ergonomic handle",
        "price": 950,
        "currency": "INR",
        "category": "mug",
        "color": "blue",
    },
    {
        "id": "mug-003",
        "name": "Black Travel Mug",
        "description": "Insulated stainless steel travel mug, keeps drinks hot for hours",
        "price": 1200,
        "currency": "INR",
        "category": "mug",
        "color": "black",
    },
    {
        "id": "tshirt-001",
        "name": "Classic White T-Shirt",
        "description": "100% cotton white t-shirt, comfortable and breathable",
        "price": 699,
        "currency": "INR",
        "category": "t-shirt",
        "color": "white",
        "sizes": ["S", "M", "L", "XL"],
    },
    {
        "id": "tshirt-002",
        "name": "Black Graphic T-Shirt",
        "description": "Stylish black t-shirt with modern graphic design",
        "price": 899,
        "currency": "INR",
        "category": "t-shirt",
        "color": "black",
        "sizes": ["S", "M", "L", "XL"],
    },
    {
        "id": "tshirt-003",
        "name": "Navy Blue T-Shirt",
        "description": "Premium navy blue t-shirt, soft and durable",
        "price": 799,
        "currency": "INR",
        "category": "t-shirt",
        "color": "navy",
        "sizes": ["S", "M", "L", "XL"],
    },
    {
        "id": "hoodie-001",
        "name": "Black Pullover Hoodie",
        "description": "Cozy black hoodie with front pocket, perfect for cool weather",
        "price": 1899,
        "currency": "INR",
        "category": "hoodie",
        "color": "black",
        "sizes": ["S", "M", "L", "XL"],
    },
    {
        "id": "hoodie-002",
        "name": "Gray Zip-Up Hoodie",
        "description": "Comfortable gray hoodie with full-length zipper",
        "price": 2099,
        "currency": "INR",
        "category": "hoodie",
        "color": "gray",
        "sizes": ["S", "M", "L", "XL"],
    },
    {
        "id": "hoodie-003",
        "name": "Navy Blue Hoodie",
        "description": "Premium navy blue hoodie with soft fleece lining",
        "price": 1999,
        "currency": "INR",
        "category": "hoodie",
        "color": "navy",
        "sizes": ["S", "M", "L", "XL"],
    },
]

# Path to orders file
ORDERS_FILE = Path(__file__).parent / "orders.json"


def list_products(filters: dict[str, Any] | None = None) -> list[dict[str, Any]]:
    """
    List products from the catalog with optional filtering.

    Args:
        filters: Optional dictionary with filter criteria:
            - category: Filter by product category (e.g., "mug", "t-shirt", "hoodie")
            - max_price: Maximum price in INR
            - color: Filter by color
            - min_price: Minimum price in INR

    Returns:
        List of products matching the filter criteria
    """
    if filters is None:
        return PRODUCTS.copy()

    filtered_products = PRODUCTS.copy()

    # Apply category filter
    if "category" in filters and filters["category"]:
        category = filters["category"].lower()
        filtered_products = [
            p for p in filtered_products if p["category"].lower() == category
        ]

    # Apply max_price filter
    if "max_price" in filters and filters["max_price"] is not None:
        max_price = filters["max_price"]
        filtered_products = [p for p in filtered_products if p["price"] <= max_price]

    # Apply min_price filter
    if "min_price" in filters and filters["min_price"] is not None:
        min_price = filters["min_price"]
        filtered_products = [p for p in filtered_products if p["price"] >= min_price]

    # Apply color filter
    if "color" in filters and filters["color"]:
        color = filters["color"].lower()
        filtered_products = [
            p for p in filtered_products if p.get("color", "").lower() == color
        ]

    return filtered_products


def get_product_by_id(product_id: str) -> dict[str, Any] | None:
    """
    Get a product by its ID.

    Args:
        product_id: The product ID to look up

    Returns:
        Product dictionary if found, None otherwise
    """
    for product in PRODUCTS:
        if product["id"] == product_id:
            return product.copy()
    return None


def create_order(line_items: list[dict[str, Any]]) -> dict[str, Any]:
    """
    Create a new order.

    Args:
        line_items: List of items to order, each with:
            - product_id: ID of the product
            - quantity: Number of items (default: 1)
            - size: Optional size for clothing items

    Returns:
        Order dictionary with id, items, total, currency, and created_at

    Raises:
        ValueError: If a product_id is invalid or quantity is invalid
    """
    if not line_items:
        raise ValueError("Order must contain at least one item")

    order_items = []
    total = 0

    for item in line_items:
        product_id = item.get("product_id")
        quantity = item.get("quantity", 1)

        if not product_id:
            raise ValueError("Each line item must have a product_id")

        if quantity < 1:
            raise ValueError("Quantity must be at least 1")

        product = get_product_by_id(product_id)
        if not product:
            raise ValueError(f"Product not found: {product_id}")

        order_item = {
            "product_id": product_id,
            "product_name": product["name"],
            "quantity": quantity,
            "unit_price": product["price"],
            "currency": product["currency"],
            "subtotal": product["price"] * quantity,
        }

        # Add size if provided
        if "size" in item:
            order_item["size"] = item["size"]

        order_items.append(order_item)
        total += order_item["subtotal"]

    # Create order object
    order = {
        "id": str(uuid.uuid4()),
        "items": order_items,
        "total": total,
        "currency": "INR",
        "created_at": datetime.now().isoformat(),
    }

    # Persist order to file
    _save_order(order)

    return order


def get_last_order() -> dict[str, Any] | None:
    """
    Get the most recent order.

    Returns:
        Most recent order dictionary if any orders exist, None otherwise
    """
    orders = _load_orders()
    if not orders:
        return None

    # Return the last order (most recent)
    return orders[-1]


def get_order_by_id(order_id: str) -> dict[str, Any] | None:
    """
    Get an order by its ID.

    Args:
        order_id: The order ID to look up

    Returns:
        Order dictionary if found, None otherwise
    """
    orders = _load_orders()
    for order in orders:
        if order["id"] == order_id:
            return order
    return None


def _load_orders() -> list[dict[str, Any]]:
    """Load orders from the JSON file."""
    if not ORDERS_FILE.exists():
        return []

    try:
        with open(ORDERS_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, IOError):
        return []


def _save_order(order: dict[str, Any]) -> None:
    """Save an order to the JSON file."""
    orders = _load_orders()
    orders.append(order)

    # Ensure parent directory exists
    ORDERS_FILE.parent.mkdir(parents=True, exist_ok=True)

    with open(ORDERS_FILE, "w", encoding="utf-8") as f:
        json.dump(orders, f, indent=2, ensure_ascii=False)
