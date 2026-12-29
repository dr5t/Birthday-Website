from bs4 import BeautifulSoup

with open('index.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f, 'html.parser')

images = [
    "assets/memory-1.jpg",
    "assets/memory-2.jpg",
    "assets/memory-3.jpg",
    "assets/memory-4.jpg",
    "assets/memory-5.jpg",
    "assets/memory-6.jpg",
    "assets/memory-7.jpg",
    "assets/memory-8.jpg",
    "assets/memory-9.jpg"
]

fronts = soup.find_all('div', class_='calendar-front')
for i, front in enumerate(fronts):
    if i >= len(images):
        break
    
    date_div = front.find('div', class_='calendar-date')
    event_div = front.find('div', class_='calendar-event')
    
    date_str = date_div.text if date_div else f"Date {i}"
    event_str = event_div.text if event_div else "Click to reveal ✨"
    
    # Clear the old content
    front.clear()
    
    # Set the style on the calendar-front
    front['style'] = "padding: 0; position: relative; overflow: hidden; border: none; flex-direction: column; justify-content: flex-end;"
    
    # Create img
    img = soup.new_tag('img', src=images[i], alt="Memory")
    img['style'] = "position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; border-radius: 12px;"
    front.append(img)
    
    # Create overlay div
    overlay = soup.new_tag('div')
    overlay['style'] = "position: relative; z-index: 1; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; width: 100%; height: 100%; padding: 15px; box-sizing: border-box; background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%);"
    
    # Append date
    d = soup.new_tag('div', attrs={'class': 'calendar-date'})
    d['style'] = "color: white; text-shadow: 1px 1px 4px rgba(0,0,0,0.8); margin-bottom: 5px; background: none; box-shadow: none;"
    d.string = date_str
    overlay.append(d)
    
    # Append event
    e = soup.new_tag('div', attrs={'class': 'calendar-event'})
    e['style'] = "color: rgba(255,255,255,0.9); font-size: 0.8rem; text-shadow: 1px 1px 3px rgba(0,0,0,0.8);"
    e.string = event_str
    overlay.append(e)
    
    front.append(overlay)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(str(soup))

print(f"Updated {len(fronts)} calendar-front divs")
