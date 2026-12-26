from functools import wraps

def announce(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        print(f"{function.__name__} starts")
        result = function(*args, **kwargs)
        print(f"{function.__name__} ends")
        return result
    return wrapper

@announce
def add_expense(amount):
    print("Saving", amount)
    return amount

add_expense(250)
print(add_expense.__name__)
