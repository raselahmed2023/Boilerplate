import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s", force=True)
log = logging.getLogger("shop")

log.debug("Hidden, because the level is INFO")
log.info("The shop opens")
log.warning("Only %d lamps left", 2)
log.error("The file could not be saved")

# print is for the person who uses the program
print("Thank you for your purchase")

# Try it: change logging.INFO to logging.DEBUG
