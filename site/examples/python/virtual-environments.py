import sys

# On your computer, these commands make and use a virtual environment:
#   python -m venv .venv
#   source .venv/bin/activate        (Windows: .venv\Scripts\activate)
#   pip install -r requirements.txt

def in_virtual_environment() -> bool:
    # Inside one, sys.prefix points to the .venv folder
    return sys.prefix != sys.base_prefix

print("Python", sys.version.split()[0])
print("Virtual environment:", in_virtual_environment())
