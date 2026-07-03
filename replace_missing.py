import os

replacements = {
    'https://images.unsplash.com/photo-1544025162-811114215b22?q=80&w=1200&auto=format&fit=crop': '/images/restaurant-dish.jpg',
    'https://images.unsplash.com/photo-1583847268964-b28e5f8f53a4?q=80&w=1000&auto=format&fit=crop': '/images/promo-romantic.jpg',
    'https://images.unsplash.com/photo-1542314831-c6a4d14faaf2?q=80&w=2070&auto=format&fit=crop': '/images/hero-hotel.jpg',
    'https://images.unsplash.com/photo-1585320806297-9794b3e4ce88?q=80&w=1000&auto=format&fit=crop': '/images/amenity1.jpg',
    'https://images.unsplash.com/photo-1510312305653-8ed496efae77?q=80&w=1000&auto=format&fit=crop': '/images/amenity2.jpg'
}

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith(('.tsx', '.ts')):
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()
            
            new_content = content
            for old, new in replacements.items():
                new_content = new_content.replace(old, new)
                
            if new_content != content:
                with open(filepath, 'w') as f:
                    f.write(new_content)
                print(f"Updated {filepath}")
