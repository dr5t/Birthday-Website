import re
text = """<div class="calendar-inner">
<div class="calendar-front">
    <img src="test.gif" alt="Love">
    <div class="calendar-date">March 3, 2026</div>
</div>
<div class="calendar-back">
    <div class="card-picture-frame">...</span></div>
</div>
</div>"""

img_match = re.search(r'(<img[^>]+alt="Love"[^>]*>)', text)
frame_match = re.search(r'(<div class="card-picture-frame".*?</span>\s*</div>)', text, re.DOTALL)

if img_match and frame_match:
    img_tag = img_match.group(1)
    frame_tag = frame_match.group(1)
    print("img:", img_tag)
    print("frame:", frame_tag)
    text = text.replace(img_tag, '%%PLACEHOLDER_FRAME%%')
    text = text.replace(frame_tag, '%%PLACEHOLDER_IMG%%')
    text = text.replace('%%PLACEHOLDER_FRAME%%', frame_tag)
    text = text.replace('%%PLACEHOLDER_IMG%%', img_tag)
    print("NEW TEXT:")
    print(text)
