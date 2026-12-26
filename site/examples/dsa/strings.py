from collections import Counter

def is_palindrome(text):
    left, right = 0, len(text) - 1
    while left < right:
        if text[left] != text[right]:
            return False
        left += 1
        right -= 1
    return True

def compress(code):
    parts, start = [], 0
    for index in range(1, len(code) + 1):
        if index == len(code) or code[index] != code[start]:
            parts.append(f"{code[start]}{index - start}")
            start = index
    return "".join(parts)

def tidy(text):
    return " ".join(text.casefold().split())

print("level:", is_palindrome("level"), "| lamp:", is_palindrome("lamp"))
print("listen and silent:", Counter("listen") == Counter("silent"))
print(compress("DDDDRRP"))

print("Mirpur " == "mirpur", "but after tidying:", tidy("Mirpur ") == tidy("mirpur"))

# A string can't change, so you build a new one
area = "mirpur"
try:
    area[0] = "M"
except TypeError as error:
    print("TypeError:", error)
print("M" + area[1:])

# Characters are numbers inside, and a vowel sign counts too
print(ord("a"), chr(98), [chr(ord(letter) + 1) for letter in "abc"])
print(len("মিরপুর"), list("মির"))
