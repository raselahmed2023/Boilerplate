import asyncio
from time import perf_counter

async def ask_courier(name, seconds, charge):
    await asyncio.sleep(seconds)  # Stands in for a request over the internet
    print(f"  {name} answers: ৳{charge}")
    return charge

# One after the other: the waiting times add up
started = perf_counter()
await ask_courier("Padma", 0.6, 70)
await ask_courier("Meghna", 0.3, 60)
print(f"One after the other: {perf_counter() - started:.1f} seconds")

# All at once: only the longest wait counts
started = perf_counter()
async with asyncio.TaskGroup() as group:
    padma = group.create_task(ask_courier("Padma", 0.6, 70))
    meghna = group.create_task(ask_courier("Meghna", 0.3, 60))
print(f"All at once: {perf_counter() - started:.1f} seconds")
print("The cheapest charge:", min(padma.result(), meghna.result()))

# gather can also hand back errors next to the results
async def closed_courier():
    raise ConnectionError("The courier is closed today")

print(await asyncio.gather(ask_courier("Jamuna", 0.1, 85), closed_courier(), return_exceptions=True))

# `await` outside a function works only in this editor. In a file of your own,
# put this code into `async def main():` and start it with asyncio.run(main())
