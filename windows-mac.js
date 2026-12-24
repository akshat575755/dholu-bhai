// Run by macOS `osascript -l JavaScript`. Prints the on-screen windows as one JSON line,
// about 7 times a second. It reads positions and sizes only, never titles or contents.
ObjC.import('Foundation'); ObjC.import('CoreGraphics');
function run() {
  const out = $.NSFileHandle.fileHandleWithStandardOutput;
  for (let i = 0; i < 4000; i++) {          // then exits; the app starts a fresh one
    const ref = $.CGWindowListCopyWindowInfo(1 | 16, 0);   // on screen only, no desktop elements
    const all = ObjC.deepUnwrap(ObjC.castRefToObject(ref)) || [];
    const list = all.filter(w => w.kCGWindowLayer === 0 && w.kCGWindowAlpha > 0).map(w => {
      const b = w.kCGWindowBounds; return { id: w.kCGWindowNumber, pid: w.kCGWindowOwnerPID, x: b.X, y: b.Y, w: b.Width, h: b.Height };
    });
    out.writeData($(JSON.stringify(list) + '\n').dataUsingEncoding($.NSUTF8StringEncoding));
    delay(0.14);
  }
}
