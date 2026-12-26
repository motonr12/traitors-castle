# Builds the trial page from the site: no Firebase module, and it boots straight into trial mode.
import sys, re
src = open(sys.argv[1]).read()
a = "\nrenderWall();\nboot();\n</script>"
assert src.count(a) == 1
src = src.replace(a, "\nwindow.FB_MISSING_CONFIG = true; role = \"trial\";\nrenderWall();\nboot();\n</script>")
i = src.index('<script type="module">'); j = src.index('</script>', i) + len('</script>')
src = src[:i] + src[j:]
open(sys.argv[2], 'w').write(src)
