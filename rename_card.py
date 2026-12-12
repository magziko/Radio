import json, glob, re

OLD_NAME = 'عليه الصلاة والسلام'
NEW_NAME = 'صلى الله عليه وسلم'
OLD_TITLE = 'عليه الصلاة والسلام. من أشهر صيغ الصلاة على النبي ﷺ المختصرة وسهلة التكرار.'
NEW_TITLE = 'صلى الله عليه وسلم. من أشهر صيغ الصلاة على النبي ﷺ المختصرة وسهلة التكرار.'

# 1) stations.js card object only
s = open('stations.js', encoding='utf-8').read()
m = re.search(r'\{[^{}]*arch:"adhkar/alayhi-as-salatu-wa-as-salam"[^{}]*\}', s)
card = m.group(0)
new = card
new = new.replace('station:"عليه الصلاة والسلام..."', 'station:"صلى الله عليه وسلم"')
new = new.replace('stationText:"عليه الصلاة والسلام"', 'stationText:"صلى الله عليه وسلم"')
new = new.replace('ar:"عليه الصلاة والسلام"', 'ar:"صلى الله عليه وسلم"')
new = new.replace('en:"Alayhi as-salatu wa as-salam"', 'en:"Sallallahu alayhi wa sallam"')
new = new.replace(OLD_TITLE, NEW_TITLE)
assert new != card, 'stations.js card unchanged'
s = s[:m.start()] + new + s[m.end():]
open('stations.js', 'w', encoding='utf-8').write(s)
print('stations.js: old name still inside card?', OLD_NAME in new)
print('new card:', new[:300])

# 2) lang files: rename the ui key that holds the long title
n = 0
for f in glob.glob('lang/*.json'):
    d = json.load(open(f, encoding='utf-8'))
    ui = d.get('ui')
    if isinstance(ui, dict) and OLD_TITLE in ui:
        d['ui'] = {(NEW_TITLE if k == OLD_TITLE else k): v for k, v in ui.items()}
        json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False)
        n += 1
print('lang files updated:', n)

# 3) archives/manifest.json key
p = 'archives/manifest.json'
t = open(p, encoding='utf-8').read()
old_key = '"adhkar:' + OLD_NAME + '..."'
new_key = '"adhkar:' + NEW_NAME + '"'
print('manifest old key present:', old_key in t)
t = t.replace(old_key, new_key)
open(p, 'w', encoding='utf-8').write(t)

# 4) report any remaining old-name occurrences
import subprocess
r = subprocess.run(['grep', '-rl', OLD_NAME, '--include=*.js', '--include=*.json', '--include=*.html', '.'], capture_output=True, text=True)
print('files still containing old name:', r.stdout.strip().split('\n') if r.stdout.strip() else 'none')
