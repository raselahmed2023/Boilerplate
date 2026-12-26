import tempfile
from pathlib import Path

import numpy as np

folder = Path(tempfile.mkdtemp())  # A folder that exists only in this run
rain = np.random.default_rng(3).gamma(1.2, 9, size=(1000, 6))
names = np.array(["Dhaka", "Sylhet"])

np.save(folder / "rain.npy", rain)
np.savez_compressed(folder / "all.npz", rain=rain, names=names)
np.savetxt(folder / "rain.csv", rain, delimiter=",", fmt="%.1f")
for path in sorted(folder.iterdir()):
    print(f"{path.name:<10}{path.stat().st_size:>8,} bytes")

# .npy keeps every digit, the text file was rounded
from_text = np.loadtxt(folder / "rain.csv", delimiter=",")
print("\nExact in .npy:", np.array_equal(np.load(folder / "rain.npy"), rain))
print("Exact in .csv:", np.array_equal(from_text, rain))

with np.load(folder / "all.npz") as archive:
    print("In the archive:", archive.files, archive["names"])

# Open the file without loading it, and add up 250 rows at a time
opened = np.load(folder / "rain.npy", mmap_mode="r")
print("\nType:", type(opened).__name__, opened.shape)
total = sum(opened[start:start + 250].sum() for start in range(0, len(opened), 250))
print("The same total:", np.isclose(total, rain.sum()))
try:
    opened[0, 0] = 0
except ValueError as error:
    print("Read only:", error)
