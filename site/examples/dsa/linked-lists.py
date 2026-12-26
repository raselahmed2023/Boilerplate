class Stop:
    def __init__(self, name, next=None):
        self.name = name
        self.next = next

def show(stop):
    names = []
    while stop is not None:
        names.append(stop.name)
        stop = stop.next
    print(" -> ".join([*names, "None"]))

route = Stop("Shop", Stop("Banani", Stop("Badda")))
show(route)

# Add a stop after Banani: only one pointer changes
banani = route.next
banani.next = Stop("Gulshan", banani.next)
show(route)

def reverse(stop):
    before = None
    while stop is not None:
        following = stop.next  # Save the rest before the pointer turns around
        stop.next = before
        before, stop = stop, following
    return before

back = reverse(route)
show(back)

# The fast pointer takes two steps. In a loop, it meets the slow one.
def has_loop(first):
    slow = fast = first
    while fast is not None and fast.next is not None:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False

print("Loop?", has_loop(back))
route.next = back  # The old first stop now leads to the start again
print("Loop?", has_loop(back))
