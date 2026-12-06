from fontTools.ttLib import TTFont

letters = "ӘәҒғҚқҢңӨөҮүҰұҺһІі"
files = ["Forum-Regular", "Alegreya-Regular", "Alegreya-Bold", "Alegreya-Italic"]

for name in files:
    cmap = TTFont(f"assets/fonts/{name}.ttf").getBestCmap()
    missing = [ch for ch in letters if ord(ch) not in cmap]
    print(name, "missing:", "".join(missing) if missing else "none")