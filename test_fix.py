import re

with open('index.html', 'r', encoding='utf-8') as f:
    orig_content = f.read()

content = orig_content
chunks = content.split('<div class="calendar-card flip-card">')

new_chunks = [chunks[0]]

for i in range(1, len(chunks)):
    chunk = chunks[i]
    if '<div class="calendar-inner">' in chunk:
        img_match = re.search(r'(<img[^>]+alt="Love"[^>]*>)', chunk)
        frame_match = re.search(r'(<div class="card-picture-frame".*?</span>\s*</div>)', chunk, re.DOTALL)
        
        if img_match and frame_match:
            img_tag = img_match.group(1)
            frame_tag = frame_match.group(1)
            print("Found both in chunk", i)
            chunk = chunk.replace(img_tag, '%%PLACEHOLDER_FRAME%%')
            chunk = chunk.replace(frame_tag, '%%PLACEHOLDER_IMG%%')
            chunk = chunk.replace('%%PLACEHOLDER_FRAME%%', frame_tag)
            chunk = chunk.replace('%%PLACEHOLDER_IMG%%', img_tag)
        else:
            print("Missing something in chunk", i)
            # print("IMG:", img_match is not None)
            # print("FRAME:", frame_match is not None)
            
    new_chunks.append(chunk)

new_content = '<div class="calendar-card flip-card">'.join(new_chunks)
if new_content != orig_content:
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Updated file")
else:
    print("No changes relative to original")
