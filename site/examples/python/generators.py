def read_rows(count):
    for number in range(1, count + 1):
        print("  reading row", number)
        yield number

rows = read_rows(1_000_000)

# Only as much as needed is read
print(next(rows))
print(next(rows))

# A generator can be read only once
squares = (number * number for number in [1, 2, 3])
print(list(squares))
print(list(squares))
