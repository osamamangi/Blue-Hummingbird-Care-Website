import pathlib

root = pathlib.Path(r"F:\Blue_Hummingbird_Care_Website")
phone_html = '<a class="header-phone" href="tel:+16729747065">1 672 974 7065</a>'
replacements = [
    ('<p class="header-phone">Phone coming soon</p>', phone_html),
    ("<li>Phone coming soon</li>", '<li><a href="tel:+16729747065">1 672 974 7065</a></li>'),
    ("<li>Greater Victoria, British Columbia</li>", "<li>202 - 1007 FORT STREET, VICTORIA BC V8V 3K5, CANADA</li>"),
    ("Phone coming soon.", "1 672 974 7065."),
    (">Call us<", ">Call 1 672 974 7065<"),
    ("<p>Phone coming soon</p>", '<p><a href="tel:+16729747065">1 672 974 7065</a></p>'),
]
for path in root.rglob("*.html"):
    if "docs" in path.parts:
        continue
    text = path.read_text(encoding="utf-8")
    orig = text
    for old, new in replacements:
        text = text.replace(old, new)
    if text != orig:
        path.write_text(text, encoding="utf-8")
        print(path.relative_to(root))
