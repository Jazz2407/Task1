def calculate_cart_total(cart_items, discount_code):
    subtotal = 0

    for item in cart_items:
        item_cost = item['price'] * item['quantity']
        subtotal = subtotal + item_cost
    if discount_code == "STARTUP20":
        total_after_discount = subtotal * 0.8 
    else:
        total_after_discount = subtotal
    if total_after_discount > 0 and total_after_discount < 50:
         shipping = 10
    else:
         shipping = 0
    return round(total_after_discount + shipping, 2) 