import numpy as np

districts = np.array(["Dhaka", "Sylhet", "Khulna"])
rain = np.array([  # Four days, three districts
    [0, 12, 5],
    [3, 30, 0],
    [0, 45, 8],
    [1, 9, 0],
])

print("Everything:", rain.sum())
print("axis=0, one total for each district:", rain.sum(axis=0))
print("axis=1, one total for each day:     ", rain.sum(axis=1))

# keepdims keeps the axis with the length 1
column = rain.sum(axis=1, keepdims=True)
print("\nWith keepdims, the shape is", column.shape)
print("Share of each district on each day, in percent:")
print((rain / column * 100).round())

# argmax gives a position, and the position gives a name
print("\nWettest district:", districts[rain.sum(axis=0).argmax()])
print("Average:", rain.mean(axis=0), " Median:", np.median(rain, axis=0))
print("Spread: ", rain.std(axis=0).round(1))

print("\nSylhet since the first day:", np.cumsum(rain[:, 1]))
print("A day with more than 40 mm?", (rain > 40).any(axis=0))
