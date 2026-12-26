from pathlib import Path

# Write a second file, as you would do in your editor
Path("prices.py").write_text(
    "CURRENCY = '৳'\n"
    "def format_price(amount):\n"
    "    return f'{CURRENCY}{amount:,}'\n",
    encoding="utf-8",
)

# Every .py file is a module, so you can import from it
import prices
from prices import format_price

print(format_price(2400))
print(prices.CURRENCY)
print(prices.__name__)
