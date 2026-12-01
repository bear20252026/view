import pathlib
p=pathlib.Path(r"D:\zcode1\.zcode\workspace\draft-65acde15-82c0-4a11-a214-daadebceb5aa\src-view\seam-transitions\css\base.css")
s=p.read_text(encoding="utf-8")
old="""  .frame__demos {
    margin-top: 4px;
  }"""
new="""  /* 11 个变体编号如果排成一行，最小内容宽度会把整页顶到 1300px 以上，
     手机浏览器于是自动缩小整页（innerWidth 变 1376，字全变小）。改成两行。 */
  .frame__demos {
    grid-template-columns: repeat(6, auto);
    margin-top: 4px;
  }

  .frame__links {
    flex-wrap: wrap;
    row-gap: 4px;
  }"""
assert s.count(old)==1
p.write_text(s.replace(old,new),encoding="utf-8")
print("css patched")
'i = 1
idx=pathlib.Path(r"D:\zcode1\.zcode\workspace\draft-65acde15-82c0-4a11-a214-daadebceb5aa\src-view\seam-transitions\index.html")
t=idx.read_text(encoding="utf-8")
t2=t.replace('href="css/base.css"','href="css/base.css?v=2"')
print("link busted:", t!=t2, t2.count("base.css?v=2"))
idx.write_text(t2,encoding="utf-8")
