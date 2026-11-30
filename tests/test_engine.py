import engine


def test_hf_index_is_written_at_the_requested_size(tmp_path):
    scenes = [{"kind": "scene", "id": "hook", "dur": 2.0}]

    engine.write_hf_index(scenes, tmp_path, 2.0, {}, size=(1080, 1920))

    html = (tmp_path / "index.html").read_text()
    assert 'data-width="1080" data-height="1920"' in html
    assert 'content="width=1080, height=1920"' in html
    assert '"width": 1080, "height": 1920' in html


def test_kokoro_jobs_speak_brazilian_portuguese():
    jobs = [{"text": "Olá", "raw": "out.wav"}]

    spec = engine.kokoro_spec(jobs)

    assert spec == [{"text": "Olá", "voice": "pm_alex", "lang": "p", "speed": engine.KOKORO_SPEED, "out": "out.wav"}]


def test_sfx_lands_on_a_beat_of_the_final_scene_length():
    assert engine.sfx_offset(engine.Beat(0.5, delay=0.25), 6.0) == 3.25
    assert engine.sfx_offset(-0.5, 6.0) == 5.5
    assert engine.sfx_offset(1.2, 6.0) == 1.2


def test_scene_vars_reach_the_composition(tmp_path):
    scenes = [{"kind": "scene", "id": "pile", "dur": 4.0, "vars": {"collapseAt": 0.9}}]

    engine.write_hf_index(scenes, tmp_path, 4.0, {}, size=engine.VERTICAL)

    assert '"collapseAt": 0.9' in (tmp_path / "index.html").read_text()


def test_rm_props_hand_each_scene_its_timing_and_transitions(tmp_path):
    scenes = [
        {"kind": "scene", "id": "hook", "dur": 3.0, "effect": "punch", "_words": [("Pagou", 0.4)]},
        {"kind": "flash", "dur": 0.1, "color": "#1f514c"},
        {"kind": "scene", "id": "darf", "dur": 4.0},
        {"kind": "scene", "id": "mapa", "dur": 5.0, "blend": 0.5, "transition": "push"},
    ]

    props = engine.write_rm_props(scenes, tmp_path, 12.1, {"theme.css": None}, size=engine.VERTICAL)

    assert (props["width"], props["height"], props["total"]) == (1080, 1920, 12.1)
    assert props["stylesheets"] == ["theme.css"]
    hook, flash, darf, mapa = props["scenes"]
    assert (hook["start"], hook["zoom"], hook["words"]) == (0.0, 1.06, [["Pagou", 0.4]])
    assert (flash["kind"], flash["start"], flash["color"]) == ("flash", 3.0, "#1f514c")
    assert (darf["under"], darf["tout"], darf["toutLen"]) == (0.5, "push", 0.5)
    assert (mapa["start"], mapa["tin"], mapa["tinLen"], mapa["tout"]) == (7.1, "push", 0.5, "")


def test_a_word_moves_back_by_the_pauses_cut_before_it():
    cuts = [(1.0, 1.5), (3.0, 4.0)]

    assert engine.shift_through_cuts(0.8, cuts) == 0.8
    assert engine.shift_through_cuts(2.0, cuts) == 1.5
    assert engine.shift_through_cuts(1.2, cuts) == 1.0
    assert engine.shift_through_cuts(5.0, cuts) == 3.5


def test_chunk_words_are_timed_from_the_start_of_the_chunk():
    text = "Ola mundo [excited] Pagou?"
    starts = [0.1 * i for i in range(len(text))]

    words = engine.chunk_words(text, starts, (4, len(text)), begin=0.3)

    assert [w for w, _ in words] == ["mundo", "Pagou?"]
    assert [round(t, 2) for _, t in words] == [0.1, 1.7]


def test_sfx_lands_on_the_word_the_voiceover_says():
    words = [("Seu", 0.1), ("cliente", 0.4), ("pagou?", 0.9), ("Pagou", 2.0)]

    assert engine.sfx_offset(engine.Cue("pagou", delay=-0.05), 6.0, words) == 0.85
    assert engine.sfx_offset(engine.Cue("pagou", nth=1), 6.0, words) == 2.0
    assert engine.sfx_offset(engine.Cue("Receita", fallback=0.5), 6.0, words) == 3.0


def test_rm_props_hand_scene_vars_to_the_scene(tmp_path):
    scenes = [{"kind": "scene", "id": "cta", "dur": 4.0, "vars": {"featuresAt": [0.9, 1.15]}}]

    props = engine.write_rm_props(scenes, tmp_path, 4.0, {}, size=engine.VERTICAL)

    assert props["scenes"][0]["vars"] == {"featuresAt": [0.9, 1.15]}
