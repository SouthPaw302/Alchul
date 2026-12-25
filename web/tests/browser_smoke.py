"""Local Chromium integration proof; use after full export, no external network."""
import functools, json, pathlib, threading, tempfile, http.server, os
from playwright.sync_api import sync_playwright, expect
root=pathlib.Path(__file__).resolve().parents[1]
dist=root/'dist'
assert (dist/'world/index.wasm').stat().st_size>0
class Server(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cross-Origin-Opener-Policy','same-origin')
        self.send_header('Cross-Origin-Embedder-Policy','require-corp')
        self.send_header('X-Content-Type-Options','nosniff')
        super().end_headers()
    def log_message(self,*args): pass
with tempfile.TemporaryDirectory() as d:
    pathlib.Path(d,'Alchul').symlink_to(dist,target_is_directory=True)
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Server,directory=d))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/Alchul/'
    checks=[]; errors=[]; failed=[]; external=[]
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_BIN"),headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        context=browser.new_context(viewport={'width':1440,'height':900},accept_downloads=True)
        page=context.new_page();page.on('pageerror',lambda error:errors.append(str(error)))
        page.on('response',lambda res: failed.append((res.status,res.url)) if res.status>=400 else None)
        page.on('request',lambda req:external.append(req.url) if not req.url.startswith(('http://127.0.0.1:','data:','blob:')) else None)
        page.goto(url,wait_until='networkidle')
        expect(page.get_by_text('Chronicle Reading Chamber')).to_be_visible()
        checks.append('portal opens at subpath, chronicle reader first')
        for f in sorted((root.parent/'WRITING').glob('CHRONICLE_0[1-7]*.md')):
            title=f.read_text().splitlines()[0][2:]
            page.get_by_role('button',name=title,exact=False).first.click()
            expect(page.get_by_role('heading',name=title,exact=True)).to_be_visible()
            checks.append('reader '+f.name)
        page.get_by_role('navigation').get_by_role('button',name='Codex & Canon').click()
        expect(page.get_by_text('41 documents')).to_be_visible()
        checks.append('codex canonical count')
        page.locator('button[title="Global Search (⌘K)"]').click()
        search=page.get_by_placeholder('Search across canon, species anatomy, timeline, research, and chronicles...')
        search.fill('[(')
        search.fill('The City That Grew')
        expect(page.get_by_text('WRITING/CHRONICLE_07_THE_CITY_THAT_GREW.md',exact=True).last).to_be_visible()
        page.get_by_text('WRITING/CHRONICLE_07_THE_CITY_THAT_GREW.md',exact=True).last.click()
        expect(page.get_by_role('heading',name='Chronicle 07 — The City That Grew',exact=True).last).to_be_visible()
        checks.append('global literal search and canonical result')
        page.get_by_role('navigation').get_by_role('button',name='Deep-Time Chronometer').click()
        expect(page.get_by_text('18 canonical story phases',exact=False)).to_be_visible()
        page.get_by_role('button',name='Phase 17 Present',exact=False).click()
        expect(page.get_by_role('heading',name='Present',exact=True)).to_be_visible()
        page.get_by_role('button',name='Surface',exact=True).click()
        expect(page.get_by_role('heading',name='Founder ecology',exact=True)).to_be_visible()
        checks.append('18-phase timeline navigation and epoch filter')
        for label in ['The Braided Reach','Research vs Canon','Species & Morphology','3D Virtual World']:
            page.get_by_role('navigation').get_by_role('button',name=label,exact=True).click()
            page.wait_for_timeout(400)
            expect(page.get_by_text('Preparing the world…')).to_have_count(0,timeout=15000)
            if label=='3D Virtual World': expect(page.locator('canvas').first).to_be_visible(timeout=15000)
            checks.append('tab '+label)
        page.get_by_role('button',name='Outside',exact=True).first.click()
        page.get_by_role('button',name='Resident',exact=True).first.click()
        checks.append('browser world lens controls')
        page.get_by_role('navigation').get_by_role('button',name='Chronicles & Prose').click()
        page.get_by_title('Export repository & view provenance').click()
        with page.expect_download() as download:page.get_by_role('button',name='Download JSON Bundle').click()
        downloaded=json.loads(pathlib.Path(download.value.path()).read_text())
        assert len(downloaded)==41
        checks.append('canonical JSON export')
        page.get_by_role('button',name='Close',exact=True).click()
        page.screenshot(path=str(root.parent.parent/'alchul-portal-desktop.png'))
        mobile=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
        mobile.on('pageerror',lambda e:errors.append(str(e)))
        mobile.goto(url,wait_until='networkidle')
        mobile.get_by_role('button',name='Navigation menu').click()
        mobile.get_by_role('button',name='Codex & Canon').click()
        expect(mobile.get_by_text('41 documents')).to_be_visible()
        assert mobile.evaluate('document.documentElement.scrollWidth <= innerWidth+2')
        mobile.screenshot(path=str(root.parent.parent/'alchul-portal-mobile.png'))
        checks.append('mobile menu and responsive width')
        page.get_by_role('link',name='Enter Godot world').click()
        page.wait_for_url('**/Alchul/world/index.html')
        expect(page.locator('canvas')).to_be_visible(timeout=90000)
        # Wait for all actual assets and native engine loading.
        page.wait_for_function("!document.getElementById('status') || document.getElementById('status').style.display === 'none'",timeout=120000)
        page.screenshot(path=str(root.parent.parent/'alchul-godot-web.png'))
        checks.append('Godot Web export opens at same deployment subpath')
        # The pinned 1440x900 desktop capture shows the entry button at this point.
        before=page.screenshot()
        page.mouse.click(420,725)
        page.wait_for_timeout(2000)
        after=page.screenshot(path=str(root.parent.parent/'alchul-gameplay.png'))
        assert before!=after
        checks.append('Godot canvas reacts to enter-chapter control')
        browser.close()
    server.shutdown()
    result={'checks':checks,'passed':len(checks),'errors':errors,'http_errors':failed,'external_requests':external}
    print(json.dumps(result,indent=2))
    assert not errors and not failed and not external,result
