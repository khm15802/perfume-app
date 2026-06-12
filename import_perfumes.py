import openpyxl
import os
import json
import urllib.request
import urllib.parse

# .env.local 읽기
env = {}
with open('.env.local', 'r', encoding='utf-8') as f:
    for line in f:
        line = line.strip()
        if '=' in line and not line.startswith('#'):
            k, v = line.split('=', 1)
            env[k.strip()] = v.strip()

SUPABASE_URL = env['NEXT_PUBLIC_SUPABASE_URL']
SUPABASE_KEY = env['SUPABASE_SECRET_KEY']

HEADERS = {
    'apikey': SUPABASE_KEY,
    'Authorization': f'Bearer {SUPABASE_KEY}',
    'Content-Type': 'application/json',
    'Prefer': 'return=minimal'
}

DATASET_PATH = r'C:\Users\USER\.cache\kagglehub\datasets\wilsonanthony\fragrantica-perfumes\versions\4'

def supabase_post(endpoint, data):
    url = f"{SUPABASE_URL}/rest/v1/{endpoint}"
    body = json.dumps(data).encode('utf-8')
    req = urllib.request.Request(url, data=body, headers=HEADERS, method='POST')
    try:
        with urllib.request.urlopen(req) as r:
            return r.status
    except urllib.error.HTTPError as e:
        return e.code

def supabase_get(endpoint, params=''):
    url = f"{SUPABASE_URL}/rest/v1/{endpoint}?{params}"
    req = urllib.request.Request(url, headers={**HEADERS, 'Prefer': 'return=representation'})
    with urllib.request.urlopen(req) as r:
        return json.loads(r.read().decode('utf-8'))

def upsert(endpoint, data, on_conflict):
    url = f"{SUPABASE_URL}/rest/v1/{endpoint}"
    body = json.dumps(data).encode('utf-8')
    h = {**HEADERS, 'Prefer': f'resolution=ignore-duplicates,return=representation'}
    req = urllib.request.Request(url, data=body, headers=h, method='POST')
    req.add_header('X-Upsert', on_conflict)
    try:
        with urllib.request.urlopen(req) as r:
            return json.loads(r.read().decode('utf-8'))
    except urllib.error.HTTPError as e:
        body = e.read().decode()
        return []

# 1. 기존 향조계열 로드
print("향조계열 로드 중...")
families = {f['name']: f['id'] for f in supabase_get('fragrance_families', 'select=id,name')}
print(f"  {len(families)}개 향조계열 로드됨")

# 2. 기존 브랜드 로드
print("브랜드 로드 중...")
brands_data = supabase_get('brands', 'select=id,name')
brand_map = {b['name']: b['id'] for b in brands_data}

# 3. 기존 향료 로드
print("향료 로드 중...")
notes_data = supabase_get('notes', 'select=id,name')
note_map = {n['name'].lower(): n['id'] for n in notes_data}

# 4. 엑셀 파일 읽기
all_rows = []
files = sorted([f for f in os.listdir(DATASET_PATH) if f.endswith('.xlsx')])
print(f"\n{len(files)}개 파일 읽는 중...")

for fname in files:
    fpath = os.path.join(DATASET_PATH, fname)
    wb = openpyxl.load_workbook(fpath, read_only=True, data_only=True)
    ws = wb.active
    headers = [c.value for c in next(ws.iter_rows(max_row=1))]
    for row in ws.iter_rows(min_row=2, values_only=True):
        d = dict(zip(headers, row))
        if d.get('perfume_name') and d.get('dizajner'):
            all_rows.append(d)
    wb.close()
    print(f"  {fname}: {ws.max_row-1}행")

print(f"\n총 {len(all_rows)}개 향수 데이터 수집")

# 5. 브랜드 추출 및 삽입
new_brands = set(r['dizajner'] for r in all_rows if r['dizajner'] not in brand_map)
print(f"\n신규 브랜드 {len(new_brands)}개 삽입 중...")
for brand in sorted(new_brands):
    result = upsert('brands', {'name': brand}, 'name')
    if result:
        brand_map[brand] = result[0]['id']

# brand_map 재로드
brands_data = supabase_get('brands', 'select=id,name&limit=1000')
brand_map = {b['name']: b['id'] for b in brands_data}

# 6. 향료 추출 및 삽입
def parse_notes(val):
    if not val:
        return []
    return [n.strip() for n in str(val).split(',') if n.strip()]

new_notes = set()
for r in all_rows:
    for nt in ['notes.top', 'notes.middle', 'notes.base']:
        for n in parse_notes(r.get(nt)):
            if n.lower() not in note_map:
                new_notes.add(n)

print(f"\n신규 향료 {len(new_notes)}개 삽입 중...")
default_family_id = families.get('Floral')
batch = [{'name': n, 'name_ko': n, 'family_id': default_family_id} for n in new_notes]

for i in range(0, len(batch), 100):
    result = upsert('notes', batch[i:i+100], 'name')
    for item in (result or []):
        note_map[item['name'].lower()] = item['id']

# note_map 재로드
notes_data = supabase_get('notes', 'select=id,name&limit=5000')
note_map = {n['name'].lower(): n['id'] for n in notes_data}

# 7. 향수 삽입
print(f"\n향수 데이터 삽입 중...")

def get_gender(row):
    m = row.get('votes.male') or 0
    f = row.get('votes.female') or 0
    u = row.get('votes.unisex') or 0
    if m > f and m > u: return 'male'
    if f > m and f > u: return 'female'
    return 'unisex'

def get_longevity(row):
    scores = {
        'longevity.very_weak': 1, 'longevity.weak': 2,
        'longevity.moderate': 3, 'longevity.long_lasting': 4, 'longevity.eternal': 5
    }
    best, best_val = 3, 0
    for k, v in scores.items():
        cnt = row.get(k) or 0
        if cnt > best_val:
            best_val, best = cnt, v
    return best

def get_sillage(row):
    scores = {
        'sillage.intimate': 1, 'sillage.moderate': 2,
        'sillage.strong': 3, 'sillage.enormous': 4
    }
    best, best_val = 2, 0
    for k, v in scores.items():
        cnt = row.get(k) or 0
        if cnt > best_val:
            best_val, best = cnt, v
    return best

inserted = 0
skipped = 0
perfume_notes_batch = []

for i, row in enumerate(all_rows):
    brand_name = row.get('dizajner', '')
    brand_id = brand_map.get(brand_name)
    if not brand_id:
        skipped += 1
        continue

    perfume_data = {
        'brand_id': brand_id,
        'name': str(row['perfume_name'])[:200],
        'family_id': families.get('Floral'),
        'bottle_image_url': row.get('thumbnail'),
        'bottle_shape': 'slim',
        'gender': get_gender(row),
        'longevity': get_longevity(row),
        'sillage': get_sillage(row),
        'launch_year': int(row['godina']) if row.get('godina') and str(row.get('godina','0')).isdigit() else None,
    }

    result = upsert('perfumes', perfume_data, 'name,brand_id')
    if result and result[0].get('id'):
        perfume_id = result[0]['id']
        inserted += 1
        for note_type, key in [('top','notes.top'),('middle','notes.middle'),('base','notes.base')]:
            for note_name in parse_notes(row.get(key)):
                note_id = note_map.get(note_name.lower())
                if note_id:
                    perfume_notes_batch.append({
                        'perfume_id': perfume_id,
                        'note_id': note_id,
                        'note_type': note_type
                    })
    else:
        skipped += 1

    if (i+1) % 100 == 0:
        print(f"  진행: {i+1}/{len(all_rows)} (삽입:{inserted}, 스킵:{skipped})")

# 8. 향수 향료 연결 삽입
print(f"\n향료 연결 {len(perfume_notes_batch)}개 삽입 중...")
for i in range(0, len(perfume_notes_batch), 200):
    upsert('perfume_notes', perfume_notes_batch[i:i+200], 'perfume_id,note_id,note_type')
    if (i+1) % 1000 == 0:
        print(f"  {i+1}/{len(perfume_notes_batch)}")

print(f"\n완료! 향수 {inserted}개 삽입, {skipped}개 스킵")
