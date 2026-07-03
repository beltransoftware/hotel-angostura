import os
import hashlib
import urllib.request
import time

def get_hash(filepath):
    hasher = hashlib.md5()
    with open(filepath, 'rb') as f:
        buf = f.read()
        hasher.update(buf)
    return hasher.hexdigest()

def download_new_image(filepath, seed):
    # Using loremflickr to get unique images related to hotel/resort/food
    # We append a random seed to avoid cache
    if 'restaurant' in filepath:
        url = f"https://loremflickr.com/800/600/restaurant,food?random={seed}"
    else:
        url = f"https://loremflickr.com/800/600/hotel,resort,room?random={seed}"
        
    print(f"Downloading new unique image for {filepath}...")
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req) as response, open(filepath, 'wb') as out_file:
            out_file.write(response.read())
    except Exception as e:
        print(f"Failed to download for {filepath}: {e}")

if __name__ == "__main__":
    seen_hashes = {}
    seed = 100
    
    img_dirs = ['public/images/hotel', 'public/images/restaurant']
    for d in img_dirs:
        if not os.path.exists(d):
            continue
        for filename in sorted(os.listdir(d)):
            filepath = os.path.join(d, filename)
            if not os.path.isfile(filepath):
                continue
            
            file_hash = get_hash(filepath)
            if file_hash in seen_hashes:
                print(f"Duplicate found: {filepath} is identical to {seen_hashes[file_hash]}")
                download_new_image(filepath, seed)
                seed += 1
                # Update hash
                new_hash = get_hash(filepath)
                seen_hashes[new_hash] = filepath
            else:
                seen_hashes[file_hash] = filepath
                
    print("All duplicates fixed!")
