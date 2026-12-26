import pandas as pd

orders = pd.DataFrame({
    "order_id": ["W-1", "W-2", "P-3"],
    "product_code": ["RUG-01", "MUG-01", "TOY-99"],
    "quantity": [1, 6, 2],
})
products = pd.DataFrame({
    "code": ["RUG-01", "MUG-01", "BAG-01"],
    "name": ["Floor rug", "Clay mug", "Jute bag"],
    "price": [2400, 220, 850],
})
keys = {"left_on": "product_code", "right_on": "code"}

print("inner: only what is in both tables")
print(orders.merge(products, how="inner", **keys)[["order_id", "name", "price"]])

print("\nleft: every order, with gaps")
print(orders.merge(products, how="left", **keys)[["order_id", "name", "price"]])

print("\nouter: everything, and where it came from")
everything = orders.merge(products, how="outer", indicator=True, **keys)
print(everything[["order_id", "name", "_merge"]])

print("\nleft_anti: products that nobody ordered")
unsold = products.merge(orders, how="left_anti", left_on="code", right_on="product_code")
print(unsold["name"].tolist())

# A product that is listed twice doubles its orders
twice = pd.concat([products, products.head(1)], ignore_index=True)
print("\nOrders before:", len(orders), "and after:", len(orders.merge(twice, how="left", **keys)))
try:
    orders.merge(twice, how="left", validate="many_to_one", **keys)
except pd.errors.MergeError as error:
    print("validate:", str(error).splitlines()[0])
