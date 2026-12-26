from conftest import DATA

from make_data import main


def test_the_lists_can_be_made_again(tmp_path):
    main(tmp_path)
    for path in tmp_path.iterdir():
        assert path.read_text(encoding="utf-8") == (DATA / path.name).read_text(encoding="utf-8"), path.name
