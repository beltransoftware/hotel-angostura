import os
import re
import urllib.request

src_dir = 'src'
public_img_dir = 'public/images'
os.makedirs(public_img_dir, exist_ok=True)

url_pattern = re.compile(r'(https://images\.unsplash\.com/(photo-[a-zA-Z0-9\-]+)[^\s"\']*)')

for root, dirs, files in os.walk(src_dir):
    for file in files:
        if file.endswith(('.tsx', '.ts', '.css')):
            filepath = os.path.join(root, file)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            matches = url_pattern.findall(content)
            if matches:
                print(f"Processing {filepath}...")
                new_content = content
                for full_url, photo_id in matches:
                    filename = f"{photo_id}.jpg"
                    local_path = os.path.join(public_img_dir, filename)
                    
                    if not os.path.exists(local_path):
                        print(f"  Downloading {photo_id}...")
                        try:
                            # Add a user-agent to avoid 403 Forbidden
                            req = urllib.request.Request(full_url, headers={'User-Agent': 'Mozilla/5.0'})
                            with urllib.request.urlopen(req) as response, open(local_path, 'wb') as out_file:
                                out_file.write(response.read())
                        except Exception as e:
                            print(f"  Failed to download {full_url}: {e}")
                            continue
                    
                    # Replace in content
                    new_content = new_content.replace(full_url, f"/images/{filename}")
                
                if content != new_content:
                    with open(filepath, 'w', encoding='utf-8') as f:
                        f.write(new_content)
                    print(f"  Updated {filepath}")

print("Done!")
