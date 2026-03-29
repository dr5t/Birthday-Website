import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Make sure we didn't already replace it
# Count how many replacements we can make
pattern = re.compile(
    r'(<div class="calendar-front">\s*)'
    r'(<img src="[^"]+" alt="Love"[^>]*>\s*)'
    r'(<div class="calendar-date">[^<]+</div>\s*'
    r'<div class="calendar-event">[^<]+</div>\s*'
    r'</div>\s*'
    r'<div class="calendar-back">\s*)'
    r'(<div class="card-picture-frame".*?</span>\s*</div>\s*)'
    r'(<p class="calendar-typewriter".*?</p>\s*'
    r'</div>)', re.DOTALL
)

def replacer(match):
    front_start = match.group(1)
    gif_img = match.group(2)
    front_end_back_start = match.group(3)
    picture_frame = match.group(4)
    back_end = match.group(5)
    
    # We swap gif_img and picture_frame
    res = (
        front_start +
        picture_frame +
        front_end_back_start +
        gif_img +
        back_end
    )
    return res

new_content, count = pattern.subn(replacer, content)

print(f"Replaced {count} instances.")

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(new_content)
