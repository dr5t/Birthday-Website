import re

with open('index.html', 'r', encoding='utf-8') as f:
    text = f.read()

images = [
    "assets/bhumi-p1.jpeg",
    "assets/bhumip2.jpeg",
    "assets/bhumip3.jpeg",
    "assets/bhuimip4.jpeg",
    "assets/bhumip5.jpeg",
    "assets/bhumip6.jpeg",
    "assets/bhumi7.jpeg",
    "assets/bhumi8.jpeg",
    "assets/bhumiii.jpeg"
]

pattern = re.compile(
    r'<div class="calendar-front">.*?<div class="calendar-date">([^<]+)</div>\s*<div class="calendar-event">([^<]+)</div>\s*</div>',
    re.DOTALL
)

matches = list(pattern.finditer(text))
print(f"Found {len(matches)} matches.")

new_text = text
offset = 0

for i, m in enumerate(matches):
    if i >= len(images):
        break
    
    date_str = m.group(1).strip()
    event_str = m.group(2).strip()
    img_src = images[i]
    
    replacement = f"""<div class="calendar-front" style="padding: 0; position: relative; overflow: hidden; border: none; flex-direction: column; justify-content: flex-end;">
                                    <img src="{img_src}" alt="Memory" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; border-radius: 12px;">
                                    <div style="position: relative; z-index: 1; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; width: 100%; height: 100%; padding: 15px; box-sizing: border-box; background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%);">
                                        <div class="calendar-date" style="color: white; text-shadow: 1px 1px 4px rgba(0,0,0,0.8); margin-bottom: 5px; background: none; box-shadow: none;">{date_str}</div>
                                        <div class="calendar-event" style="color: rgba(255,255,255,0.9); font-size: 0.8rem; text-shadow: 1px 1px 3px rgba(0,0,0,0.8);">{event_str}</div>
                                    </div>
                                </div>"""
    
    start, end = m.span()
    start += offset
    end += offset
    new_text = new_text[:start] + replacement + new_text[end:]
    offset += len(replacement) - (end - start)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(new_text)

print("Updated index.html")
