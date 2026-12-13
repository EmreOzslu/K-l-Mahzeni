# Kül Mahzeni — 900 kaynak hareket kataloğu

[mocap-900.csv](mocap-900.csv) lists 900 distinct, source-indexed BVH files. Uniqueness is checked by both entry path and the source CRC32/byte-length pair. These are recordings, not 900 unique actions or 900 released gameplay clips.

| Source | Count | License / source |
|---|---:|---|
| ACCAD curated A/B/C collection | 213 | [ACCAD Open Motion Project, The Ohio State University](https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| ACCAD cartwheel / handspring | 2 | Same source and license; Female1 and standalone handspring archives |
| 100STYLE selection: 93 locomotion styles, with 34 transitions | 685 | [The 100STYLE Dataset - Ian Mason](https://www.ianxmason.com/100style/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [publisher archive and metadata](https://doi.org/10.5281/zenodo.8127870) |

The 100STYLE author asks that academic or public citations credit Ian Mason, Sebastian Starke and Taku Komura, *Real-Time Style Modelling of Human Locomotion via Feature-Wise Transformations and Local Motion Phases*. The official archive includes `Frame_Cuts.csv`; do not feed the recorded T-poses into game loops. None of the raw archives is bundled with the game. Only a small, attributed derived curve is used where explicitly integrated.

The dedicated 3B Pose and Mocap pages distinguish adapted character motion from the original source skeleton. Source data quality, file integrity, contact quality after adaptation, and correct game-state selection are separate checks. The two acrobatic files are reference material, not claimed to be live transitions.
