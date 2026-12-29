#!/usr/bin/env python3
"""Make src/brain/cortex.json and src/brain/glass.json from SPM25's canonical cortex.

Run: python3 scripts/prep_brain.py /path/to/spm [output folder]
Needs numpy and matplotlib. The output is derived from SPM and stays under SPM's licence
(GNU GPL, version 2 or later). See LICENSE-SPM-GPL-2.0.txt in the main folder.
"""
import base64
import json
import re
import sys
import zlib
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
import numpy as np  # noqa: E402

SPM = Path(sys.argv[1]) / "canonical"
OUT = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(__file__).resolve().parents[1] / "src" / "brain"


def contour_paths(img, levels, extent):
    """Matplotlib contours of a 2D image -> SVG path strings in mm."""
    fig = plt.figure()
    cs = plt.contour(img, levels=levels, extent=extent, origin="lower")
    out = []
    for level_segs in cs.allsegs:
        paths = []
        for seg in level_segs:
            if len(seg) < 12:
                continue
            seg = np.vstack([seg[:: max(1, len(seg) // 220)], seg[-1:]])
            closed = np.allclose(seg[0], seg[-1], atol=1.5)
            paths.append("M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in seg) + (" Z" if closed else ""))
        out.append(paths)
    plt.close(fig)
    return out


def raster_mesh(v, f, axis, res=1.0):
    """Project the cortical mesh along one axis: coverage mask and a height map (max coordinate
    along the projection axis), on a 1 mm grid. Returns image, height, extent."""
    keep = [i for i in range(3) if i != axis]
    uv = v[:, keep]
    lo = np.floor(uv.min(0)) - 6
    hi = np.ceil(uv.max(0)) + 6
    nu, nv = ((hi - lo) / res).astype(int) + 1
    cover = np.zeros((nv, nu), np.float32)
    height = np.full((nv, nu), -1e9, np.float32)
    P = (uv - lo) / res
    for tri in f:
        a, b, c = P[tri]
        zs = v[tri, axis]
        u0, v0 = np.floor(np.minimum(np.minimum(a, b), c)).astype(int)
        u1, v1 = np.ceil(np.maximum(np.maximum(a, b), c)).astype(int)
        uu, vv = np.meshgrid(np.arange(u0, u1 + 1), np.arange(v0, v1 + 1))
        px, py = uu.ravel() + 0.0, vv.ravel() + 0.0
        d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(d) < 1e-9:
            continue
        w1 = ((b[1] - c[1]) * (px - c[0]) + (c[0] - b[0]) * (py - c[1])) / d
        w2 = ((c[1] - a[1]) * (px - c[0]) + (a[0] - c[0]) * (py - c[1])) / d
        w3 = 1 - w1 - w2
        inside = (w1 >= -0.02) & (w2 >= -0.02) & (w3 >= -0.02)
        if not inside.any():
            continue
        iu, iv = uu.ravel()[inside], vv.ravel()[inside]
        z = w1[inside] * zs[0] + w2[inside] * zs[1] + w3[inside] * zs[2]
        cover[iv, iu] = 1
        np.maximum.at(height, (iv, iu), z)
    height[cover == 0] = np.nan
    extent = [float(lo[0]), float(lo[0] + (nu - 1) * res), float(lo[1]), float(lo[1] + (nv - 1) * res)]
    return cover, height, extent


def glass(v, f):
    """SPM-style glass brain from the cortical mesh: silhouette plus height-map contours,
    which fall along gyri and sulci. Paths are in MNI mm."""
    views = {}
    for name, axis, flip_height in [("sagittal", 0, False), ("axial", 2, False), ("coronal", 1, True)]:
        cover, height, extent = raster_mesh(v, f, axis)
        hmap = -height if flip_height else height
        # smooth the height map a little so contours read as lines, not pixel noise
        k = np.array([1, 4, 6, 4, 1], np.float32); k /= k.sum()
        filled = np.where(np.isnan(hmap), np.nanmin(hmap), hmap)
        sm = np.apply_along_axis(lambda r: np.convolve(r, k, "same"), 0, filled)
        sm = np.apply_along_axis(lambda r: np.convolve(r, k, "same"), 1, sm)
        sm[cover == 0] = np.nan
        outline = contour_paths(np.pad(cover, 2), [0.5], [extent[0] - 2, extent[1] + 2, extent[2] - 2, extent[3] + 2])[0]
        lo, hi = np.nanpercentile(sm, 8), np.nanpercentile(sm, 97)
        inner = contour_paths(sm, list(np.linspace(lo, hi, 9)), extent)
        views[name] = {"extent": [round(x, 1) for x in [extent[0] - 2, extent[1] + 2, extent[2] - 2, extent[3] + 2]],
                       "outline": outline, "inner": [p for lv in inner for p in lv]}
    (OUT / "glass.json").write_text(json.dumps(views))


def cortex():
    xml = (SPM / "cortex_8196.surf.gii").read_text()
    arrays = re.findall(r'<DataArray(.*?)>(.*?)</DataArray>', xml, re.S)
    out = {}
    for attrs, body in arrays:
        intent = re.search(r'Intent="(\w+)"', attrs).group(1)
        dtype = re.search(r'DataType="(\w+)"', attrs).group(1)
        d0 = int(re.search(r'Dim0="(\d+)"', attrs).group(1))
        d1 = int(re.search(r'Dim1="(\d+)"', attrs).group(1))
        data = re.search(r'<Data>(.*?)</Data>', body, re.S).group(1).strip()
        buf = zlib.decompress(base64.b64decode(data)) if data else b""
        flat = np.frombuffer(buf, dtype=np.float32 if "FLOAT" in dtype else np.int32)
        column_major = "ColumnMajorOrder" in attrs
        arr = flat.reshape(d1, d0).T if column_major else flat.reshape(d0, d1)
        out[intent] = arr
    v = out["NIFTI_INTENT_POINTSET"]
    f = out["NIFTI_INTENT_TRIANGLE"]
    (OUT / "cortex.json").write_text(json.dumps({"v": [round(float(x), 1) for x in v.ravel()], "f": [int(x) for x in f.ravel()]}))
    return v, f


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    glass(*cortex())
