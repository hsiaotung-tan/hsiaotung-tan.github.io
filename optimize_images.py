from pathlib import Path
from PIL import Image, ImageOps

# Optimize profile photo
src = Path("images/MyPic.jpg")

if src.exists():
    with Image.open(src) as img:
        img = ImageOps.exif_transpose(img)
        img.thumbnail((600, 800))

        output = src.with_suffix(".webp")

        img.convert("RGB").save(
            output,
            "WEBP",
            quality=82,
            method=6,
        )

        print(
            f"{src.name}: "
            f"{src.stat().st_size / 1024:.2f} KB -> "
            f"{output.stat().st_size / 1024:.2f} KB"
        )

        print(f"Image dimensions: {img.width} x {img.height}")

# Generate website icons
src = Path("images/logo.png")

if src.exists():
    with Image.open(src) as img:
        img = img.convert("RGBA")

        for size in (32, 180):
            icon = ImageOps.contain(img, (size, size))

            canvas = Image.new("RGBA", (size, size))

            canvas.paste(
                icon,
                (
                    (size - icon.width) // 2,
                    (size - icon.height) // 2,
                ),
            )

            output = src.parent / f"logo-{size}.png"

            canvas.save(output, optimize=True)

            print(
                f"{output.name}: "
                f"{output.stat().st_size / 1024:.2f} KB"
            )