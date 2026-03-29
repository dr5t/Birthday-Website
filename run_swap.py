import re

with open('index.html', 'r', encoding='utf-8') as f:
    text = f.read()

chunks = text.split('<div class="calendar-card flip-card">')
new_chunks = [chunks[0]]

for i, chunk in enumerate(chunks[1:]):
    if '<div class="calendar-inner">' in chunk:
        img_match = re.search(r'(<img[^>]+alt="Love"[^>]*>)', chunk)
        frame_match = re.search(r'(<div\s+class="card-picture-frame".*?</span>\s*</div>)', chunk, re.DOTALL)
        if img_match and frame_match:
            chunk = chunk.replace(img_match.group(1), '@@@IMG@@@')
            chunk = chunk.replace(frame_match.group(1), '@@@FRAME@@@')
            
            chunk = chunk.replace('@@@IMG@@@', frame_match.group(1))
            chunk = chunk.replace('@@@FRAME@@@', img_match.group(1))
            print(f"Swapped in card {i+1}")
        else:
            print(f"Failed in card {i+1}")
    new_chunks.append(chunk)

new_text = '<div class="calendar-card flip-card">'.join(new_chunks)

if new_text != text:
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(new_text)
    print("Updates written successfully!")
else:
    print("No changes made!")
