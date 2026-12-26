import numpy as np

# The same seed gives the same numbers
print("Seed 7:      ", np.random.default_rng(7).integers(1, 7, size=8))
print("Seed 7 again:", np.random.default_rng(7).integers(1, 7, size=8))
print("Seed 8:      ", np.random.default_rng(8).integers(1, 7, size=8))

# One generator for the whole program: it goes on and doesn't start again
rng = np.random.default_rng(2025)
print("\nFirst call: ", rng.random(3).round(2))
print("Second call:", rng.random(3).round(2))

# A draw among customers: nobody can win twice
customers = np.array(["Rahima", "Karim", "Nusrat", "Tanvir", "Mitu"])
print("\nWinners: ", rng.choice(customers, size=2, replace=False))
print("Shuffled:", rng.permutation(customers))

# Many random numbers come close to what you expect
warm = rng.normal(26, 4, size=100_000)
print(f"\nAverage {warm.mean():.2f}, spread {warm.std():.2f}")
print(f"Between 22 and 30: {np.mean((warm > 22) & (warm < 30)):.0%}")

# Chance as a calculation: rain on 40% of the days
is_wet = rng.random(100_000) < 0.4
print(f"Wet days: {is_wet.mean():.1%}")
