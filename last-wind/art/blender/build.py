"""Builds the game's models. From the last-wind folder:

  blender --background --factory-startup --python art/blender/build.py -- [names…]

No names = everything. Set LW_PREVIEW to a folder to also render a picture of each.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import city, ship, stones

BARRIER = [
    # radius, height: BARRIER in src/chapters/CrashSite.ts
    (2.0, 4.6), (2.1, 6.0), (2.0, 4.4), (2.2, 6.8), (2.0, 5.0), (2.2, 6.4), (2.0, 4.8), (2.1, 5.8),
]
JOBS = {
    'wreck': ship.wreck,
    'engine': ship.engine,
    'crate': ship.crate,
    'thorn': ship.thorn,
    'column': stones.column,
    'column-broken': stones.column_broken,
    'drum': stones.drum,
    'fountain': stones.fountain,
    'skeleton-sitting': stones.skeleton_sitting,
    'skeleton-reaching': stones.skeleton_reaching,
    'lamp': stones.lamp,
    'tower-a': city.tower_a,
    'tower-b': city.tower_b,
    'tower-c': city.tower_c,
    'tower-d': city.tower_d,
    'slab': city.slab,
    'base': city.base,
    'house': city.house,
}
for i, (r, h) in enumerate(BARRIER):
    JOBS[f'barrier{i}'] = lambda i=i, r=r, h=h: stones.barrier(i, r, h)

wanted = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
for name, job in JOBS.items():
    if not wanted or name in wanted:
        job()
