import numpy as np

districts = np.array(["Dhaka", "Sylhet", "Khulna", "Rangpur", "Rajshahi"])
rain = np.array([18.0, 95.5, 0.0, 52.0, 3.5])

mask = rain > 50
print("Mask:     ", mask)
print("Values:   ", rain[mask])
print("Districts:", districts[mask])
print("How many: ", np.count_nonzero(mask))

# Two conditions need & and brackets
print("\nFrom 1 to 50:", districts[(rain >= 1) & (rain <= 50)])
print("Not dry:     ", districts[~(rain == 0)])
try:
    rain > 1 and rain < 50
except ValueError as error:
    print("With and:    ", error)

# where chooses for every position
print("\nWords:  ", np.where(rain > 50, "heavy", "normal"))
print("Limited:", np.where(rain > 50, 50, rain))

# A mask on the left side changes the array itself
rain[rain > 50] = 50
print("Changed:", rain)

# One value for each row picks whole rows
month = np.array([6, 7, 6, 8])
table = np.arange(8).reshape(4, 2)
print("\nRows of June:")
print(table[month == 6])
