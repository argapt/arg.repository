"""Ukuran tapak (bounding box, meter) sebuah GLB tanpa pustaka luar: ukur(path) -> (minx,miny,minz,maxx,maxy,maxz)."""
import json, struct, math
def _mat(n):
    if 'matrix' in n: m = n['matrix']; return [[m[c*4+r] for c in range(4)] for r in range(4)]
    t = n.get('translation', [0, 0, 0]); q = n.get('rotation', [0, 0, 0, 1]); s = n.get('scale', [1, 1, 1])
    x, y, z, w = q
    R = [[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]]
    return [[R[r][0]*s[0], R[r][1]*s[1], R[r][2]*s[2], t[r]] for r in range(3)] + [[0, 0, 0, 1]]
def _mul(A, B): return [[sum(A[r][k]*B[k][c] for k in range(4)) for c in range(4)] for r in range(4)]
def ukur(path):
    b = open(path, 'rb').read(); ln = struct.unpack('<I', b[12:16])[0]; g = json.loads(b[20:20+ln])
    lo = [math.inf]*3; hi = [-math.inf]*3
    def jalan(i, M):
        n = g['nodes'][i]; W = _mul(M, _mat(n))
        if 'mesh' in n:
            for p in g['meshes'][n['mesh']]['primitives']:
                a = g['accessors'][p['attributes']['POSITION']]; mn, mx = a['min'], a['max']
                for cx in (mn[0], mx[0]):
                    for cy in (mn[1], mx[1]):
                        for cz in (mn[2], mx[2]):
                            v = [W[r][0]*cx+W[r][1]*cy+W[r][2]*cz+W[r][3] for r in range(3)]
                            for k in range(3): lo[k] = min(lo[k], v[k]); hi[k] = max(hi[k], v[k])
        for c in n.get('children', []): jalan(c, W)
    I = [[1 if r == c else 0 for c in range(4)] for r in range(4)]
    for i in g['scenes'][g.get('scene', 0)]['nodes']: jalan(i, I)
    return tuple(round(v, 3) for v in lo + hi)
